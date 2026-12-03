export interface ProductContent {
  slug: string;
  lang: "fa" | "en";
  dir: "rtl" | "ltr";
  title: string;
  subtitle: string;
  description: string;
  eyebrow: string;
  overviewTitle: string;
  overview: string;
  challengeTitle: string;
  challenge: string;
  featuresTitle: string;
  features: { title: string; text: string }[];
  benefitsTitle: string;
  benefits: string[];
  useCasesTitle: string;
  useCases: string[];
  architectureTitle: string;
  architectureText: string;
  architecture: { title: string; text: string }[];
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  contactHref: string;
  homeHref: string;
  alternateHref: string;
  labels: { overview: string; features: string; benefits: string; useCases: string; architecture: string; faq: string };
}

export const products: Record<string, Record<"fa" | "en", ProductContent>> = {
  lms: {
    en: {
      slug: "lms", lang: "en", dir: "ltr",
      title: "Learning Management System",
      subtitle: "A connected platform for managing learning and training operations",
      description: "Organize courses, learners, instructors and educational content in one place. Microzod LMS gives education providers and organizations a practical foundation for delivering and managing learning programs.",
      eyebrow: "LEARNING & DEVELOPMENT",
      overviewTitle: "Bring your learning operations together",
      overview: "Microzod LMS provides a centralized environment for planning courses, managing learner and instructor information, organizing learning materials and following educational activities. Its modular approach helps teams establish consistent processes while keeping room for future growth and integration.",
      challengeTitle: "Less fragmentation. More visibility.",
      challenge: "When course information, participant records, teaching assignments and learning resources are spread across disconnected tools, administration becomes harder and reporting loses consistency. A unified learning platform helps bring these activities into a manageable workflow.",
      featuresTitle: "Core capabilities",
      features: [
        { title: "Course management", text: "Create and maintain courses, organize course information and keep educational offerings structured." },
        { title: "Learner management", text: "Maintain learner profiles and manage participation and enrollment information." },
        { title: "Instructor management", text: "Organize instructor information and connect teaching responsibilities with courses." },
        { title: "Learning materials", text: "Manage course-related materials and make learning resources easier to organize and maintain." },
        { title: "Enrollment workflows", text: "Coordinate learner enrollment and course participation through consistent administrative processes." },
        { title: "Reporting and oversight", text: "Support operational visibility with structured information about courses, learners and learning activities." }
      ],
      benefitsTitle: "Designed for better learning operations",
      benefits: ["Centralized course and learner information", "More consistent educational administration", "Clearer coordination between learners and instructors", "A foundation that can grow with your organization", "An extensible platform for future integrations"],
      useCasesTitle: "Where it can be used",
      useCases: ["Universities and educational institutions", "Corporate learning and employee training teams", "Professional development providers", "Online and blended learning programs", "Organizations managing internal training"],
      architectureTitle: "A modular foundation",
      architectureText: "The platform brings the main learning-management areas into one application and can be extended to fit the processes and integrations required by each organization.",
      architecture: [
        { title: "Administration", text: "Manage courses, learners, instructors and learning resources." },
        { title: "Learning operations", text: "Coordinate enrollments, course participation and day-to-day activities." },
        { title: "Insights and integration", text: "Use structured operational data and connect the platform with surrounding systems as requirements evolve." }
      ],
      faqTitle: "Frequently asked questions",
      faqs: [
        { question: "Who is Microzod LMS designed for?", answer: "It is intended for educational institutions, training providers and organizations that need to manage courses, learners, instructors and learning materials." },
        { question: "Can the LMS adapt to our processes?", answer: "The platform is designed as a modular software product. Specific workflows and integrations can be assessed against your organization's requirements." },
        { question: "Can it support corporate training?", answer: "Yes. Its course, learner, instructor and material-management capabilities can support internal employee training and professional development programs." }
      ],
      ctaTitle: "Build a more connected learning experience",
      ctaText: "Tell us about your courses, learners and training processes. We can discuss how Microzod LMS can support your organization.",
      ctaButton: "Discuss your LMS requirements", contactHref: "/en/contact/", homeHref: "/en/", alternateHref: "/products/lms/",
      labels: { overview: "OVERVIEW", features: "CAPABILITIES", benefits: "BENEFITS", useCases: "USE CASES", architecture: "PLATFORM", faq: "FAQ" }
    },
    fa: {
      slug: "lms", lang: "fa", dir: "rtl",
      title: "سامانه مدیریت یادگیری",
      subtitle: "بستری یکپارچه برای مدیریت آموزش و فعالیت‌های یادگیری",
      description: "دوره‌ها، فراگیران، مدرسان و محتوای آموزشی را در یک محیط یکپارچه سازمان‌دهی کنید. سامانه مدیریت یادگیری میکروزد زیرساختی کاربردی برای ارائه و مدیریت برنامه‌های آموزشی فراهم می‌کند.",
      eyebrow: "آموزش و توسعه",
      overviewTitle: "مدیریت یکپارچه فعالیت‌های آموزشی",
      overview: "سامانه مدیریت یادگیری میکروزد محیطی متمرکز برای برنامه‌ریزی دوره‌ها، مدیریت اطلاعات فراگیران و مدرسان، سازمان‌دهی منابع آموزشی و پیگیری فعالیت‌های یادگیری فراهم می‌کند. ساختار ماژولار سامانه به تیم‌ها کمک می‌کند فرآیندهای منسجم‌تری داشته باشند و در عین حال برای توسعه و یکپارچه‌سازی‌های آینده آماده بمانند.",
      challengeTitle: "کاهش پراکندگی؛ افزایش دید مدیریتی",
      challenge: "وقتی اطلاعات دوره‌ها، سوابق فراگیران، مسئولیت مدرسان و منابع آموزشی در ابزارهای جداگانه نگهداری می‌شوند، مدیریت امور آموزشی دشوارتر و گزارش‌گیری ناهماهنگ می‌شود. یک سامانه یکپارچه کمک می‌کند این فعالیت‌ها در بستری قابل مدیریت گردآوری شوند.",
      featuresTitle: "قابلیت‌های اصلی",
      features: [
        { title: "مدیریت دوره‌ها", text: "ایجاد و نگهداری دوره‌ها، سازمان‌دهی اطلاعات و مدیریت ساختار برنامه‌های آموزشی." },
        { title: "مدیریت فراگیران", text: "نگهداری پروفایل فراگیران و مدیریت اطلاعات حضور و ثبت‌نام در دوره‌ها." },
        { title: "مدیریت مدرسان", text: "سازمان‌دهی اطلاعات مدرسان و ارتباط دادن مسئولیت‌های تدریس با دوره‌ها." },
        { title: "مدیریت محتوای آموزشی", text: "مدیریت منابع مرتبط با دوره‌ها و ساده‌تر کردن سازمان‌دهی و نگهداری محتوای آموزشی." },
        { title: "فرآیندهای ثبت‌نام", text: "هماهنگی ثبت‌نام فراگیران و مشارکت در دوره‌ها از طریق فرآیندهای اداری منسجم." },
        { title: "گزارش‌گیری و نظارت", text: "کمک به نظارت عملیاتی با استفاده از اطلاعات ساخت‌یافته درباره دوره‌ها، فراگیران و فعالیت‌های آموزشی." }
      ],
      benefitsTitle: "برای مدیریت بهتر آموزش",
      benefits: ["تمرکز اطلاعات دوره‌ها و فراگیران در یک سامانه", "انسجام بیشتر در امور اجرایی آموزش", "هماهنگی شفاف‌تر میان فراگیران و مدرسان", "زیرساختی قابل توسعه متناسب با رشد سازمان", "امکان توسعه و یکپارچه‌سازی با سامانه‌های دیگر"],
      useCasesTitle: "موارد استفاده",
      useCases: ["دانشگاه‌ها و مؤسسات آموزشی", "واحدهای آموزش و توسعه منابع انسانی سازمان‌ها", "مراکز آموزش‌های تخصصی و حرفه‌ای", "برنامه‌های آموزش آنلاین و ترکیبی", "سازمان‌های دارای دوره‌های آموزشی داخلی"],
      architectureTitle: "زیرساختی ماژولار",
      architectureText: "بخش‌های اصلی مدیریت آموزش در یک نرم‌افزار گردآوری شده‌اند و سامانه می‌تواند متناسب با فرآیندها و یکپارچه‌سازی‌های موردنیاز هر سازمان توسعه پیدا کند.",
      architecture: [
        { title: "مدیریت", text: "مدیریت دوره‌ها، فراگیران، مدرسان و منابع آموزشی." },
        { title: "عملیات آموزشی", text: "هماهنگی ثبت‌نام، مشارکت در دوره‌ها و فعالیت‌های روزمره آموزشی." },
        { title: "گزارش و یکپارچه‌سازی", text: "استفاده از داده‌های ساخت‌یافته عملیاتی و اتصال سامانه به نرم‌افزارهای مرتبط در صورت نیاز." }
      ],
      faqTitle: "پرسش‌های متداول",
      faqs: [
        { question: "سامانه مدیریت یادگیری میکروزد برای چه مجموعه‌هایی مناسب است؟", answer: "این سامانه برای مؤسسات آموزشی، مراکز برگزارکننده دوره و سازمان‌هایی طراحی شده است که به مدیریت دوره‌ها، فراگیران، مدرسان و محتوای آموزشی نیاز دارند." },
        { question: "آیا سامانه با فرآیندهای سازمان قابل تطبیق است؟", answer: "ساختار محصول ماژولار است. نیازهای اختصاصی مربوط به گردش‌کارها و یکپارچه‌سازی‌ها را می‌توان بر اساس الزامات سازمان بررسی کرد." },
        { question: "آیا برای آموزش کارکنان سازمان قابل استفاده است؟", answer: "بله. قابلیت‌های مدیریت دوره، فراگیر، مدرس و محتوای آموزشی می‌توانند از آموزش داخلی کارکنان و برنامه‌های توسعه حرفه‌ای پشتیبانی کنند." }
      ],
      ctaTitle: "تجربه‌ای یکپارچه‌تر در مدیریت آموزش ایجاد کنید",
      ctaText: "درباره دوره‌ها، فراگیران و فرآیندهای آموزشی مجموعه خود با ما صحبت کنید تا کاربرد سامانه مدیریت یادگیری میکروزد را بررسی کنیم.",
      ctaButton: "مشاوره درباره سامانه LMS", contactHref: "/contact/", homeHref: "/", alternateHref: "/en/products/lms/",
      labels: { overview: "معرفی محصول", features: "قابلیت‌ها", benefits: "مزایا", useCases: "موارد استفاده", architecture: "ساختار سامانه", faq: "پرسش‌های متداول" }
    }
  },
  licensing: {
    en: {
      slug: "licensing", lang: "en", dir: "ltr",
      title: "Software Licensing Management System",
      subtitle: "Issue, activate and validate software licenses with greater control",
      description: "A licensing platform for software vendors who need to manage product entitlements, installations, activations and license validity through a centralized service.",
      eyebrow: "SOFTWARE LICENSING & PROTECTION",
      overviewTitle: "A central service for your software licenses",
      overview: "Microzod Licensing Management provides a server-based approach to issuing and managing licenses for your software products. A separate licensing service can handle license issuance and activation, while client applications validate signed license data and apply the permissions and limits defined for each license.",
      challengeTitle: "Move beyond static license keys",
      challenge: "A license key alone does not provide a complete lifecycle-management process. Software vendors may need to control activations, associate licenses with installations, define product limits, renew entitlements and handle temporary connectivity loss. A dedicated licensing service provides a foundation for these requirements.",
      featuresTitle: "License lifecycle capabilities",
      features: [
        { title: "License issuance", text: "Create licenses for defined products and customers, with validity periods, features and usage limits." },
        { title: "Activation management", text: "Register product installations and manage activation records through a centralized API." },
        { title: "Signed license documents", text: "Use digitally signed license documents so client applications can verify authenticity before accepting license data." },
        { title: "Feature and limit control", text: "Represent product entitlements as enabled features and configurable numeric limits." },
        { title: "Periodic check-ins", text: "Allow clients to periodically contact the licensing service to refresh validation and activation status." },
        { title: "Offline grace periods", text: "Support defined offline grace periods so temporary connectivity problems do not necessarily interrupt legitimate use." }
      ],
      benefitsTitle: "Control without unnecessary friction",
      benefits: ["Centralized license and activation administration", "Product-specific features and usage limits", "Cryptographic verification of license documents", "A clear distinction between temporary connectivity failure and explicit denial", "A reusable licensing service for multiple software products"],
      useCasesTitle: "Who can benefit",
      useCases: ["Commercial desktop and web software vendors", "Enterprise application providers", "Developers selling on-premises software", "Software companies offering feature-based editions", "Product teams managing customer installations"],
      architectureTitle: "A server-and-client architecture",
      architectureText: "The licensing service and the protected application have separate responsibilities. This makes the licensing capability reusable across products while keeping license verification close to the application that enforces the rules.",
      architecture: [
        { title: "Licensing Server", text: "Manages products, license issuance, activation requests and activation records through APIs." },
        { title: "Signed license document", text: "Carries the product identity, license identity, validity and configured entitlements, protected by a digital signature." },
        { title: "Client integration", text: "Validates the signature and product binding, stores activation state and enforces the resulting features and limits." },
        { title: "Online checks and offline grace", text: "Uses periodic server check-ins with a configurable grace period for temporary network outages." }
      ],
      faqTitle: "Frequently asked questions",
      faqs: [
        { question: "Can the licensing service be used by multiple products?", answer: "The service is designed as a reusable licensing platform. Product identifiers allow licenses and activations to be associated with the relevant software product." },
        { question: "How are license documents verified?", answer: "License documents can be digitally signed by the licensing service and verified by client applications using the corresponding trusted public key." },
        { question: "What happens when a client temporarily loses connectivity?", answer: "A configured offline grace period can allow continued operation during temporary connectivity failures. An explicit license denial should be handled separately from a transient network error." }
      ],
      ctaTitle: "Take control of your software licensing lifecycle",
      ctaText: "Discuss your products, activation model and licensing rules with us. We can help assess an approach that fits your software distribution model.",
      ctaButton: "Discuss licensing requirements", contactHref: "/en/contact/", homeHref: "/en/", alternateHref: "/products/licensing/",
      labels: { overview: "OVERVIEW", features: "CAPABILITIES", benefits: "BENEFITS", useCases: "USE CASES", architecture: "ARCHITECTURE", faq: "FAQ" }
    },
    fa: {
      slug: "licensing", lang: "fa", dir: "rtl",
      title: "سامانه مدیریت لایسنس نرم‌افزار",
      subtitle: "صدور، فعال‌سازی و اعتبارسنجی مجوزهای نرم‌افزاری با کنترل بیشتر",
      description: "بستری برای شرکت‌های نرم‌افزاری که می‌خواهند مجوزها، نصب‌ها، فعال‌سازی‌ها و اعتبار محصولات خود را از طریق یک سرویس متمرکز مدیریت کنند.",
      eyebrow: "مدیریت و حفاظت از نرم‌افزار",
      overviewTitle: "سرویسی متمرکز برای مدیریت مجوزهای نرم‌افزار",
      overview: "سامانه مدیریت لایسنس میکروزد رویکردی مبتنی بر سرور برای صدور و مدیریت مجوز محصولات نرم‌افزاری ارائه می‌کند. سرویس مستقل لایسنس می‌تواند صدور مجوز و فعال‌سازی را مدیریت کند و برنامه‌های مشتری با اعتبارسنجی اطلاعات امضاشده، قابلیت‌ها و محدودیت‌های تعریف‌شده برای هر مجوز را اعمال کنند.",
      challengeTitle: "فراتر از کلید فعال‌سازی ساده",
      challenge: "یک کلید لایسنس به‌تنهایی چرخه کامل مدیریت مجوز را پوشش نمی‌دهد. شرکت‌های نرم‌افزاری ممکن است به کنترل تعداد فعال‌سازی‌ها، اتصال مجوز به نصب مشخص، تعریف محدودیت محصول، تمدید اعتبار و مدیریت قطعی موقت اینترنت نیاز داشته باشند. سرویس اختصاصی لایسنس زیرساختی برای مدیریت این نیازها فراهم می‌کند.",
      featuresTitle: "قابلیت‌های چرخه عمر لایسنس",
      features: [
        { title: "صدور مجوز", text: "ایجاد مجوز برای محصول و مشتری مشخص همراه با بازه اعتبار، قابلیت‌ها و محدودیت‌های استفاده." },
        { title: "مدیریت فعال‌سازی", text: "ثبت نصب‌های محصول و مدیریت سوابق فعال‌سازی از طریق API متمرکز." },
        { title: "اسناد لایسنس امضاشده", text: "استفاده از اسناد دارای امضای دیجیتال تا برنامه مشتری پیش از پذیرش اطلاعات مجوز، اصالت آن را بررسی کند." },
        { title: "کنترل قابلیت‌ها و محدودیت‌ها", text: "تعریف مجوزهای محصول به‌صورت قابلیت‌های فعال و محدودیت‌های عددی قابل پیکربندی." },
        { title: "اعتبارسنجی دوره‌ای", text: "امکان ارتباط دوره‌ای کلاینت با سرویس لایسنس برای به‌روزرسانی وضعیت اعتبار و فعال‌سازی." },
        { title: "مهلت استفاده آفلاین", text: "پشتیبانی از مهلت آفلاین تعریف‌شده تا قطعی موقت ارتباط لزوماً موجب توقف استفاده مجاز نشود." }
      ],
      benefitsTitle: "کنترل بیشتر، بدون ایجاد اصطکاک غیرضروری",
      benefits: ["مدیریت متمرکز مجوزها و فعال‌سازی‌ها", "تعریف قابلیت‌ها و محدودیت‌های اختصاصی هر محصول", "اعتبارسنجی رمزنگارانه اسناد لایسنس", "تفکیک خطای موقت ارتباط از رد صریح مجوز", "قابلیت استفاده مجدد از سرویس برای چند محصول نرم‌افزاری"],
      useCasesTitle: "مناسب برای چه کسب‌وکارهایی؟",
      useCases: ["تولیدکنندگان نرم‌افزارهای تجاری تحت وب و دسکتاپ", "ارائه‌دهندگان سامانه‌های سازمانی", "توسعه‌دهندگان نرم‌افزارهای قابل نصب در محل مشتری", "شرکت‌های دارای نسخه‌ها و قابلیت‌های مبتنی بر لایسنس", "تیم‌های محصول با تعداد زیادی نصب مشتری"],
      architectureTitle: "معماری مبتنی بر سرور و کلاینت",
      architectureText: "سرویس لایسنس و نرم‌افزار محافظت‌شده مسئولیت‌های جداگانه دارند. این جداسازی امکان استفاده مجدد از سرویس در محصولات مختلف را فراهم می‌کند و اعتبارسنجی و اعمال محدودیت‌ها را در نزدیکی برنامه مشتری نگه می‌دارد.",
      architecture: [
        { title: "سرور لایسنس", text: "مدیریت محصولات، صدور مجوز، درخواست‌های فعال‌سازی و سوابق فعال‌سازی از طریق API." },
        { title: "سند لایسنس امضاشده", text: "شامل شناسه محصول و مجوز، بازه اعتبار و قابلیت‌های تخصیص‌یافته همراه با امضای دیجیتال." },
        { title: "یکپارچه‌سازی سمت کلاینت", text: "اعتبارسنجی امضا و تعلق مجوز به محصول، نگهداری وضعیت فعال‌سازی و اعمال قابلیت‌ها و محدودیت‌ها." },
        { title: "بررسی آنلاین و مهلت آفلاین", text: "ارتباط دوره‌ای با سرور همراه با مهلت قابل تنظیم برای قطعی‌های موقت شبکه." }
      ],
      faqTitle: "پرسش‌های متداول",
      faqs: [
        { question: "آیا سرویس لایسنس برای چند محصول قابل استفاده است؟", answer: "این سرویس با هدف استفاده مجدد طراحی شده است. شناسه محصول کمک می‌کند مجوزها و فعال‌سازی‌ها به نرم‌افزار مربوط متصل شوند." },
        { question: "اسناد لایسنس چگونه اعتبارسنجی می‌شوند؟", answer: "سرور لایسنس می‌تواند اسناد را با امضای دیجیتال صادر کند و برنامه مشتری با استفاده از کلید عمومی مورد اعتماد، امضا را بررسی کند." },
        { question: "در صورت قطع موقت اینترنت چه اتفاقی می‌افتد؟", answer: "با تعریف مهلت آفلاین، برنامه می‌تواند هنگام اختلال موقت ارتباط به کار ادامه دهد. رد صریح مجوز باید از خطای موقت شبکه جداگانه مدیریت شود." }
      ],
      ctaTitle: "چرخه عمر مجوزهای نرم‌افزار خود را مدیریت کنید",
      ctaText: "درباره محصولات، مدل فعال‌سازی و قواعد صدور مجوزتان با ما گفتگو کنید تا راهکار متناسب با شیوه عرضه نرم‌افزار شما بررسی شود.",
      ctaButton: "مشاوره مدیریت لایسنس", contactHref: "/contact/", homeHref: "/", alternateHref: "/en/products/licensing/",
      labels: { overview: "معرفی محصول", features: "قابلیت‌ها", benefits: "مزایا", useCases: "موارد استفاده", architecture: "معماری سامانه", faq: "پرسش‌های متداول" }
    }
  },
  "workflow-engine": {
    en: {
      slug: "workflow-engine", lang: "en", dir: "ltr",
      title: "Workflow Engine",
      subtitle: "Structure business processes and coordinate work from start to finish",
      description: "Define process stages, coordinate tasks and manage approvals with a workflow foundation that helps make business operations more consistent, visible and manageable.",
      eyebrow: "BUSINESS PROCESS AUTOMATION",
      overviewTitle: "Turn repeatable processes into managed workflows",
      overview: "Microzod Workflow Engine is intended to provide a configurable foundation for modeling and running business processes. Instead of relying on informal handoffs and scattered follow-ups, teams can represent work as defined stages, responsibilities and transitions, making process execution easier to coordinate and monitor.",
      challengeTitle: "Make every handoff clearer",
      challenge: "Requests, reviews and approvals often move between people and departments. When each team follows a different method, delays and uncertainty become difficult to track. A workflow engine helps define how work moves, who is responsible and what should happen next.",
      featuresTitle: "Workflow capabilities",
      features: [
        { title: "Process definition", text: "Describe business processes as stages and transitions that reflect the way work should move through an organization." },
        { title: "Task coordination", text: "Organize work items and make responsibilities clearer across teams and roles." },
        { title: "Approval flows", text: "Represent review and approval steps so requests follow a consistent path." },
        { title: "Process status", text: "Track where work stands and identify pending steps or handoffs." },
        { title: "Business rules", text: "Structure process decisions around defined conditions and operational requirements." },
        { title: "Integration potential", text: "Connect workflow execution with business applications and services as integration needs are defined." }
      ],
      benefitsTitle: "Make operations more predictable",
      benefits: ["Consistent execution of recurring processes", "Clearer ownership of tasks and approvals", "Improved visibility into pending work", "Reduced reliance on informal follow-ups", "A reusable process foundation across departments"],
      useCasesTitle: "Example use cases",
      useCases: ["Purchase and procurement approvals", "Employee onboarding and internal requests", "Document review and sign-off", "Service requests and issue handling", "Multi-step administrative processes"],
      architectureTitle: "From process definition to execution",
      architectureText: "A workflow solution typically connects a process model with task assignment, transition rules and runtime status. The exact process model and integrations can be aligned with the organization's operational requirements.",
      architecture: [
        { title: "Process model", text: "Define stages, transitions and the structure of a business process." },
        { title: "Rules and responsibilities", text: "Specify conditions, task ownership and approval responsibilities." },
        { title: "Workflow execution", text: "Move work through the defined process and maintain its current status." },
        { title: "Business integration", text: "Connect process steps to the applications and services used by the organization." }
      ],
      faqTitle: "Frequently asked questions",
      faqs: [
        { question: "What is a workflow engine?", answer: "A workflow engine is software that helps define and execute repeatable business processes by coordinating stages, tasks, decisions and transitions." },
        { question: "Which processes can be automated?", answer: "Common candidates include approvals, procurement, employee requests, document reviews and other multi-step processes. Suitability depends on how clearly the process can be defined." },
        { question: "Can workflows connect to existing systems?", answer: "Integration requirements can be assessed for the applications and services involved in your processes. The specific interfaces depend on the target systems." }
      ],
      ctaTitle: "Make your business processes easier to manage",
      ctaText: "Share a process that involves repeated handoffs, reviews or approvals. We can explore how a workflow solution could support it.",
      ctaButton: "Discuss workflow automation", contactHref: "/en/contact/", homeHref: "/en/", alternateHref: "/products/workflow-engine/",
      labels: { overview: "OVERVIEW", features: "CAPABILITIES", benefits: "BENEFITS", useCases: "USE CASES", architecture: "HOW IT WORKS", faq: "FAQ" }
    },
    fa: {
      slug: "workflow-engine", lang: "fa", dir: "rtl",
      title: "موتور گردش‌کار",
      subtitle: "ساختاربندی فرآیندهای کسب‌وکار و هماهنگی کار از ابتدا تا انتها",
      description: "مراحل فرآیندها را تعریف کنید، وظایف را هماهنگ سازید و تأییدها را با زیرساختی برای اجرای منسجم‌تر و شفاف‌تر عملیات سازمانی مدیریت کنید.",
      eyebrow: "اتوماسیون فرآیندهای کسب‌وکار",
      overviewTitle: "تبدیل فرآیندهای تکرارشونده به گردش‌کارهای قابل مدیریت",
      overview: "موتور گردش‌کار میکروزد بستری قابل پیکربندی برای مدل‌سازی و اجرای فرآیندهای کسب‌وکار فراهم می‌کند. به‌جای اتکا به ارجاع‌های غیررسمی و پیگیری‌های پراکنده، تیم‌ها می‌توانند کار را در قالب مراحل، مسئولیت‌ها و انتقال‌های مشخص تعریف کنند تا هماهنگی و نظارت بر اجرای فرآیند ساده‌تر شود.",
      challengeTitle: "شفاف‌سازی مسیر ارجاع و انجام کار",
      challenge: "درخواست‌ها، بررسی‌ها و تأییدها معمولاً میان افراد و واحدهای مختلف جابه‌جا می‌شوند. وقتی هر تیم روش متفاوتی دارد، پیگیری تأخیرها و وضعیت کار دشوار می‌شود. موتور گردش‌کار کمک می‌کند مسیر انجام کار، مسئول هر مرحله و اقدام بعدی مشخص باشد.",
      featuresTitle: "قابلیت‌های گردش‌کار",
      features: [
        { title: "تعریف فرآیند", text: "مدل‌سازی فرآیندهای سازمانی در قالب مراحل و انتقال‌هایی متناسب با نحوه انجام کار." },
        { title: "هماهنگی وظایف", text: "سازمان‌دهی کارها و شفاف‌سازی مسئولیت‌ها میان نقش‌ها و تیم‌های مختلف." },
        { title: "جریان تأیید", text: "تعریف مراحل بررسی و تأیید تا درخواست‌ها مسیر مشخص و منسجمی را طی کنند." },
        { title: "وضعیت فرآیند", text: "پیگیری محل قرارگیری هر کار در فرآیند و شناسایی مراحل یا ارجاع‌های در انتظار." },
        { title: "قواعد کسب‌وکار", text: "ساختاربندی تصمیم‌های فرآیند بر اساس شرط‌ها و الزامات عملیاتی تعریف‌شده." },
        { title: "امکان یکپارچه‌سازی", text: "اتصال اجرای گردش‌کار به نرم‌افزارها و سرویس‌های سازمان بر اساس نیازهای یکپارچه‌سازی." }
      ],
      benefitsTitle: "عملیات سازمانی قابل پیش‌بینی‌تر",
      benefits: ["اجرای منسجم فرآیندهای تکرارشونده", "شفافیت بیشتر مسئولیت وظایف و تأییدها", "دید بهتر نسبت به کارهای در انتظار", "کاهش وابستگی به پیگیری‌های غیررسمی", "زیرساختی قابل استفاده مجدد در واحدهای مختلف سازمان"],
      useCasesTitle: "نمونه موارد استفاده",
      useCases: ["فرآیندهای درخواست خرید و تأیید تأمین", "فرآیند ورود و شروع به کار کارکنان", "بررسی و تأیید اسناد", "درخواست‌های خدمات داخلی و رسیدگی به مسائل", "فرآیندهای اداری چندمرحله‌ای"],
      architectureTitle: "از تعریف فرآیند تا اجرا",
      architectureText: "یک راهکار گردش‌کار معمولاً مدل فرآیند را به تخصیص وظایف، قواعد انتقال و وضعیت اجرای فرآیند متصل می‌کند. مدل دقیق فرآیند و یکپارچه‌سازی‌ها می‌توانند با الزامات عملیاتی سازمان هماهنگ شوند.",
      architecture: [
        { title: "مدل فرآیند", text: "تعریف مراحل، انتقال‌ها و ساختار کلی فرآیند کسب‌وکار." },
        { title: "قواعد و مسئولیت‌ها", text: "تعیین شرط‌ها، مسئول انجام وظایف و مسئولیت تأییدها." },
        { title: "اجرای گردش‌کار", text: "حرکت کار در مسیر تعریف‌شده و نگهداری وضعیت جاری آن." },
        { title: "یکپارچه‌سازی سازمانی", text: "اتصال مراحل فرآیند به نرم‌افزارها و سرویس‌های مورد استفاده سازمان." }
      ],
      faqTitle: "پرسش‌های متداول",
      faqs: [
        { question: "موتور گردش‌کار چیست؟", answer: "موتور گردش‌کار نرم‌افزاری برای تعریف و اجرای فرآیندهای تکرارشونده است که مراحل، وظایف، تصمیم‌ها و انتقال‌ها را هماهنگ می‌کند." },
        { question: "چه فرآیندهایی قابلیت خودکارسازی دارند؟", answer: "فرآیندهای تأیید، خرید، درخواست‌های کارکنان، بررسی اسناد و سایر فرآیندهای چندمرحله‌ای گزینه‌های متداول هستند. امکان خودکارسازی به میزان شفافیت و قابلیت تعریف فرآیند بستگی دارد." },
        { question: "آیا گردش‌کار به سامانه‌های موجود متصل می‌شود؟", answer: "نیازهای اتصال به نرم‌افزارها و سرویس‌های درگیر در فرآیند قابل بررسی است. رابط‌های موردنیاز به سامانه‌های مقصد بستگی دارند." }
      ],
      ctaTitle: "مدیریت فرآیندهای سازمانی را ساده‌تر کنید",
      ctaText: "یک فرآیند دارای ارجاع، بررسی یا تأییدهای تکراری را با ما در میان بگذارید تا امکان استفاده از راهکار گردش‌کار را بررسی کنیم.",
      ctaButton: "مشاوره اتوماسیون گردش‌کار", contactHref: "/contact/", homeHref: "/", alternateHref: "/en/products/workflow-engine/",
      labels: { overview: "معرفی محصول", features: "قابلیت‌ها", benefits: "مزایا", useCases: "موارد استفاده", architecture: "نحوه عملکرد", faq: "پرسش‌های متداول" }
    }
  }
};
