import { useSyncExternalStore } from 'react';

export type PortfolioLanguage = 'en' | 'ar' | 'fr';

const translations: Record<Exclude<PortfolioLanguage, 'en'>, Record<string, string>> = {
  ar: {
    About: 'نبذة عني',
    Work: 'الخبرة',
    Skills: 'المهارات',
    Contact: 'التواصل',
    'Follow me': 'تابعني',
    'Open menu': 'فتح القائمة',
    'Close menu': 'إغلاق القائمة',
    'To Top': 'إلى الأعلى',
    'Back to top': 'العودة إلى الأعلى',
    "Hi, I'm Moussa": 'مرحباً، أنا موسى',
    "Hi, I'm": 'مرحباً، أنا',
    Moussa: 'موسى',
    'Software Engineer': 'مهندس برمجيات',
    'QA Automation Engineer': 'مهندس أتمتة ضمان الجودة',
    'AI Automation Engineer': 'مهندس أتمتة الذكاء الاصطناعي',
    'Frontend Developer': 'مطوّر واجهات أمامية',
    Software: 'برمجيات',
    QA: 'ضمان الجودة',
    AI: 'الذكاء الاصطناعي',
    Frontend: 'واجهات أمامية',
    SEO: 'تحسين محركات البحث',
    'Scroll Down': 'مرر للأسفل',
    'Verified by': 'تحقّق منه',
    '3 years in software': '3 سنوات في البرمجيات',
    '3 years': '3 سنوات',
    'turning complex challenges into dependable software.':
      'أحوّل التحديات المعقدة إلى برمجيات موثوقة.',
    Years: 'سنوات',
    'in Software': 'في البرمجيات',
    'SEO Specialist': 'متخصص تحسين محركات البحث',
    'Data Quality Assurance': 'ضمان جودة البيانات',
    'Blinx — Dubai, UAE (#1 digital storytelling media company)':
      'Blinx — الإمارات، دبي (أولى شركات الإعلام القصصي الرقمي)',
    'Blinx — Dubai, UAE': 'Blinx — الإمارات، دبي',
    'Avidhilda — Dubai, UAE': 'Avidhilda — الإمارات، دبي',
    "the world's second-largest oilfield services company (Oil & Gas) — Algeria":
      'ثاني أكبر شركة خدمات حقول النفط في العالم (النفط والغاز) — الجزائر',
    'Reported, tracked and verified fixes for 5,000+ defects across web, mobile and TV applications of a media platform that crossed 6 billion views in its first year.':
      'أبلغت عن أكثر من 5,000 عيب وتتبعت إصلاحها والتحقق منها عبر تطبيقات الويب والهاتف والتلفاز لمنصة إعلامية تجاوزت 6 مليارات مشاهدة في عامها الأول.',
    'Designed and executed test cases for every release, covering functional, regression, smoke and exploratory testing.':
      'صممت ونفذت حالات اختبار لكل إصدار، شملت الاختبارات الوظيفية والانحدارية والسريعة والاستكشافية.',
    'Validated end-to-end user flows across web, mobile and TV platforms to safeguard continuous release stability.':
      'تحققت من تدفقات المستخدم الكاملة عبر منصات الويب والهاتف والتلفاز لضمان استقرار الإصدارات المتواصلة.',
    'Automated navigation, responsive UI and HTTP 200 checks using Playwright (TypeScript) with the Page Object Model, reducing repetitive manual regression work by 40%.':
      'أتمتت التنقل وواجهات المستخدم المتجاوبة وفحوص HTTP 200 باستخدام Playwright (TypeScript) ونمط Page Object Model، مما قلل الاختبارات الانحدارية اليدوية المتكررة بنسبة 40%.',
    'Joined a technical meeting with TikTok in Dubai about support for the Blinx website: CDN, storage, video transcoding and recommendation engine.':
      'شاركت في اجتماع تقني مع TikTok في دبي لمناقشة دعم موقع Blinx: شبكة توصيل المحتوى والتخزين وتحويل الفيديو ومحرك التوصيات.',
    'Built an AI-powered script that generated missing meta descriptions and keywords from article titles and bodies, pushing 20,000+ metadata entries live to improve search visibility.':
      'أنشأت برنامجاً مدعوماً بالذكاء الاصطناعي لتوليد الأوصاف التعريفية والكلمات المفتاحية الناقصة من عناوين المقالات ومحتواها، ونشر أكثر من 20,000 إدخال لتحسين الظهور في نتائج البحث.',
    'Applied technical and on-page SEO to optimize website performance and search indexability.':
      'طبقت تحسين محركات البحث التقني والداخلي لتحسين أداء الموقع وقابليته للفهرسة.',
    'Built responsive, accessible web interfaces using JavaScript, TypeScript, React.js, Next.js, HTML and CSS with Git version control.':
      'أنشأت واجهات ويب متجاوبة وسهلة الوصول باستخدام JavaScript وTypeScript وReact.js وNext.js وHTML وCSS مع إدارة الإصدارات عبر Git.',
    'Collaborated with product designers to translate UI/UX wireframes into production web applications.':
      'تعاونت مع مصممي المنتجات لتحويل مخططات UI/UX إلى تطبيقات ويب جاهزة للإنتاج.',
    "Performed operational data validation, accuracy checks and quality control on-site for the world's second-largest oilfield services company in the world.":
      'نفذت التحقق من البيانات التشغيلية وفحوص الدقة ومراقبة الجودة في الموقع لصالح ثاني أكبر شركة خدمات حقول نفط في العالم.',
    "Master's Degree in Geology of Sedimentary Basins": 'ماجستير في جيولوجيا الأحواض الرسوبية',
    'Full-Stack JavaScript Development Bootcamp': 'معسكر تطوير JavaScript متكامل',
    'Graduated 2022 · Grade 16/20 (UAE attested)': 'التخرج 2022 · المعدل 16/20 (مصدق في الإمارات)',
    'Build Your First End-to-End Test with Playwright': 'أنشئ أول اختبار شامل باستخدام Playwright',
    'Full-Stack Development with React & Next.js 14': 'تطوير متكامل باستخدام React وNext.js 14',
    'JavaScript and Data Structures': 'JavaScript وهياكل البيانات',
    'One Million Prompters (Prompt Engineering for AI) — Dubai Future Foundation':
      'مليون خبير أوامر (هندسة أوامر الذكاء الاصطناعي) — مؤسسة دبي للمستقبل',
    'Playwright (TypeScript) frameworks with the Page Object Model, API checks and GitHub Actions CI.':
      'أطر عمل Playwright (TypeScript) باستخدام Page Object Model وفحوص API والتكامل المستمر عبر GitHub Actions.',
    'Functional, regression and smoke testing across web, mobile and TV: 5,000+ verified defects.':
      'اختبارات وظيفية وانحدارية وسريعة عبر الويب والهاتف والتلفاز: أكثر من 5,000 عيب تم التحقق منه.',
    'Responsive, accessible React and Next.js interfaces, from UI/UX wireframes to production.':
      'واجهات React وNext.js متجاوبة وسهلة الوصول، من مخططات UI/UX إلى الإنتاج.',
    'Technical & on-page SEO for a 50,000+ page media site, plus an AI script that pushed 20,000+ metadata entries live.':
      'تحسين محركات البحث التقني والداخلي لموقع إعلامي يضم أكثر من 50,000 صفحة، إضافة إلى برنامج ذكاء اصطناعي نشر أكثر من 20,000 إدخال بيانات وصفية.',
    'QA AUTOMATION': 'أتمتة ضمان الجودة',
    'AI + WHATSAPP': 'الذكاء الاصطناعي + واتساب',
    'AI + AUTOMATION': 'الذكاء الاصطناعي + الأتمتة',
    'SEO AUTOMATION': 'أتمتة تحسين محركات البحث',
    'Blinx.com – Automated QA with Playwright': 'Blinx.com – ضمان جودة آلي باستخدام Playwright',
    'Portfolio Test Suite': 'مجموعة اختبارات معرض الأعمال',
    'AI WhatsApp Order Bot for Cash-on-Delivery Sellers':
      'روبوت طلبات واتساب بالذكاء الاصطناعي لبائعي الدفع عند الاستلام',
    'AI-Assisted Job Application Automation | Playwright & TypeScript':
      'أتمتة التقديم للوظائف بمساعدة الذكاء الاصطناعي | Playwright وTypeScript',
    'AI-Powered SEO Metadata Script: 20,000+ Entries Pushed Live':
      'برنامج بيانات SEO مدعوم بالذكاء الاصطناعي: نشر أكثر من 20,000 إدخال',
    'Private project': 'مشروع خاص',
    '· tap for details': '· اضغط للتفاصيل',
    'Explore Project': 'استكشف المشروع',
    'Happy to walk you through it in an interview': 'يسعدني شرحه لك خلال مقابلة',
    Running: 'جارٍ تشغيل',
    'tests using 3 workers': 'اختباراً باستخدام 3 عمال',
    passed: 'ناجح',
    'all green ✓': 'الكل ناجح ✓',
    'Full name': 'الاسم الكامل',
    'Job title': 'المسمى الوظيفي',
    Experience: 'الخبرة',
    Location: 'الموقع',
    'Submitted ✓': 'تم الإرسال ✓',
    'Submit application': 'إرسال الطلب',
    'Run log': 'سجل التشغيل',
    'entries pushed live': 'إدخالات منشورة',
    'Blinx · Avidhilda': 'بلينكس · أفيدهيلدا',
    'AI Automation · QA · SEO': 'أتمتة الذكاء الاصطناعي · ضمان الجودة · تحسين محركات البحث',
    'QA · SEO · Front-end': 'ضمان الجودة · تحسين محركات البحث · واجهات أمامية',
    "Let's work together": 'لنعمل معاً',
    'Algiers, Algeria': 'الجزائر، الجزائر',
    Magazine: 'مجلة',
    'Remote & on-site (UAE, GCC)': 'عمل عن بُعد أو في الموقع (الإمارات، دول الخليج)',
    'Open to worldwide remote & on-site roles (UAE, GCC)':
      'متاح لوظائف عن بُعد أو في الموقع حول العالم (الإمارات، دول الخليج)',
    '5,000+ defects verified across web, mobile & TV':
      'تم التحقق من أكثر من 5,000 عيب عبر الويب والهاتف والتلفاز',
    "Almost 2 years at MENA's first digital-native storytelling hub: 6 billion views in its first year.":
      'قضيت قرابة سنتين في أول منصة سرد رقمي في الشرق الأوسط وشمال أفريقيا: 6 مليارات مشاهدة في عامها الأول.',
    "Almost 2 years at MENA's first digital-native storytelling hub:":
      'قرابة سنتين في أول منصة سرد رقمي في الشرق الأوسط وشمال أفريقيا:',
    '6 billion views in its first year.': '6 مليارات مشاهدة في عامها الأول.',
    'Campaign Middle East': 'كامبين الشرق الأوسط',
    'See the proofs ·': 'اطلع على الأدلة ·',
    proofs: 'الأدلة',
    "Click on the icons to navigate to the companies' websites.":
      'اضغط على الأيقونات للانتقال إلى مواقع الشركات.',
    'Years in Software': 'سنوات في البرمجيات',
    'Less manual regression work': 'تقليل الاختبارات الانحدارية اليدوية',
    'home page renders the hero story': 'تعرض الصفحة الرئيسية القصة الرئيسية',
    'top navigation opens every section': 'يفتح شريط التنقل جميع الأقسام',
    'video player starts and shows controls': 'يبدأ مشغل الفيديو ويعرض أدوات التحكم',
    'GET /api/articles returns 200 + payload': 'يعيد GET /api/articles الحالة 200 والبيانات',
    'mobile menu opens on Pixel 7': 'تفتح قائمة الهاتف على Pixel 7',
    'search returns matching stories': 'يعرض البحث القصص المطابقة',
    'article page has title and meta': 'تحتوي صفحة المقال على عنوان وبيانات وصفية',
    'responsive layout on iPhone 14': 'التصميم متجاوب على iPhone 14',
    'footer links all return 200': 'تعيد جميع روابط التذييل الحالة 200',
    'language switch keeps the page': 'يغير اختيار اللغة دون مغادرة الصفحة',
    '0 violations ✓': '0 مخالفات ✓',
    'scanning…': 'جارٍ الفحص…',
    'HTML report + screenshots': 'تقرير HTML ولقطات الشاشة',
    'QA Engineer (Manual + Automation)': 'مهندس ضمان الجودة (يدوي وأتمتة)',
    Recruiter: 'مسؤول التوظيف',
    Client: 'عميل',
    'Company / recruiter': 'الشركة / مسؤول التوظيف',
    'Choose Client or Company': 'اختر عميلًا أو شركة',
    'Explore my projects or contact me.': 'استكشف مشاريعي أو تواصل معي.',
    'Explore projects': 'استكشف المشاريع',
    'Contact me': 'تواصل معي',
    'Website language': 'لغة الموقع',
    'Mute sound effects': 'كتم المؤثرات الصوتية',
    'Turn on sound effects': 'تشغيل المؤثرات الصوتية',
    'Tap anywhere for sound': 'اضغط في أي مكان لتشغيل الصوت',
    'Click anywhere for sound': 'انقر في أي مكان لتشغيل الصوت',
    'Defects verified': 'عيوب تم التحقق منها',
    'SEO entries live': 'إدخالات SEO منشورة',
    'Moussa Software | Software Engineer · QA & AI Automation':
      'موسى للبرمجيات | مهندس برمجيات · ضمان الجودة وأتمتة الذكاء الاصطناعي',
    'Artificial intelligence': 'الذكاء الاصطناعي',
    'First Digital Storytelling Hub in MENA': 'أول منصة سرد رقمي في الشرق الأوسط وشمال أفريقيا',
    'Oil Trading': 'تجارة النفط',
    'by email': 'عبر البريد الإلكتروني',
    submitted: 'تم الإرسال',
    skipped: 'تم التخطي',
    'needs review': 'بحاجة إلى مراجعة',
    'QA Automation Engineer · Dubai': 'مهندس أتمتة ضمان الجودة · دبي',
    'Frontend Developer · Remote': 'مطوّر واجهات أمامية · عن بُعد',
    'Senior SDET · on-site only': 'مهندس تطوير برمجيات أول للاختبار · في الموقع فقط',
    'Software Engineer · Abu Dhabi': 'مهندس برمجيات · أبوظبي',
    'Playwright Engineer · Remote': 'مهندس Playwright · عن بُعد',
    'Gulf startups raise record funding': 'الشركات الناشئة الخليجية تجمع تمويلاً قياسياً',
    'Gulf startups raised record funding this year: who invested, which sectors…':
      'جمعت الشركات الناشئة الخليجية تمويلاً قياسياً هذا العام: من استثمر وفي أي قطاعات…',
    "Inside Dubai's new creator economy": 'داخل اقتصاد صناع المحتوى الجديد في دبي',
    "How Dubai's creators turn short videos into full-time careers, in numbers…":
      'كيف يحول صناع المحتوى في دبي الفيديوهات القصيرة إلى وظائف بدوام كامل، بالأرقام…',
    'Football: the derby in 5 moments': 'كرة القدم: ديربي في 5 لحظات',
    'The five moments that decided the derby, from the early goal to…':
      'اللحظات الخمس التي حسمت الديربي، من الهدف المبكر إلى…',
    'Ramadan recipes from across MENA': 'وصفات رمضانية من أنحاء الشرق الأوسط وشمال أفريقيا',
    'Ten Ramadan recipes from Morocco to Oman, with the stories behind…':
      'عشر وصفات رمضانية من المغرب إلى عُمان، مع القصص وراءها…',
    'See the proofs · الدلائل (PDF, opens in a new tab)':
      'عرض الأدلة (PDF، يفتح في علامة تبويب جديدة)',
    title: 'العنوان',
    meta: 'وصف البحث',
    '10/10 green': '10/10 ناجح',
    'New order · Montre X8 · 4500 DA · Oran': 'طلب جديد · Montre X8 · 4500 دج · وهران',
    'Claude AI is typing…': 'Claude AI يكتب…',
    'chhal livraison l Oran?': 'كم تكلفة التوصيل إلى وهران؟',
    '6 months': '6 أشهر',
    '40.5 hours': '40.5 ساعة',
    '300 hours': '300 ساعة',
    'Apr 2025 - Nov 2026': 'أبريل 2025 - نوفمبر 2026',
    'May 2024 - Apr 2025': 'مايو 2024 - أبريل 2025',
    'Oct 2023 - Mar 2024': 'أكتوبر 2023 - مارس 2024',
    'Feb 2023 - Aug 2023': 'فبراير 2023 - أغسطس 2023',
    'Playwright (TypeScript/JS), Page Object Model, API testing with Playwright, cross-browser testing (Chromium, Firefox, WebKit, Edge), responsive & mobile emulation, role-based locators, flaky-test handling, Trace Viewer, HTML & Allure reports, Katalon Studio (basic)':
      'Playwright (TypeScript/JS)، نموذج Page Object Model، اختبار API باستخدام Playwright، اختبار عبر المتصفحات (Chromium وFirefox وWebKit وEdge)، محاكاة الأجهزة المحمولة والتصميم المتجاوب، محددات حسب الدور، معالجة الاختبارات المتقلبة، Trace Viewer، تقارير HTML وAllure، أساسيات Katalon Studio.',
    'GitHub Actions, automated pipeline triggers, regressions on pull requests, Docker (basic), Git, GitHub, Bitbucket, VS Code, Chrome DevTools':
      'GitHub Actions، تشغيل خطوط النشر آلياً، اختبارات الانحدار لطلبات السحب، أساسيات Docker، Git، GitHub، Bitbucket، VS Code، أدوات مطوري Chrome.',
    'Functional, regression, smoke & exploratory testing, cross-platform testing (web, mobile, TV), test case design & execution, defect lifecycle management, Jira, Confluence':
      'الاختبارات الوظيفية والانحدارية والسريعة والاستكشافية، الاختبار عبر الويب والهاتف والتلفاز، تصميم حالات الاختبار وتنفيذها، إدارة دورة حياة العيوب، Jira، Confluence.',
    'Postman, REST APIs, SQL (basic), TypeScript, JavaScript (ES6+), Node.js, React, Next.js, HTML5, CSS3':
      'Postman، واجهات REST API، أساسيات SQL، TypeScript، JavaScript (ES6+)، Node.js، React، Next.js، HTML5، CSS3.',
    'What I work with': 'ما أعمل به',
    'Software Engineer with 3 years in software across QA automation, frontend development and SEO, including almost 2 years at Blinx (6 billion views in its first year) building Playwright (TypeScript) frameworks with the Page Object Model and GitHub Actions CI, and reporting 5,000+ verified defects across web, mobile and TV. I build React and Next.js interfaces, backed by a 6-month full-stack JavaScript bootcamp, and created an AI-powered SEO script that pushed 20,000+ metadata entries live.':
      'مهندس برمجيات بخبرة 3 سنوات في أتمتة ضمان الجودة وتطوير واجهات المستخدم وتحسين محركات البحث، منها قرابة سنتين في Blinx (6 مليارات مشاهدة في عامها الأول)، حيث بنيت أطر عمل Playwright (TypeScript) باستخدام نمط Page Object Model وتكامل GitHub Actions، وراجعت أكثر من 5,000 عيب عبر الويب والهاتف والتلفاز. أبني واجهات React وNext.js بعد إتمام معسكر JavaScript متكامل لمدة 6 أشهر، وأنشأت برنامجاً ذكياً لتحسين محركات البحث رفع أكثر من 20,000 إدخال بيانات وصفية.',
    'The fastest way to reach me is a direct message. Pick what it is about and your message is written for you.':
      'أسهل وأسرع طريقة للتواصل معي هي إرسال رسالة مباشرة. اختر موضوع التواصل وسيتم كتابة الرسالة لك.',
    'Pick the CV for your role': 'اختر السيرة الذاتية حسب تخصصك',
    'Pick CV': 'اختر السيرة الذاتية',
    'Request CV': 'طلب السيرة الذاتية',
    'See the proofs': 'عرض الأدلة',
    'View Projects': 'عرض المشاريع',
    'View QA Projects': 'عرض مشاريع ضمان الجودة',
    'View AI Projects': 'عرض مشاريع الذكاء الاصطناعي',
    'View Front-End Projects': 'عرض مشاريع الواجهات',
    'View SEO Projects': 'عرض مشاريع تحسين محركات البحث',
    Projects: 'المشاريع',
    'See the proofs · الأدلة': 'اطلع على الأدلة',
    Introduction: 'نبذة',
    'Overview.': 'نظرة عامة.',
    'What I have done so far': 'ما أنجزته حتى الآن',
    'Work Experience.': 'الخبرة المهنية.',
    'Technical Skills': 'المهارات التقنية',
    'Learning path': 'مسار التعلم',
    'Education & Certifications.': 'التعليم والشهادات.',
    'My work': 'أعمالي',
    'Projects.': 'المشاريع.',
    'The following projects showcase my skills and experience through\n    real-world examples of my work. Each project is briefly described and\n    links to its live website. They reflect my ability to solve complex\n    problems, work with different technologies, and manage projects\n    effectively. Click on a picture to open the website.':
      'تعرض المشاريع التالية مهاراتي وخبرتي من خلال أمثلة عملية من أعمالي. يتضمن كل مشروع وصفاً موجزاً ورابطاً إلى موقعه المباشر. وهي تعكس قدرتي على حل المشكلات المعقدة والعمل بتقنيات متنوعة وإدارة المشاريع بفعالية. اضغط على الصورة لفتح الموقع.',
    'Designed and developed an automated QA framework with Playwright and TypeScript for Blinx.com, a Next.js media platform. Covered desktop and mobile cross-browser testing, API reliability, responsive interactions, CI integration, and maintainable Page Object Model infrastructure. Custom fixtures and HTTP 200 API payload checks validated navigation and responsive UI, reducing manual regression work by 40%.':
      'صممت وطورت إطاراً آلياً لضمان الجودة باستخدام Playwright وTypeScript لموقع Blinx.com، وهو منصة إعلامية مبنية على Next.js. شمل الاختبار عبر المتصفحات للحاسوب والهاتف، وموثوقية API، والتفاعلات المتجاوبة، والتكامل المستمر، وبنية Page Object Model سهلة الصيانة. تحققت التجهيزات المخصصة وفحوص استجابات API برمز HTTP 200 من التنقل والواجهة المتجاوبة، مما قلل الاختبارات الانحدارية اليدوية بنسبة 40%.',
    "Built inside Blinx's private codebase, so the test framework and its reports are not public.":
      'بُني داخل الشيفرة البرمجية الخاصة بـ Blinx، لذلك فإن إطار الاختبار وتقاريره غير متاحين للعامة.',
    'Developed Playwright end-to-end tests for critical user journeys: navigation, contact form validation, and responsive layout. • Ran the suite across 4 desktop browsers and 6 emulated phones. • Added an axe-core WCAG 2.1 AA accessibility scan. • Generated screenshots and reports for failure diagnostics.':
      'طورت اختبارات شاملة باستخدام Playwright لمسارات الاستخدام المهمة: التنقل والتحقق من نموذج التواصل والتصميم المتجاوب. • شغلت مجموعة الاختبارات على 4 متصفحات للحاسوب و6 هواتف محاكاة. • أضفت فحص إمكانية الوصول axe-core وفق WCAG 2.1 AA. • أنشأت لقطات شاشة وتقارير لتشخيص الإخفاقات.',
    "Built a Node.js (Express) server for Algerian online sellers: when a customer orders, it sends an Arabic WhatsApp message with Confirm / Cancel buttons through the WhatsApp Cloud API and tracks each order's status (pending, confirmed, cancelled). Customer questions about delivery and prices are answered by Claude AI from the shop's own information, with a keyword-based free mode when no AI key is set. Includes a customer order page, Meta webhook handling and anti-spam limits.":
      'أنشأت خادماً باستخدام Node.js وExpress للبائعين الجزائريين عبر الإنترنت: عند استلام طلب، يرسل رسالة واتساب بالعربية تتضمن زري تأكيد وإلغاء عبر WhatsApp Cloud API، ويتتبع حالة الطلب (قيد الانتظار، مؤكد، ملغى). يجيب Claude AI عن أسئلة التوصيل والأسعار اعتماداً على معلومات المتجر، مع وضع مجاني قائم على الكلمات المفتاحية عند عدم توفر مفتاح الذكاء الاصطناعي. يتضمن صفحة طلب للعميل ومعالجة Webhooks من Meta وحدوداً لمكافحة الرسائل المزعجة.',
    'Designed a browser-automation workflow with Playwright (TypeScript), Playwright MCP and an AI assistant that searches job listings by title, location and experience filters, opens each posting and completes the application form from structured CV data. A human-in-the-loop step pauses on questions the profile does not cover instead of guessing, and every application is reported in a run log (submitted, skipped, needs review).':
      'صممت سير عمل لأتمتة المتصفح باستخدام Playwright (TypeScript) وPlaywright MCP ومساعد ذكاء اصطناعي يبحث عن الوظائف وفق المسمى والموقع والخبرة، ويفتح الإعلانات ويكمل النماذج اعتماداً على بيانات السيرة الذاتية المنظمة. تتوقف العملية لمراجعة بشرية عند الأسئلة التي لا تغطيها المعلومات بدلاً من التخمين، ويسجل كل طلب في سجل التشغيل (أُرسل، تم تخطيه، يحتاج إلى مراجعة).',
    'Built an AI-powered script for Blinx.com, a Next.js media platform of 50,000+ pages, that read article titles and bodies, generated the missing meta descriptions and keywords, and pushed 20,000+ metadata entries live, closing a large-scale metadata gap and improving search visibility. Backed by recurring technical SEO audits, internal linking and Schema.org JSON-LD structured data.':
      'أنشأت برنامجاً مدعوماً بالذكاء الاصطناعي لموقع Blinx.com، وهو منصة إعلامية مبنية على Next.js تضم أكثر من 50,000 صفحة. يقرأ عناوين المقالات ومحتواها، ويولد الأوصاف التعريفية والكلمات المفتاحية الناقصة، وينشر أكثر من 20,000 إدخال بيانات وصفية، لسد فجوة واسعة وتحسين الظهور في البحث. دعمت ذلك بتدقيقات SEO تقنية دورية وربط داخلي وبيانات Schema.org JSON-LD منظمة.',
    "Built for Blinx's internal content systems, so the script and its data are not public.":
      'بُني لأنظمة المحتوى الداخلية لدى Blinx، لذلك فإن البرنامج وبياناته غير متاحين للعامة.',
    'Headquartered in Dubai Media City, blinx will target Gen Z and Millennials in the Middle East and beyond, on multiple platforms, soon.':
      'تتخذ blinx من مدينة دبي للإعلام مقراً لها، وتستهدف جيل Z وجيل الألفية في الشرق الأوسط وخارجه عبر منصات متعددة.',
    'Designed by me, 21AI Research stands as a beacon of innovation in the field of Artificial Intelligence and Machine Learning, nestled in the vibrant business landscape of Dubai, UAE.':
      'صممته بنفسي: 21AI Research منارة للابتكار في الذكاء الاصطناعي وتعلم الآلة، ضمن بيئة الأعمال الحيوية في دبي، الإمارات.',
    'Universal Couture is a premier exhibition organizing company based in the vibrant city of Dubai, at the crossroads of innovation and commerce. With an unwavering commitment to excellence and a track record of successful events':
      'Universal Couture شركة رائدة في تنظيم المعارض تتخذ من دبي النابضة بالحياة مقراً لها، عند ملتقى الابتكار والتجارة. تلتزم الشركة بالتميز ولديها سجل حافل بالفعاليات الناجحة.',
    'Empowering startups and emerging businesses, Al-Tafkeer al-Hadeth oil trading company fosters growth and enhances sales through contemporary knowledge and business strategies.':
      'تدعم شركة التفكير الحديث لتجارة النفط الشركات الناشئة والأعمال الواعدة، وتعزز النمو والمبيعات من خلال المعرفة الحديثة واستراتيجيات الأعمال.',
    'Designed and developed from scratch by me, from concept to final implementation. DAMAC Properties is a leading luxury real estate developer in the Middle East, with a track record of delivering some of the most iconic and innovative properties in the region. Founded in 2002, the company has quickly become a household name in the industry':
      'صممت وطورت من الصفر بنفسي، من الفكرة إلى التنفيذ النهائي. داماك العقارية مطور رائد للعقارات الفاخرة في الشرق الأوسط، وله سجل في تقديم مشاريع بارزة ومبتكرة. تأسست الشركة عام 2002 وأصبحت اسماً معروفاً في القطاع.',
    'Designed by me, developed from scratch by me, from concept to final implementation.':
      'صممت وطورت من الصفر بنفسي، من الفكرة إلى التنفيذ النهائي.',
    'Designed and developed from scratch by me': 'صممت وطورت من الصفر بنفسي',
    'Designed by me': 'صممته بنفسي',
    'Gogo Village is a family-owned and operated business based in the UAE, creating fun, creative, nature-inspired play spaces with cleanliness, safety and affordability for crawlers to preteens alike.':
      'Gogo Village شركة عائلية في الإمارات تنشئ مساحات لعب ممتعة ومبتكرة مستوحاة من الطبيعة، مع التركيز على النظافة والسلامة والأسعار المناسبة للأطفال من الرضع حتى ما قبل المراهقة.',
    'Designed by me, developed from scratch by me, from concept to final implementation. An engaging platform for readers to explore diverse content, stay informed on current events, trends, and topics of interest, while fostering a sense of community and offering a visually appealing and user-friendly experience.':
      'صممت وطورت من الصفر بنفسي، من الفكرة إلى التنفيذ النهائي. توفر المنصة للقراء محتوى متنوعاً ومتابعة للأخبار والاتجاهات والمواضيع المهمة، وتعزز روح المجتمع عبر تجربة جذابة بصرياً وسهلة الاستخدام.',
    'QA Automation': 'أتمتة ضمان الجودة',
    'AI Automation': 'أتمتة الذكاء الاصطناعي',
    'Front-End Development': 'تطوير الواجهات الأمامية',
    'Manual & Exploratory Testing': 'الاختبار اليدوي والاستكشافي',
    'View projects': 'عرض المشاريع',
    'Years in software': 'سنوات في البرمجيات',
    'Verified defects': 'عيوب تم التحقق منها',
    'Playwright tests': 'اختبارات Playwright',
    'SEO metadata entries pushed live': 'إدخالات بيانات وصفية مرفوعة مباشرة',
    'Test Automation': 'أتمتة الاختبارات',
    'CI/CD & DevOps': 'تكامل ونشر مستمر وعملية DevOps',
    'Manual Testing & QA': 'الاختبار اليدوي وضمان الجودة',
    'API, Data & Web Stack': 'واجهات API والبيانات وتقنيات الويب',
    Education: 'التعليم',
    Certifications: 'الشهادات',
    Languages: 'اللغات',
    Arabic: 'العربية',
    English: 'الإنجليزية',
    French: 'الفرنسية',
    Native: 'لغة أم',
    Fluent: 'طلاقة',
    'Get in touch': 'تواصل معي',
    'Contact.': 'التواصل.',
    'Who are you?': 'من أنت؟',
    'Choose Client or Company / recruiter to prepare your message.':
      'اختر عميلًا أو شركة / مسؤول توظيف لإعداد رسالتك.',
    'Job opportunity': 'فرصة عمل',
    'Freelance project': 'مشروع مستقل',
    'Your message': 'رسالتك',
    'Send on WhatsApp': 'الإرسال عبر واتساب',
    'Send by email': 'الإرسال بالبريد الإلكتروني',
    'Message on LinkedIn': 'المراسلة عبر لينكدإن',
    'Connect and send a note': 'تواصل وأرسل رسالة',
    'Copy email address': 'نسخ عنوان البريد الإلكتروني',
    'Email address copied': 'تم نسخ عنوان البريد الإلكتروني',
    'Live preview': 'معاينة مباشرة',
  },
  fr: {
    About: 'À propos',
    Work: 'Expérience',
    Skills: 'Compétences',
    Projects: 'Projets',
    Contact: 'Contact',
    'Follow me': 'Suivez-moi',
    'Open menu': 'Ouvrir le menu',
    'Close menu': 'Fermer le menu',
    'To Top': 'Retour en haut',
    'Back to top': 'Retour en haut',
    "Hi, I'm Moussa": "Je m'appelle Moussa",
    'Software Engineer': 'Ingénieur logiciel',
    'QA Automation Engineer': 'Ingénieur en automatisation QA',
    'AI Automation Engineer': 'Ingénieur en automatisation IA',
    'Frontend Developer': 'Développeur Front-End',
    'SEO Specialist': 'Spécialiste SEO',
    Client: 'Client',
    'Company / recruiter': 'Entreprise / recruteur',
    'Choose Client or Company': 'Choisissez Client ou Entreprise',
    'Explore my projects or contact me.': 'Découvrez mes projets ou contactez-moi.',
    'Explore projects': 'Découvrir les projets',
    'Contact me': 'Me contacter',
    Software: 'Logiciel',
    QA: 'QA',
    AI: 'IA',
    Frontend: 'Front-End',
    SEO: 'SEO',
    'Scroll Down': 'Défiler vers le bas',
    'Verified by': 'Vérifié par',
    '3 years in software': '3 ans dans le logiciel',
    '3 years': '3 ans',
    'turning complex challenges into dependable software.':
      'Je transforme des défis complexes en logiciels fiables.',
    'QA Engineer (Manual + Automation)': 'Ingénieur QA (manuel et automatisation)',
    'Data Quality Assurance': 'Assurance qualité des données',
    'Blinx — Dubai, UAE (#1 digital storytelling media company)':
      'Blinx — EAU, Dubaï (première entreprise de médias numériques narratifs)',
    'Blinx — Dubai, UAE': 'Blinx — EAU, Dubaï',
    'Avidhilda — Dubai, UAE': 'Avidhilda — Dubaï',
    "the world's second-largest oilfield services company (Oil & Gas) — Algeria":
      'la deuxième plus grande société de services pétroliers au monde (pétrole et gaz) — Algérie',
    'Reported, tracked and verified fixes for 5,000+ defects across web, mobile and TV applications of a media platform that crossed 6 billion views in its first year.':
      'Signalement, suivi et vérification de la correction de plus de 5 000 anomalies sur les applications web, mobiles et TV d’une plateforme média ayant dépassé 6 milliards de vues lors de sa première année.',
    'Designed and executed test cases for every release, covering functional, regression, smoke and exploratory testing.':
      'Conception et exécution de cas de test à chaque version : tests fonctionnels, de régression, smoke et exploratoires.',
    'Validated end-to-end user flows across web, mobile and TV platforms to safeguard continuous release stability.':
      'Validation des parcours utilisateur de bout en bout sur les plateformes web, mobiles et TV afin de garantir la stabilité des mises en production continues.',
    'Automated navigation, responsive UI and HTTP 200 checks using Playwright (TypeScript) with the Page Object Model, reducing repetitive manual regression work by 40%.':
      'Automatisation de la navigation, de l’interface responsive et des vérifications HTTP 200 avec Playwright (TypeScript) et le modèle Page Object Model, réduisant de 40 % les tests de régression manuels répétitifs.',
    'Joined a technical meeting with TikTok in Dubai about support for the Blinx website: CDN, storage, video transcoding and recommendation engine.':
      'Participation à une réunion technique avec TikTok à Dubaï sur le soutien du site Blinx : CDN, stockage, transcodage vidéo et moteur de recommandation.',
    'Built an AI-powered script that generated missing meta descriptions and keywords from article titles and bodies, pushing 20,000+ metadata entries live to improve search visibility.':
      'Création d’un script utilisant l’IA pour générer les méta-descriptions et mots-clés manquants à partir des articles, avec plus de 20 000 entrées publiées pour améliorer la visibilité dans les moteurs de recherche.',
    'Applied technical and on-page SEO to optimize website performance and search indexability.':
      'Mise en œuvre du SEO technique et on-page pour optimiser les performances et l’indexation du site.',
    'Built responsive, accessible web interfaces using JavaScript, TypeScript, React.js, Next.js, HTML and CSS with Git version control.':
      'Création d’interfaces web responsives et accessibles avec JavaScript, TypeScript, React.js, Next.js, HTML et CSS, avec gestion de versions Git.',
    'Collaborated with product designers to translate UI/UX wireframes into production web applications.':
      'Collaboration avec les designers produit pour transformer les maquettes UI/UX en applications web de production.',
    "Performed operational data validation, accuracy checks and quality control on-site for the world's second-largest oilfield services company in the world.":
      'Validation des données opérationnelles, contrôles d’exactitude et assurance qualité sur site pour la deuxième plus grande entreprise de services pétroliers au monde.',
    "Master's Degree in Geology of Sedimentary Basins":
      'Master en géologie des bassins sédimentaires',
    'Full-Stack JavaScript Development Bootcamp': 'Bootcamp de développement JavaScript full-stack',
    'Graduated 2022 · Grade 16/20 (UAE attested)':
      'Diplômé en 2022 · Note 16/20 (attestée aux Émirats)',
    'Build Your First End-to-End Test with Playwright':
      'Créer votre premier test de bout en bout avec Playwright',
    'Full-Stack Development with React & Next.js 14':
      'Développement full-stack avec React et Next.js 14',
    'JavaScript and Data Structures': 'JavaScript et structures de données',
    'One Million Prompters (Prompt Engineering for AI) — Dubai Future Foundation':
      'Un million de créateurs de prompts (ingénierie de prompts IA) — Dubai Future Foundation',
    'Playwright (TypeScript) frameworks with the Page Object Model, API checks and GitHub Actions CI.':
      'Frameworks Playwright (TypeScript) avec Page Object Model, vérifications API et intégration continue GitHub Actions.',
    'Functional, regression and smoke testing across web, mobile and TV: 5,000+ verified defects.':
      'Tests fonctionnels, de régression et smoke sur web, mobile et TV : plus de 5 000 anomalies vérifiées.',
    'Responsive, accessible React and Next.js interfaces, from UI/UX wireframes to production.':
      'Interfaces React et Next.js responsives et accessibles, des maquettes UI/UX à la production.',
    'Technical & on-page SEO for a 50,000+ page media site, plus an AI script that pushed 20,000+ metadata entries live.':
      'SEO technique et on-page pour un site média de plus de 50 000 pages, et script IA ayant publié plus de 20 000 entrées de métadonnées.',
    'QA AUTOMATION': 'AUTOMATISATION QA',
    'AI + WHATSAPP': 'IA + WHATSAPP',
    'AI + AUTOMATION': 'IA + AUTOMATISATION',
    'SEO AUTOMATION': 'AUTOMATISATION SEO',
    'Blinx.com – Automated QA with Playwright': 'Blinx.com – Automatisation QA avec Playwright',
    'Portfolio Test Suite': 'Suite de tests du portfolio',
    'AI WhatsApp Order Bot for Cash-on-Delivery Sellers':
      'Bot WhatsApp de commandes IA pour vendeurs en paiement à la livraison',
    'AI-Assisted Job Application Automation | Playwright & TypeScript':
      'Automatisation des candidatures avec l’IA | Playwright & TypeScript',
    'AI-Powered SEO Metadata Script: 20,000+ Entries Pushed Live':
      'Script IA de métadonnées SEO : plus de 20 000 entrées publiées',
    'Private project': 'Projet privé',
    '· tap for details': '· appuyez pour les détails',
    'Explore Project': 'Découvrir le projet',
    'Happy to walk you through it in an interview':
      'Je serai ravi de vous le présenter en entretien',
    Running: 'Exécution de',
    'tests using 3 workers': 'tests avec 3 workers',
    passed: 'réussis',
    'all green ✓': 'tout est réussi ✓',
    'Full name': 'Nom complet',
    'Job title': 'Intitulé du poste',
    Experience: 'Expérience',
    Location: 'Lieu',
    'Submitted ✓': 'Envoyée ✓',
    'Submit application': 'Envoyer la candidature',
    'Run log': 'Journal d’exécution',
    'Blinx · Avidhilda': 'Blinx · Avidhilda',
    'AI Automation · QA · SEO': 'Automatisation IA · QA · SEO',
    'QA · SEO · Front-end': 'QA · SEO · Front-End',
    "Let's work together": 'Travaillons ensemble',
    'Algiers, Algeria': 'Alger, Algérie',
    'Remote & on-site (UAE, GCC)': 'À distance ou sur site (Émirats, CCG)',
    'Open to worldwide remote & on-site roles (UAE, GCC)':
      'Disponible pour des postes à distance ou sur site dans le monde entier (Émirats, CCG)',
    '5,000+ defects verified across web, mobile & TV':
      'Plus de 5 000 anomalies vérifiées sur web, mobile et télévision',
    "Almost 2 years at MENA's first digital-native storytelling hub: 6 billion views in its first year.":
      'Près de 2 ans au sein du premier hub numérique de narration du Moyen-Orient : 6 milliards de vues dès sa première année.',
    "Hi, I'm": "Je m'appelle",
    Years: 'ans',
    'in Software': 'dans le logiciel',
    'Years in Software': 'Années dans le logiciel',
    'See the proofs ·': 'Voir les preuves ·',
    proofs: 'preuves',
    "Click on the icons to navigate to the companies' websites.":
      'Cliquez sur les icônes pour accéder aux sites des entreprises.',
    'Less manual regression work': 'Réduction du travail de régression manuel',
    'home page renders the hero story': 'la page d’accueil affiche l’article principal',
    'top navigation opens every section': 'la navigation supérieure ouvre chaque section',
    'video player starts and shows controls': 'le lecteur vidéo démarre et affiche les commandes',
    'GET /api/articles returns 200 + payload': 'GET /api/articles renvoie 200 et le contenu',
    'mobile menu opens on Pixel 7': 'le menu mobile s’ouvre sur Pixel 7',
    'search returns matching stories': 'la recherche affiche les articles correspondants',
    'article page has title and meta': 'la page d’article contient un titre et des métadonnées',
    'responsive layout on iPhone 14': 'mise en page responsive sur iPhone 14',
    'footer links all return 200': 'tous les liens du pied de page renvoient 200',
    'language switch keeps the page': 'le changement de langue conserve la page',
    '0 violations ✓': '0 violation ✓',
    'scanning…': 'analyse en cours…',
    'HTML report + screenshots': 'rapport HTML et captures d’écran',
    'Designed by me, developed from scratch by me, from concept to final implementation.':
      'Conçu et développé entièrement par moi, du concept à la réalisation.',
    'Designed and developed from scratch by me': 'Conçu et développé entièrement par moi',
    'Designed by me': 'Conçu par moi',
    'Artificial intelligence': 'Intelligence artificielle',
    'Oil Trading': 'Négoce pétrolier',
    'First Digital Storytelling Hub in MENA':
      'Premier hub de narration numérique au Moyen-Orient et en Afrique du Nord',
    'Moussa Software | Software Engineer · QA & AI Automation':
      'Moussa Software | Ingénieur logiciel · QA et automatisation IA',
    Magazine: 'Magazine',
    'Mute sound effects': 'Couper les effets sonores',
    'Turn on sound effects': 'Activer les effets sonores',
    'Tap anywhere for sound': 'Touchez l’écran pour activer le son',
    'Click anywhere for sound': 'Cliquez n’importe où pour activer le son',
    'Defects verified': 'Anomalies vérifiées',
    'SEO entries live': 'Entrées SEO publiées',
    'by email': 'par e-mail',
    submitted: 'envoyée',
    skipped: 'ignorée',
    'needs review': 'à vérifier',
    'QA Automation Engineer · Dubai': 'Ingénieur QA automatisation · Dubaï',
    'Frontend Developer · Remote': 'Développeur Front-End · À distance',
    'Senior SDET · on-site only': 'SDET senior · sur site uniquement',
    'Software Engineer · Abu Dhabi': 'Ingénieur logiciel · Abou Dabi',
    'Playwright Engineer · Remote': 'Ingénieur Playwright · À distance',
    'Gulf startups raise record funding': 'Les startups du Golfe lèvent un financement record',
    'Gulf startups raised record funding this year: who invested, which sectors…':
      'Les startups du Golfe ont levé des fonds records cette année : investisseurs, secteurs…',
    "Inside Dubai's new creator economy": 'Dans la nouvelle économie des créateurs à Dubaï',
    "How Dubai's creators turn short videos into full-time careers, in numbers…":
      'Comment les créateurs de Dubaï font des vidéos courtes un métier à temps plein, en chiffres…',
    'Football: the derby in 5 moments': 'Football : le derby en 5 moments',
    'The five moments that decided the derby, from the early goal to…':
      'Les cinq moments décisifs du derby, du but précoce à…',
    'Ramadan recipes from across MENA': 'Recettes du Ramadan du Moyen-Orient et d’Afrique du Nord',
    'Ten Ramadan recipes from Morocco to Oman, with the stories behind…':
      'Dix recettes du Ramadan du Maroc à Oman, avec les histoires qui les accompagnent…',
    'See the proofs · الدلائل (PDF, opens in a new tab)':
      'Voir les preuves (PDF, ouvre un nouvel onglet)',
    title: 'titre',
    meta: 'méta-description',
    '10/10 green': '10/10 réussis',
    'New order · Montre X8 · 4500 DA · Oran': 'Nouvelle commande · Montre X8 · 4 500 DA · Oran',
    'مرحبا Ali 👋 شكرا على طلبك: Montre X8 بسعر 4500 دج، التوصيل إلى Oran. هل تؤكد الطلب؟':
      'Bonjour Ali 👋 merci pour votre commande : Montre X8 à 4 500 DA, livraison à Oran. Confirmez-vous la commande ?',
    'تأكيد ✅': 'Confirmer ✅',
    'إلغاء ❌': 'Annuler ❌',
    '✅ تم تأكيد طلبك!': '✅ Votre commande est confirmée !',
    'chhal livraison l Oran?': 'Combien coûte la livraison à Oran ?',
    '🚚 التوصيل إلى وهران: 600-900 دج، خلال 24-72 ساعة':
      '🚚 Livraison à Oran : 600–900 DA sous 24 à 72 heures',
    'Claude AI is typing…': 'Claude AI écrit…',
    '6 months': '6 mois',
    '40.5 hours': '40,5 heures',
    '300 hours': '300 heures',
    'Apr 2025 - Nov 2026': 'Avr. 2025 - Nov. 2026',
    'May 2024 - Apr 2025': 'Mai 2024 - Avr. 2025',
    'Oct 2023 - Mar 2024': 'Oct. 2023 - Mars 2024',
    'Feb 2023 - Aug 2023': 'Févr. 2023 - Août 2023',
    'Playwright (TypeScript/JS), Page Object Model, API testing with Playwright, cross-browser testing (Chromium, Firefox, WebKit, Edge), responsive & mobile emulation, role-based locators, flaky-test handling, Trace Viewer, HTML & Allure reports, Katalon Studio (basic)':
      'Playwright (TypeScript/JS), Page Object Model, tests API avec Playwright, tests multi-navigateurs (Chromium, Firefox, WebKit, Edge), émulation mobile et responsive, sélecteurs par rôle, gestion des tests instables, Trace Viewer, rapports HTML et Allure, notions de Katalon Studio.',
    'GitHub Actions, automated pipeline triggers, regressions on pull requests, Docker (basic), Git, GitHub, Bitbucket, VS Code, Chrome DevTools':
      'GitHub Actions, déclenchement automatique des pipelines, tests de régression sur les pull requests, notions de Docker, Git, GitHub, Bitbucket, VS Code, Chrome DevTools.',
    'Functional, regression, smoke & exploratory testing, cross-platform testing (web, mobile, TV), test case design & execution, defect lifecycle management, Jira, Confluence':
      'Tests fonctionnels, de régression, smoke et exploratoires, tests multiplateformes (web, mobile, TV), conception et exécution de cas de test, gestion du cycle de vie des anomalies, Jira, Confluence.',
    'Postman, REST APIs, SQL (basic), TypeScript, JavaScript (ES6+), Node.js, React, Next.js, HTML5, CSS3':
      'Postman, API REST, notions de SQL, TypeScript, JavaScript (ES6+), Node.js, React, Next.js, HTML5, CSS3.',
    "Almost 2 years at MENA's first digital-native storytelling hub:":
      'Près de 2 ans au sein du premier hub numérique de narration du Moyen-Orient :',
    '6 billion views in its first year.': '6 milliards de vues dès sa première année.',
    'Campaign Middle East': 'Campaign Middle East',
    'What I work with': 'Mes technologies',
    'Software Engineer with 3 years in software across QA automation, frontend development and SEO, including almost 2 years at Blinx (6 billion views in its first year) building Playwright (TypeScript) frameworks with the Page Object Model and GitHub Actions CI, and reporting 5,000+ verified defects across web, mobile and TV. I build React and Next.js interfaces, backed by a 6-month full-stack JavaScript bootcamp, and created an AI-powered SEO script that pushed 20,000+ metadata entries live.':
      'Ingénieur logiciel avec 3 ans d’expérience en automatisation QA, développement Front-End et SEO, dont près de 2 ans chez Blinx (6 milliards de vues la première année), avec la création de frameworks Playwright (TypeScript) utilisant le Page Object Model et GitHub Actions CI, et plus de 5 000 anomalies vérifiées sur web, mobile et télévision. Je développe des interfaces React et Next.js après un bootcamp JavaScript full-stack de 6 mois et j’ai créé un script SEO alimenté par l’IA ayant publié plus de 20 000 entrées de métadonnées.',
    'The fastest way to reach me is a direct message. Pick what it is about and your message is written for you.':
      'Le moyen le plus rapide de me contacter est un message direct. Choisissez le sujet et votre message sera préparé pour vous.',
    'Pick the CV for your role': 'Choisissez le CV correspondant',
    'Pick CV': 'Choisir un CV',
    'Request CV': 'Demander le CV',
    'See the proofs': 'Voir les preuves',
    'View Projects': 'Voir les projets',
    'View QA Projects': 'Voir les projets QA',
    'View AI Projects': 'Voir les projets IA',
    'View Front-End Projects': 'Voir les projets Front-End',
    'View SEO Projects': 'Voir les projets SEO',
    'See the proofs · الأدلة': 'Voir les preuves',
    Introduction: 'Introduction',
    'Overview.': 'Présentation.',
    'What I have done so far': 'Ce que j’ai réalisé jusqu’ici',
    'Work Experience.': 'Expérience professionnelle.',
    'Technical Skills': 'Compétences techniques',
    'Learning path': 'Parcours d’apprentissage',
    'Education & Certifications.': 'Formation & certifications.',
    'My work': 'Mes travaux',
    'Projects.': 'Projets.',
    'The following projects showcase my skills and experience through\n    real-world examples of my work. Each project is briefly described and\n    links to its live website. They reflect my ability to solve complex\n    problems, work with different technologies, and manage projects\n    effectively. Click on a picture to open the website.':
      'Les projets suivants illustrent mes compétences et mon expérience à travers des exemples concrets. Chaque projet est brièvement décrit et renvoie vers son site en ligne. Ils témoignent de ma capacité à résoudre des problèmes complexes, à travailler avec différentes technologies et à gérer des projets efficacement. Cliquez sur une image pour ouvrir le site.',
    'Designed and developed an automated QA framework with Playwright and TypeScript for Blinx.com, a Next.js media platform. Covered desktop and mobile cross-browser testing, API reliability, responsive interactions, CI integration, and maintainable Page Object Model infrastructure. Custom fixtures and HTTP 200 API payload checks validated navigation and responsive UI, reducing manual regression work by 40%.':
      'Conception et développement d’un framework QA automatisé avec Playwright et TypeScript pour Blinx.com, une plateforme média Next.js. Tests multi-navigateurs sur ordinateur et mobile, fiabilité des API, interactions responsive, intégration CI et architecture Page Object Model maintenable. Des fixtures personnalisées et des vérifications de réponses API HTTP 200 ont validé la navigation et l’interface responsive, réduisant de 40 % les tests de régression manuels.',
    "Built inside Blinx's private codebase, so the test framework and its reports are not public.":
      'Développé dans le code privé de Blinx ; le framework de test et ses rapports ne sont donc pas publics.',
    'Developed Playwright end-to-end tests for critical user journeys: navigation, contact form validation, and responsive layout. • Ran the suite across 4 desktop browsers and 6 emulated phones. • Added an axe-core WCAG 2.1 AA accessibility scan. • Generated screenshots and reports for failure diagnostics.':
      'Développement de tests de bout en bout avec Playwright pour les parcours essentiels : navigation, validation du formulaire de contact et mise en page responsive. • Exécution sur 4 navigateurs desktop et 6 téléphones émulés. • Ajout d’un audit d’accessibilité axe-core WCAG 2.1 AA. • Génération de captures et de rapports pour diagnostiquer les échecs.',
    "Built a Node.js (Express) server for Algerian online sellers: when a customer orders, it sends an Arabic WhatsApp message with Confirm / Cancel buttons through the WhatsApp Cloud API and tracks each order's status (pending, confirmed, cancelled). Customer questions about delivery and prices are answered by Claude AI from the shop's own information, with a keyword-based free mode when no AI key is set. Includes a customer order page, Meta webhook handling and anti-spam limits.":
      'Création d’un serveur Node.js (Express) pour les vendeurs en ligne algériens : lorsqu’un client commande, il envoie un message WhatsApp en arabe avec des boutons Confirmer / Annuler via l’API WhatsApp Cloud et suit le statut de chaque commande (en attente, confirmée, annulée). Claude AI répond aux questions sur la livraison et les prix à partir des informations du magasin, avec un mode gratuit par mots-clés sans clé IA. Comprend une page de commande, la gestion des webhooks Meta et des limites anti-spam.',
    'Designed a browser-automation workflow with Playwright (TypeScript), Playwright MCP and an AI assistant that searches job listings by title, location and experience filters, opens each posting and completes the application form from structured CV data. A human-in-the-loop step pauses on questions the profile does not cover instead of guessing, and every application is reported in a run log (submitted, skipped, needs review).':
      'Conception d’un workflow d’automatisation navigateur avec Playwright (TypeScript), Playwright MCP et un assistant IA qui recherche des offres selon le poste, le lieu et l’expérience, puis remplit les formulaires à partir des données structurées du CV. Une étape avec validation humaine s’arrête sur les questions non couvertes par le profil au lieu de deviner. Chaque candidature apparaît dans un journal (envoyée, ignorée, à vérifier).',
    'Built an AI-powered script for Blinx.com, a Next.js media platform of 50,000+ pages, that read article titles and bodies, generated the missing meta descriptions and keywords, and pushed 20,000+ metadata entries live, closing a large-scale metadata gap and improving search visibility. Backed by recurring technical SEO audits, internal linking and Schema.org JSON-LD structured data.':
      'Création d’un script IA pour Blinx.com, plateforme média Next.js de plus de 50 000 pages. Il analyse les titres et contenus des articles, génère les méta-descriptions et mots-clés manquants, puis publie plus de 20 000 entrées pour combler un important manque de métadonnées et améliorer la visibilité dans les moteurs de recherche. Le travail s’appuie sur des audits SEO techniques réguliers, le maillage interne et les données structurées Schema.org JSON-LD.',
    "Built for Blinx's internal content systems, so the script and its data are not public.":
      'Développé pour les systèmes de contenu internes de Blinx ; le script et ses données ne sont donc pas publics.',
    'Headquartered in Dubai Media City, blinx will target Gen Z and Millennials in the Middle East and beyond, on multiple platforms, soon.':
      'Basée à Dubai Media City, blinx s’adresse à la génération Z et aux millennials au Moyen-Orient et ailleurs, bientôt sur plusieurs plateformes.',
    'Designed by me, 21AI Research stands as a beacon of innovation in the field of Artificial Intelligence and Machine Learning, nestled in the vibrant business landscape of Dubai, UAE.':
      'Conçu par moi : 21AI Research est un pôle d’innovation en intelligence artificielle et en apprentissage automatique, au cœur de l’environnement économique dynamique de Dubaï, aux Émirats.',
    'Universal Couture is a premier exhibition organizing company based in the vibrant city of Dubai, at the crossroads of innovation and commerce. With an unwavering commitment to excellence and a track record of successful events':
      'Universal Couture est une entreprise de premier plan dans l’organisation d’expositions, basée à Dubaï, au carrefour de l’innovation et du commerce. Elle s’engage constamment pour l’excellence et s’appuie sur une solide expérience d’événements réussis.',
    'Empowering startups and emerging businesses, Al-Tafkeer al-Hadeth oil trading company fosters growth and enhances sales through contemporary knowledge and business strategies.':
      'La société de négoce pétrolier Al-Tafkeer al-Hadeth accompagne les startups et entreprises émergentes, favorise leur croissance et développe leurs ventes grâce à des connaissances actuelles et des stratégies commerciales modernes.',
    'Designed and developed from scratch by me, from concept to final implementation. DAMAC Properties is a leading luxury real estate developer in the Middle East, with a track record of delivering some of the most iconic and innovative properties in the region. Founded in 2002, the company has quickly become a household name in the industry':
      'Conçu et développé entièrement par moi, du concept à la réalisation. DAMAC Properties est un promoteur immobilier de luxe majeur au Moyen-Orient, connu pour plusieurs projets emblématiques et innovants. Fondée en 2002, l’entreprise est rapidement devenue une référence du secteur.',
    'Gogo Village is a family-owned and operated business based in the UAE, creating fun, creative, nature-inspired play spaces with cleanliness, safety and affordability for crawlers to preteens alike.':
      'Gogo Village est une entreprise familiale des Émirats qui crée des espaces de jeu amusants et créatifs inspirés de la nature, en privilégiant la propreté, la sécurité et des tarifs abordables, des tout-petits aux préadolescents.',
    'Designed by me, developed from scratch by me, from concept to final implementation. An engaging platform for readers to explore diverse content, stay informed on current events, trends, and topics of interest, while fostering a sense of community and offering a visually appealing and user-friendly experience.':
      'Conçu et développé entièrement par moi, du concept à la réalisation. Une plateforme attrayante permettant aux lecteurs d’explorer des contenus variés, de suivre l’actualité, les tendances et leurs sujets d’intérêt, tout en favorisant le lien communautaire grâce à une expérience conviviale et soignée.',
    'QA Automation': 'Automatisation QA',
    'AI Automation': 'Automatisation IA',
    'Front-End Development': 'Développement Front-End',
    'Manual & Exploratory Testing': 'Tests manuels et exploratoires',
    'View projects': 'Voir les projets',
    'Years in software': 'Années dans le logiciel',
    'Verified defects': 'Anomalies vérifiées',
    'Playwright tests': 'Tests Playwright',
    'SEO metadata entries pushed live': 'Entrées SEO mises en ligne',
    'Test Automation': 'Automatisation des tests',
    'CI/CD & DevOps': 'CI/CD & DevOps',
    'Manual Testing & QA': 'Tests manuels & QA',
    'API, Data & Web Stack': 'API, données & technologies web',
    Education: 'Formation',
    Certifications: 'Certifications',
    Languages: 'Langues',
    Arabic: 'Arabe',
    English: 'Anglais',
    French: 'Français',
    Native: 'Langue maternelle',
    Fluent: 'Courant',
    'Get in touch': 'Entrer en contact',
    'Contact.': 'Contact.',
    'Who are you?': 'Qui êtes-vous ?',
    'Choose Client or Company / recruiter to prepare your message.':
      'Choisissez Client ou Entreprise / recruteur pour préparer votre message.',
    'Job opportunity': 'Opportunité d’emploi',
    'Freelance project': 'Projet indépendant',
    'Your message': 'Votre message',
    'Send on WhatsApp': 'Envoyer sur WhatsApp',
    'Send by email': 'Envoyer par e-mail',
    'Message on LinkedIn': 'Message sur LinkedIn',
    'Connect and send a note': 'Se connecter et envoyer une note',
    'Copy email address': 'Copier l’adresse e-mail',
    'Email address copied': 'Adresse e-mail copiée',
    'Live preview': 'Aperçu en direct',
  },
};

type TranslationState = { original: string; translated: string };
const originals = new WeakMap<Text, TranslationState>();
const attributeOriginals = new WeakMap<Element, Map<string, TranslationState>>();
const subscribers = new Set<() => void>();
let observer: MutationObserver | null = null;
let currentLanguage: PortfolioLanguage = 'en';

export function translatePortfolioText(original: string, language: PortfolioLanguage): string {
  const normalized = original.trim();
  if (!normalized || language === 'en') return original;
  const translated = translations[language][normalized];
  if (!translated) return original;
  const leading = original.match(/^\s*/)?.[0] ?? '';
  const trailing = original.match(/\s*$/)?.[0] ?? '';
  return `${leading}${translated}${trailing}`;
}

export function usePortfolioLanguage(): PortfolioLanguage {
  return useSyncExternalStore(
    notify => {
      subscribers.add(notify);
      return () => subscribers.delete(notify);
    },
    () => currentLanguage,
    () => 'en'
  );
}

function translateAttributes(element: Element, language: PortfolioLanguage) {
  for (const attribute of ['aria-label', 'title', 'placeholder', 'alt']) {
    const value = element.getAttribute(attribute);
    if (!value) continue;
    let originalsForElement = attributeOriginals.get(element);
    if (!originalsForElement) {
      originalsForElement = new Map();
      attributeOriginals.set(element, originalsForElement);
    }
    const previous = originalsForElement.get(attribute);
    const original = previous && value === previous.translated ? previous.original : value;
    const translated = translatePortfolioText(original, language);
    originalsForElement.set(attribute, { original, translated });
    if (value !== translated) element.setAttribute(attribute, translated);
  }
}

function translateTextNode(node: Text, language: PortfolioLanguage) {
  const value = node.textContent ?? '';
  const previous = originals.get(node);
  const original = previous && value === previous.translated ? previous.original : value;
  const translated = translatePortfolioText(original, language);
  originals.set(node, { original, translated });
  if (node.textContent !== translated) node.textContent = translated;
}

function translateRoot(root: Node, language: PortfolioLanguage) {
  if (root instanceof Element && root.closest('[data-no-translate]')) return;
  if (root instanceof Element) {
    translateAttributes(root, language);
  }

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
    acceptNode: node => {
      const element = node instanceof Element ? node : node.parentElement;
      return element?.closest('[data-no-translate]')
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT;
    },
  });
  let current: Node | null = walker.currentNode;
  while (current) {
    if (current instanceof Text) {
      translateTextNode(current, language);
    } else if (current instanceof Element) {
      translateAttributes(current, language);
    }
    current = walker.nextNode();
  }
}

export function applyPortfolioLanguage(language: PortfolioLanguage) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.title = translatePortfolioText(
    'Moussa Software | Software Engineer · QA & AI Automation',
    language
  );
  subscribers.forEach(notify => notify());

  translateRoot(document.body, language);

  if (observer) observer.disconnect();
  observer = new MutationObserver(mutations => {
    for (const mutation of mutations) {
      if (mutation.type === 'childList') {
        for (const node of Array.from(mutation.addedNodes)) translateRoot(node, language);
      } else if (mutation.type === 'characterData' && mutation.target instanceof Text) {
        translateTextNode(mutation.target, language);
      }
    }
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
}
