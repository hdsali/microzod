
interface Env {
    RESEND_API_KEY: string;
    TURNSTILE_SECRET_KEY: string;
  
    CONTACT_TO_EMAIL: string;
    CONTACT_FROM_EMAIL: string;
  
    ALLOWED_ORIGINS: string;
    TURNSTILE_ALLOWED_HOSTNAMES: string;
  }
  
  interface ContactRequest {
    name: string;
    email: string;
    subject: string;
    message: string;
    language?: string;
    turnstileToken: string;
  
    // Honeypot field for spam detection.
    website?: string;
  }
  
  interface TurnstileResponse {
    success: boolean;
    hostname?: string;
    action?: string;
    "error-codes"?: string[];
  }
  
  interface ResendResponse {
    id?: string;
    message?: string;
    name?: string;
  }
  
  const MAX_BODY_SIZE = 16 * 1024;
  
  const MAX_NAME_LENGTH = 100;
  const MAX_EMAIL_LENGTH = 254;
  const MAX_SUBJECT_LENGTH = 150;
  const MAX_MESSAGE_LENGTH = 5000;
  
  const EMAIL_REGEX =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  const JSON_HEADERS = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  };
  
  export default {
    async fetch(
      request: Request,
      env: Env
    ): Promise<Response> {
  
      const url = new URL(request.url);
  
      const origin = request.headers.get("Origin");
  
      const allowedOrigins = env.ALLOWED_ORIGINS
        .split(",")
        .map(value => value.trim())
        .filter(Boolean);
  
      const originAllowed =
        origin !== null &&
        allowedOrigins.includes(origin);
  
      const corsHeaders: Record<string, string> = {
        "Vary": "Origin",
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Max-Age": "86400"
      };
  
      if (originAllowed) {
        corsHeaders["Access-Control-Allow-Origin"] = origin;
      }
  
      const jsonResponse = (
        data: Record<string, unknown>,
        status = 200
      ): Response => {
        return new Response(JSON.stringify(data), {
          status,
          headers: {
            ...JSON_HEADERS,
            ...corsHeaders
          }
        });
      };
  
      // Handle CORS preflight requests.
      if (request.method === "OPTIONS") {
        if (!originAllowed) {
          return jsonResponse({
            success: false,
            message: "Origin not allowed."
          }, 403);
        }
  
        return new Response(null, {
          status: 204,
          headers: corsHeaders
        });
      }
  
      // Only browser requests from approved origins
      // are accepted by this public contact API.
      if (!originAllowed) {
        return jsonResponse({
          success: false,
          message: "Origin not allowed."
        }, 403);
      }
  
      // Root endpoint.
      if (url.pathname === "/" && request.method === "GET") {
        return jsonResponse({
          success: true,
          service: "Microzod Contact API",
          version: "1.0.0"
        });
      }
  
      // Health endpoint.
      if (url.pathname === "/health" && request.method === "GET") {
        return jsonResponse({
          success: true,
          status: "healthy"
        });
      }
  
      // Contact endpoint.
      if (url.pathname !== "/contact") {
        return jsonResponse({
          success: false,
          message: "Endpoint not found."
        }, 404);
      }
  
      if (request.method !== "POST") {
        return jsonResponse({
          success: false,
          message: "Method not allowed."
        }, 405);
      }
  
      // Validate content type.
      const contentType =
        request.headers.get("Content-Type") ?? "";
  
      if (!contentType.toLowerCase().includes("application/json")) {
        return jsonResponse({
          success: false,
          message: "Content-Type must be application/json."
        }, 415);
      }
  
      // Check request size.
      const contentLength =
        Number(request.headers.get("Content-Length") ?? "0");
  
      if (
        Number.isFinite(contentLength) &&
        contentLength > MAX_BODY_SIZE
      ) {
        return jsonResponse({
          success: false,
          message: "Request body is too large."
        }, 413);
      }
  
      let body: ContactRequest;
  
      try {
        const rawBody = await request.text();
  
        if (
          new TextEncoder().encode(rawBody).length >
          MAX_BODY_SIZE
        ) {
          return jsonResponse({
            success: false,
            message: "Request body is too large."
          }, 413);
        }
  
        body = JSON.parse(rawBody) as ContactRequest;
  
      } catch {
        return jsonResponse({
          success: false,
          message: "Invalid JSON request."
        }, 400);
      }
  
      // Honeypot spam protection.
      // Return a normal success response to avoid
      // informing automated bots that they were detected.
      if (
        typeof body.website === "string" &&
        body.website.trim() !== ""
      ) {
        return jsonResponse({
          success: true,
          message: "Your message has been received."
        });
      }
  
      // Validate all input types.
      if (
        typeof body.name !== "string" ||
        typeof body.email !== "string" ||
        typeof body.subject !== "string" ||
        typeof body.message !== "string" ||
        typeof body.turnstileToken !== "string"
      ) {
        return jsonResponse({
          success: false,
          message: "Invalid form data."
        }, 400);
      }
  
      // Normalize input.
      const name = body.name.trim();
      const email = body.email.trim();
      const subject = body.subject.trim();
      const message = body.message.trim();
      const language =
        body.language === "fa" ? "fa" : "en";
  
      // Validate required fields.
      if (!name || !email || !subject || !message) {
        return jsonResponse({
          success: false,
          message: "Please complete all required fields."
        }, 400);
      }
  
      // Validate lengths.
      if (
        name.length > MAX_NAME_LENGTH ||
        email.length > MAX_EMAIL_LENGTH ||
        subject.length > MAX_SUBJECT_LENGTH ||
        message.length > MAX_MESSAGE_LENGTH
      ) {
        return jsonResponse({
          success: false,
          message: "One or more fields exceed the allowed length."
        }, 400);
      }
  
      // Validate email format.
      if (!EMAIL_REGEX.test(email)) {
        return jsonResponse({
          success: false,
          message: "Please provide a valid email address."
        }, 400);
      }
  
      // Validate CAPTCHA token.
      if (
        !body.turnstileToken ||
        body.turnstileToken.length > 2048
      ) {
        return jsonResponse({
          success: false,
          message: "CAPTCHA verification is required."
        }, 400);
      }
  
      // Verify Turnstile with Cloudflare.
      const turnstileValid = await verifyTurnstile(
        body.turnstileToken,
        env
      );
  
      if (!turnstileValid) {
        return jsonResponse({
          success: false,
          message: "CAPTCHA verification failed. Please try again."
        }, 403);
      }
  
      // Send notification email through Resend.
      try {
        const emailHtml = buildEmailHtml({
          name,
          email,
          subject,
          message,
          language
        });
  
        const emailText = [
          "New contact form submission",
          "",
          `Name: ${name}`,
          `Email: ${email}`,
          `Subject: ${subject}`,
          `Language: ${language}`,
          "",
          "Message:",
          message
        ].join("\n");
  
        const resendResponse = await fetch(
          "https://api.resend.com/emails",
          {
            method: "POST",
            headers: {
              "Authorization": `Bearer ${env.RESEND_API_KEY}`,
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              from: env.CONTACT_FROM_EMAIL,
              to: [env.CONTACT_TO_EMAIL],
              reply_to: email,
              subject: `[Microzod Contact] ${subject}`,
              html: emailHtml,
              text: emailText
            })
          }
        );
  
        const resendData =
          await resendResponse.json() as ResendResponse;
  
        if (!resendResponse.ok) {
          console.error(
            "Resend API error:",
            resendResponse.status,
            resendData.name ?? "Unknown error"
          );
  
          return jsonResponse({
            success: false,
            message: "Unable to send your message. Please try again later."
          }, 502);
        }
  
        return jsonResponse({
          success: true,
          message: "Your message has been sent successfully.",
          id: resendData.id
        });
  
      } catch (error) {
        console.error("Contact email error:", error);
  
        return jsonResponse({
          success: false,
          message: "An unexpected error occurred. Please try again later."
        }, 500);
      }
    }
  };
  
  
  // --------------------------------------------------
  // Cloudflare Turnstile verification
  // --------------------------------------------------
  
  async function verifyTurnstile(
    token: string,
    env: Env
  ): Promise<boolean> {
  
    try {
      const response = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            secret: env.TURNSTILE_SECRET_KEY,
            response: token
          })
        }
      );
  
      if (!response.ok) {
        console.error(
          "Turnstile service error:",
          response.status
        );
  
        return false;
      }
  
      const result =
        await response.json() as TurnstileResponse;
  
      if (!result.success) {
        console.warn(
          "Turnstile verification failed:",
          result["error-codes"]
        );
  
        return false;
      }
  
      const allowedHostnames =
        env.TURNSTILE_ALLOWED_HOSTNAMES
          .split(",")
          .map(value => value.trim().toLowerCase())
          .filter(Boolean);
  
      if (
        !result.hostname ||
        !allowedHostnames.includes(
          result.hostname.toLowerCase()
        )
      ) {
        console.warn(
          "Turnstile hostname mismatch."
        );
  
        return false;
      }
  
      return true;
  
    } catch (error) {
      console.error(
        "Turnstile verification error:",
        error
      );
  
      return false;
    }
  }
  
  
  // --------------------------------------------------
  // HTML email generation
  // --------------------------------------------------
  
  interface EmailData {
    name: string;
    email: string;
    subject: string;
    message: string;
    language: string;
  }
  
  function escapeHtml(value: string): string {
  
    return value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
  
  function buildEmailHtml(data: EmailData): string {
  
    const name = escapeHtml(data.name);
    const email = escapeHtml(data.email);
    const subject = escapeHtml(data.subject);
  
    const message = escapeHtml(data.message)
      .replace(/\r\n/g, "\n")
      .replace(/\r/g, "\n")
      .replace(/\n/g, "<br>");
  
    const isPersian = data.language === "fa";
  
    const direction = isPersian ? "rtl" : "ltr";
  
    const title = isPersian
      ? "پیام جدید از فرم تماس وب‌سایت"
      : "New Contact Form Submission";
  
    const languageLabel = isPersian
      ? "فارسی"
      : "English";
  
    return `
  <!DOCTYPE html>
  <html lang="${isPersian ? "fa" : "en"}">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
  </head>
  
  <body style="
    margin: 0;
    padding: 30px 15px;
    background: #f4f6f9;
    font-family: Arial, Tahoma, sans-serif;
    color: #1f2937;
  ">
  
    <div style="
      max-width: 650px;
      margin: 0 auto;
      background: #ffffff;
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid #e5e7eb;
    ">
  
      <div style="
        background: #111827;
        color: #ffffff;
        padding: 25px;
        text-align: center;
      ">
        <h2 style="margin: 0;">
          Microzod
        </h2>
  
        <p style="margin: 8px 0 0;">
          ${title}
        </p>
      </div>
  
      <div style="
        padding: 25px;
        direction: ${direction};
        text-align: ${isPersian ? "right" : "left"};
        line-height: 1.8;
      ">
  
        <p><strong>${isPersian ? "نام:" : "Name:"}</strong> ${name}</p>
  
        <p><strong>${isPersian ? "ایمیل:" : "Email:"}</strong> ${email}</p>
  
        <p><strong>${isPersian ? "موضوع:" : "Subject:"}</strong> ${subject}</p>
  
        <p><strong>${isPersian ? "زبان:" : "Language:"}</strong> ${languageLabel}</p>
  
        <hr style="
          border: none;
          border-top: 1px solid #e5e7eb;
          margin: 20px 0;
        ">
  
        <h3>${isPersian ? "متن پیام" : "Message"}</h3>
  
        <div style="
          padding: 18px;
          background: #f9fafb;
          border-radius: 8px;
          overflow-wrap: anywhere;
        ">
          ${message}
        </div>
  
      </div>
  
      <div style="
        padding: 15px;
        background: #f9fafb;
        text-align: center;
        color: #6b7280;
        font-size: 12px;
      ">
        Sent from microzod.ir contact form
      </div>
  
    </div>
  
  </body>
  </html>
  `;
  }
  