import type {
  TNavLink,
  TService,
  TStat,
  TTechnology,
  TSkillGroup,
  TExperience,
  TProject,
  TQAProject,
  TEducation,
} from "../types";
import portfolioTestReport from "../assets/portfolio-test-report.png";
import qaAutomated from "../assets/qa-automated.jpeg";
import aiJobAutomation from "../assets/projects/ai-job-automation.svg";
import seoMetadata from "../assets/projects/seo-metadata.svg";
import universalCoutureVideo from "../assets/projects/scroll/ucfashion.mp4";
import magazineVideo from "../assets/projects/scroll/magazine.mp4";

import {
  javascript,
  typescript,
  html,
  css,
  nodejs,
  Avidhilda,
  Halliburton,
  twentyoneia,
  oiltrading,
  gogowalpaper,
  playwright,
  git,
  githubactions,
  postman,
  damac,
  Blinx,
  Blinxhome,
  swagger,
  blinxScroll,
  twentyoneiaScroll,
  oiltradingScroll,
  damacScroll,
  gogovillageScroll,
  ucfashionPoster,
  magazinePoster,
  katalon,
  docker,
  jira,
  mysql,
  reactjs,
  Nextjs,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "skills",
    title: "Skills",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

// Everything below mirrors the CVs in /public (Software_Engineer_CV.pdf and the role CVs).
// Update both together so recruiters see the same story in both places.

const services: TService[] = [
  {
    title: "QA Automation",
    description: "Playwright (TypeScript) frameworks with the Page Object Model, API checks and GitHub Actions CI.",
    stack: ["Playwright", "TypeScript", "POM", "CI/CD"],
    accent: "from-[#915eff] via-[#6d28d9] to-[#22d3ee]",
    icon: "automation", projects: "#projects-qa",
  },
  {
    title: "Manual & Exploratory Testing",
    description: "Functional, regression and smoke testing across web, mobile and TV: 5,000+ verified defects.",
    stack: ["Test design", "Jira", "Web · Mobile · TV"],
    accent: "from-[#f59e0b] via-[#ec4899] to-[#915eff]",
    icon: "testing", projects: "#projects-qa",
  },
  {
    title: "Front-End Development",
    description: "Responsive, accessible React and Next.js interfaces, from UI/UX wireframes to production.",
    stack: ["React", "Next.js", "Tailwind", "Three.js"],
    accent: "from-[#22d3ee] via-[#3b82f6] to-[#915eff]",
    icon: "frontend", projects: "#projects-frontend",
  },
  {
    title: "SEO",
    description: "Technical & on-page SEO for a 50,000+ page media site, plus an AI script that pushed 20,000+ metadata entries live.",
    stack: ["Technical SEO", "Schema.org", "Search Console", "AI scripts"],
    accent: "from-[#34d399] via-[#14b8a6] to-[#915eff]",
    icon: "seo", projects: "#projects-seo",
  },
];

/** The count-up numbers in the Overview section. */
const stats: TStat[] = [
  { value: 3, suffix: "", label: "Years in software" },
  { value: 5000, suffix: "+", label: "Verified defects" },
  { value: 200, suffix: "+", label: "Playwright tests" },
  { value: 20000, suffix: "+", label: "SEO metadata entries pushed live" },
];

const technologies: TTechnology[] = [
  { name: "Playwright", icon: playwright },
  { name: "TypeScript", icon: typescript },
  { name: "JavaScript", icon: javascript },
  { name: "Node.js", icon: nodejs },
  { name: "REST API", icon: swagger },
  { name: "Postman", icon: postman },
  { name: "Git", icon: git },
  { name: "GitHub Actions", icon: githubactions },
  { name: "Docker", icon: docker },
  { name: "Jira", icon: jira },
  { name: "SQL", icon: mysql },
  { name: "React", icon: reactjs },
  { name: "Next.js", icon: Nextjs },
  { name: "HTML 5", icon: html },
  { name: "CSS 3", icon: css },
  { name: "Katalon", icon: katalon },
];

/** The skill groups from the CV, shown as text under the logos (also helps keyword searches). */
const skillGroups: TSkillGroup[] = [
  {
    title: "Test Automation",
    skills: "Playwright (TypeScript/JS), Page Object Model, API testing with Playwright, cross-browser testing (Chromium, Firefox, WebKit, Edge), responsive & mobile emulation, role-based locators, flaky-test handling, Trace Viewer, HTML & Allure reports, Katalon Studio (basic)",
  },
  {
    title: "CI/CD & DevOps",
    skills: "GitHub Actions, automated pipeline triggers, regressions on pull requests, Docker (basic), Git, GitHub, Bitbucket, VS Code, Chrome DevTools",
  },
  {
    title: "Manual Testing & QA",
    skills: "Functional, regression, smoke & exploratory testing, cross-platform testing (web, mobile, TV), test case design & execution, defect lifecycle management, Jira, Confluence",
  },
  {
    title: "API, Data & Web Stack",
    skills: "Postman, REST APIs, SQL (basic), TypeScript, JavaScript (ES6+), Node.js, React, Next.js, HTML5, CSS3",
  },
];

const experiences: TExperience[] = [
  {
    title: "QA Engineer (Manual + Automation)",
    companyName: "Blinx — Dubai, UAE (#1 digital storytelling media company)",
    icon: Blinx,
    iconBg: "#383E56",
    date: "Apr 2025 - Nov 2026",
    points: [
      "Reported, tracked and verified fixes for 5,000+ defects across web, mobile and TV applications of a media platform that crossed 6 billion views in its first year.",
      "Designed and executed test cases for every release, covering functional, regression, smoke and exploratory testing.",
      "Validated end-to-end user flows across web, mobile and TV platforms to safeguard continuous release stability.",
      "Automated navigation, responsive UI and HTTP 200 checks using Playwright (TypeScript) with the Page Object Model, reducing repetitive manual regression work by 40%.",
      "Joined a technical meeting with TikTok in Dubai about support for the Blinx website: CDN, storage, video transcoding and recommendation engine.",
    ],
    link: "https://blinx.com",
  },
  {
    title: "SEO Specialist",
    companyName: "Blinx — Dubai, UAE",
    icon: Blinx,
    iconBg: "#383E56",
    date: "May 2024 - Apr 2025",
    points: [
      "Built an AI-powered script that generated missing meta descriptions and keywords from article titles and bodies, pushing 20,000+ metadata entries live to improve search visibility.",
      "Applied technical and on-page SEO to optimize website performance and search indexability.",
    ],
    link: "https://blinx.com",
  },
  {
    title: "Frontend Developer",
    companyName: "Avidhilda — Dubai, UAE",
    icon: Avidhilda,
    iconBg: "#383E56",
    date: "Oct 2023 - Mar 2024",
    points: [
      "Built responsive, accessible web interfaces using JavaScript, TypeScript, React.js, Next.js, HTML and CSS with Git version control.",
      "Collaborated with product designers to translate UI/UX wireframes into production web applications.",
    ],
    link: "https://ucfashion.vercel.app",
  },
  {
    title: "Data Quality Assurance",
    companyName: "the world's second-largest oilfield services company (Oil & Gas) — Algeria",
    icon: Halliburton,
    iconBg: "#E6DEDD",
    date: "Feb 2023 - Aug 2023",
    points: [
      "Performed operational data validation, accuracy checks and quality control on-site for the world's second-largest oilfield services company in the world.",
    ],
    link: "https://www.halliburton.com/",
  },
];

const education: TEducation[] = [
  {
    title: "Master's Degree in Geology of Sedimentary Basins",
    place: "USTHB, Algeria",
    detail: "Graduated 2022 · Grade 16/20 (UAE attested)",
  },
  {
    title: "Full-Stack JavaScript Development Bootcamp",
    place: "GOMYCODE, Algeria",
    detail: "6 months",
  },
];

const certifications: TEducation[] = [
  { title: "Build Your First End-to-End Test with Playwright", place: "Microsoft" },
  { title: "Full-Stack Development with React & Next.js 14", place: "Udemy", detail: "40.5 hours" },
  { title: "JavaScript and Data Structures", place: "freeCodeCamp", detail: "300 hours" },
  { title: "One Million Prompters (Prompt Engineering for AI) — Dubai Future Foundation", place: "omp.dub.ai" },
];

const languages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "French", level: "Fluent" },
];


const qaProjects: TQAProject[] = [
  {
    category: "QA AUTOMATION",
    title: "Blinx.com – Automated QA with Playwright",
    description:
      "Designed and developed an automated QA framework with Playwright and TypeScript for Blinx.com, a Next.js media platform. Covered desktop and mobile cross-browser testing, API reliability, responsive interactions, CI integration, and maintainable Page Object Model infrastructure. Custom fixtures and HTTP 200 API payload checks validated navigation and responsive UI, reducing manual regression work by 40%.",
    // No public link: the test framework belongs to Blinx. The card shows a "Private project" note instead.
    privateNote: "Built inside Blinx's private codebase, so the test framework and its reports are not public.",
    image: qaAutomated,
    demo: {
      kind: "tests",
      command: "npx playwright test · blinx.com",
      tests: [
        "home page renders the hero story",
        "top navigation opens every section",
        "video player starts and shows controls",
        "GET /api/articles returns 200 + payload",
        "mobile menu opens on Pixel 7",
        "search returns matching stories",
        "article page has title and meta",
        "responsive layout on iPhone 14",
        "footer links all return 200",
        "language switch keeps the page",
      ],
    },
    imageAlt: "Illustration of Playwright QA automation with cross-browser test results",
    tags: ["Playwright", "TypeScript", "Next.js", "API Testing", "CI", "Page Object Model"],
  },
  {
    category: "QA AUTOMATION",
    title: "Portfolio Test Suite",
    description:
      "Developed Playwright end-to-end tests for critical user journeys: navigation, contact form validation, and responsive layout. • Ran the suite across 4 desktop browsers and 6 emulated phones. • Added an axe-core WCAG 2.1 AA accessibility scan. • Generated screenshots and reports for failure diagnostics.",
    url: "https://github.com/moussasg/My3DPortfolio",
    image: portfolioTestReport,
    // A device grid instead of a terminal, so it does not look like the Blinx card above.
    // The 10 projects are the ones in playwright.config.ts.
    demo: {
      kind: "matrix",
      command: "npx playwright test · 4 browsers + 6 phones",
      devices: [
        { name: "Chrome", type: "desktop" },
        { name: "Edge", type: "desktop" },
        { name: "Firefox", type: "desktop" },
        { name: "Safari", type: "desktop" },
        { name: "iPhone SE", type: "phone" },
        { name: "iPhone 14", type: "phone" },
        { name: "iPhone 15 Pro Max", type: "phone" },
        { name: "Galaxy S24", type: "phone" },
        { name: "Pixel 7", type: "phone" },
        { name: "Pixel 9 Pro XL", type: "phone" },
      ],
    },
    imageAlt: "Playwright test report of this website",
    tags: [
      "Playwright",
      "TypeScript",
      "Cross-Browser Testing",
      "Mobile Testing",
      "axe-core WCAG 2.1 AA",
      "GitHub Actions",
      "HTML Test Reports",
      "Failure Screenshots",
    ],
  },
];

/** AI automation projects: their own group, so the QA group stays pure QA. */
const aiProjects: TQAProject[] = [
  {
    category: "AI + WHATSAPP",
    title: "AI WhatsApp Order Bot for Cash-on-Delivery Sellers",
    description:
      "Built a Node.js (Express) server for Algerian online sellers: when a customer orders, it sends an Arabic WhatsApp message with Confirm / Cancel buttons through the WhatsApp Cloud API and tracks each order's status (pending, confirmed, cancelled). Customer questions about delivery and prices are answered by Claude AI from the shop's own information, with a keyword-based free mode when no AI key is set. Includes a customer order page, Meta webhook handling and anti-spam limits.",
    // Public repository (the API keys stay out of it: only .env.example with placeholders is published).
    url: "https://github.com/moussasg/ia-order-whatsapp",
    demo: { kind: "whatsapp" },
    imageAlt: "Animated WhatsApp chat: the bot asks a customer to confirm an order with two buttons, the customer confirms, then Claude AI answers a delivery question",
    tags: ["Node.js", "Express", "WhatsApp Cloud API", "Claude AI", "Webhooks", "Order Automation"],
  },
  {
    category: "AI + AUTOMATION",
    title: "AI-Assisted Job Application Automation | Playwright & TypeScript",
    description:
      "Designed a browser-automation workflow with Playwright (TypeScript), Playwright MCP and an AI assistant that searches job listings by title, location and experience filters, opens each posting and completes the application form from structured CV data. A human-in-the-loop step pauses on questions the profile does not cover instead of guessing, and every application is reported in a run log (submitted, skipped, needs review).",
    url: "https://github.com/moussasg/automated-jobs",
    image: aiJobAutomation,
    demo: { kind: "apply" },
    imageAlt: "Illustration: an AI core drives a browser that fills in a job application form, next to a run log of submitted, skipped and needs-review applications",
    tags: ["Playwright", "TypeScript", "Playwright MCP", "AI Assistant", "Human-in-the-loop", "Run Logs"],
  },
];

const seoProjects: TQAProject[] = [
  {
    category: "SEO AUTOMATION",
    title: "AI-Powered SEO Metadata Script: 20,000+ Entries Pushed Live",
    description:
      "Built an AI-powered script for Blinx.com, a Next.js media platform of 50,000+ pages, that read article titles and bodies, generated the missing meta descriptions and keywords, and pushed 20,000+ metadata entries live, closing a large-scale metadata gap and improving search visibility. Backed by recurring technical SEO audits, internal linking and Schema.org JSON-LD structured data.",
    // Private: no public link. The card explains this on hover (desktop) or tap (phones).
    privateNote:
      "Built for Blinx's internal content systems, so the script and its data are not public.",
    image: seoMetadata,
    demo: { kind: "seo" },
    imageAlt: "Illustration: a search result with an AI-generated meta description, the number 20,000+ and a rising search-visibility chart",
    tags: ["AI Scripting", "Node.js", "Technical SEO", "Meta Descriptions", "Keywords", "Schema.org"],
  },
];

const projects: TProject[] = [
  // those are my front end projects that I have done for my clients and for my personal projects
  {
    name: "First Digital Storytelling Hub in MENA",
    description:
      "Headquartered in Dubai Media City, blinx will target Gen Z and Millennials in the Middle East and beyond, on multiple platforms, soon.",
    tags: [
      {
        name: "Next.Js",
        color: "blue-text-gradient",
      },
      {
        name: "Node.Js",
        color: "green-text-gradient",
      },
      {
        name: "Flutter",
        color: "pink-text-gradient",
      },
      {
        name: "Java",
        color: "white",
      },
      {
        name: "PostgreSQL",
        color: "black",
      },
      {
        name: "Chakra UI",
        color: "purple",
      },
    ],
    image: Blinxhome,
    preview: blinxScroll,
    url: "https://blinx.com",
  },
  {
    name: "Artificial intelligence",
    description:
      "Designed by me, 21AI Research stands as a beacon of innovation in the field of Artificial Intelligence and Machine Learning, nestled in the vibrant business landscape of Dubai, UAE.",
    tags: [
      {
        name: "Next.Js",
        color: "blue-text-gradient",
      },
      {
        name: "PHP",
        color: "green-text-gradient",
      },
      {
        name: "FireBase",
        color: "pink-text-gradient",
      },
    ],
    image: twentyoneia,
    preview: twentyoneiaScroll,
    url: "https://twentyoneia.vercel.app",
  },
  {
    name: "Universal Couture",
    description:
      "Universal Couture is a premier exhibition organizing company based in the vibrant city of Dubai, at the crossroads of innovation and commerce. With an unwavering commitment to excellence and a track record of successful events",
    tags: [
      {
        name: "React.Js",
        color: "blue-text-gradient",
      },
      {
        name: "TypeScript",
        color: "green-text-gradient",
      },
      {
        name: "MySQL",
        color: "pink-text-gradient",
      },
    ],
    image: ucfashionPoster,
    video: universalCoutureVideo,
    url: "https://ucfashion.vercel.app",
  },
  {
    name: "Oil Trading",
    description:
      "Empowering startups and emerging businesses, Al-Tafkeer al-Hadeth oil trading company fosters growth and enhances sales through contemporary knowledge and business strategies.",
    tags: [
      {
        name: "Next.Js",
        color: "blue-text-gradient",
      },
      {
        name: "Tailwind.css",
        color: "pink-text-gradient",
      },
    ],
    image: oiltrading,
    preview: oiltradingScroll,
    url: "https://oiltrading.vercel.app",
  },
  {
    name: "DAMAC UAE",
    description:
      "Designed and developed from scratch by me, from concept to final implementation. DAMAC Properties is a leading luxury real estate developer in the Middle East, with a track record of delivering some of the most iconic and innovative properties in the region. Founded in 2002, the company has quickly become a household name in the industry",
    tags: [
      {
        name: "React.js",
        color: "blue-text-gradient",
      },
      {
        name: "Bootstrap",
        color: "green-text-gradient",
      },//
    ], //
    image: damac,
    preview: damacScroll,
    url: "https://real-estate-dm51ghx5p-moussasg.vercel.app/",
  },
  {
    name: "GogoVillage",
    description:
      "Gogo Village is a family-owned and operated business based in the UAE, creating fun, creative, nature-inspired play spaces with cleanliness, safety and affordability for crawlers to preteens alike.",
    tags: [
      {
        name: "Wix",
        color: "blue-text-gradient",
      },
    ],
    image: gogowalpaper,
    preview: gogovillageScroll,
    url: "https://gogovillage.ae",
  },
  {
    name: "Magazine",
    description:
      "Designed by me, developed from scratch by me, from concept to final implementation. An engaging platform for readers to explore diverse content, stay informed on current events, trends, and topics of interest, while fostering a sense of community and offering a visually appealing and user-friendly experience.",
    tags: [
      {
        name: "Turn.js",
        color: "blue-text-gradient",
      },//
      {
        name: "PHP",
        color: "green-text-gradient",
      },
    ],
    image: magazinePoster,
    video: magazineVideo,
    url: "https://mymagazine.vercel.app/", ////
  }
];

export {
  services,
  technologies,
  skillGroups,
  experiences,
  qaProjects,
  aiProjects,
  seoProjects,
  stats,
  projects,
  education,
  certifications,
  languages,
};
