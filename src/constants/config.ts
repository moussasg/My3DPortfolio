type TSection = {
  p:string;
  h2: string;
  content?: string;
  p2?: string;
};

type Tskils = {
  h2:string;
};

export type TCv = {
  id: string;
  /** Label on the role chip. */
  label: string;
  /** Shorter label for phones, so the four chips fit on one row. */
  short: string;
  /** Full role name, shown under "Request CV". */
  role: string;
  /** Where "View Projects" goes for this role (a project group in the Projects section). */
  projects: { href: string; label: string };
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  /** My proofs (press article, work letters, certificates) as one PDF on Google Drive, open to anyone with the link. */
  proofs: string;
  /** One CV per role. The CVs are not public (they show my full name): visitors ask for one on WhatsApp or by email, in the Contact section. The first role is selected by default. */
  cvs: TCv[];
  hero: {
    name: string;
    role: string;
    /** Big number shown on the first screen. */
    experience: { value: number; label: string };
    /** The press badge sits right under this claim, to prove it. */
    claim: string;
    result: string;
    pressSource: { publisher: string; url: string };
    location: string;
    availability: string;
    /** Phones: the same, in fewer words. */
    availabilityShort: string;
  };
  social: {
    github: string;
    linkedin: string;
    youtube: string;
    facebook: string;
    tiktok: string;
    instagram: string;
    /** WhatsApp number in international format, digits only (for wa.me links). */
    whatsapp: string;
  };
  contact: TSection;
  sections: {
    about: TSection;
    experience: TSection;
    skills: Required<Tskils>;
    education: TSection;
    works:TSection;
  };
};

export const config: TConfig = {
  html: {
    // Kept the same as the <title> in index.html (App.tsx sets it again after loading).
    title: "Moussa Software | Software Engineer · QA & AI Automation",
    fullName: "Moussa Software",
    email: "moussasouagqa@gmail.com",
  },
  proofs: "https://drive.google.com/file/d/1eNst07bEEWhML7bP7p0_VqyDNj2nngit/view",
  cvs: [
    { id: "software", label: "Software Engineer", short: "Software", role: "Software Engineer", projects: { href: "#projects", label: "View Projects" } },
    { id: "qa", label: "QA Automation", short: "QA", role: "QA Automation Engineer", projects: { href: "#projects-qa", label: "View QA Projects" } },
    { id: "ai", label: "AI Automation", short: "AI", role: "AI Automation Engineer", projects: { href: "#projects-ai", label: "View AI Projects" } },
    { id: "frontend", label: "Frontend", short: "Frontend", role: "Frontend Developer", projects: { href: "#projects-frontend", label: "View Front-End Projects" } },
    { id: "seo", label: "SEO", short: "SEO", role: "SEO Specialist", projects: { href: "#projects-seo", label: "View SEO Projects" } },
  ],
  // Kept in line with the CVs.
  hero: {
    name: "Moussa",
    role: "Software Engineer",
    experience: { value: 3, label: "Years in Software" },
    claim: "Almost 2 years at MENA's first digital-native storytelling hub: 6 billion views in its first year.",
    /** My own result, shown under the press badge. */
    result: "5,000+ defects verified across web, mobile & TV",
    // Press article behind the claim (6 billion views in year one).
    pressSource: {
      publisher: "Campaign Middle East",
      url: "https://campaignme.com/blinx-hits-6-billion-views-in-year-one-of-operations/",
    },
    location: "Algiers, Algeria",
    availability: "Open to worldwide remote & on-site roles (UAE, GCC)",
    availabilityShort: "Remote & on-site (UAE, GCC)",
  },
  social: {
    github: "https://github.com/moussasg",
    linkedin: "https://www.linkedin.com/in/moussasouag",
    youtube: "https://youtube.com/@moussasouag-q3i?si=-8t7-tVvaJ8M5UaT",
    // "Moussa Software من الجزائر لدبي" page.
    facebook: "https://www.facebook.com/people/Moussa-Software-%D9%85%D9%86-%D8%A7%D9%84%D8%AC%D8%B2%D8%A7%D8%A6%D8%B1-%D9%84%D8%AF%D8%A8%D9%8A/61597434161115/",
    // Without the share-tracking part (?_r=...&_t=...) of the copied link.
    tiktok: "https://www.tiktok.com/@moussa.software",
    instagram: "https://www.instagram.com/moussa.softwaredxb/",
    whatsapp: "213553283176",
  },
  contact: {
    p: "Get in touch",
    h2: "Contact.",
  },
  sections: { // configs.sections.content
    about: {
      p: "Introduction", //
      h2: "Overview.",
      content: "Software Engineer with 3 years in software across QA automation, frontend development and SEO, including almost 2 years at Blinx (6 billion views in its first year) building Playwright (TypeScript) frameworks with the Page Object Model and GitHub Actions CI, and reporting 5,000+ verified defects across web, mobile and TV. I build React and Next.js interfaces, backed by a 6-month full-stack JavaScript bootcamp, and created an AI-powered SEO script that pushed 20,000+ metadata entries live.",
    },
    experience: {
      p: "What I have done so far",
      h2: "Work Experience.",
      p2:"Click on the icons to navigate to the companies' websites."
    },
    skills: {
      h2: "Technical Skills",
    },
    education: {
      p: "Learning path",
      h2: "Education & Certifications.",
    },
    works: {
      p: "My work",
      h2: "Projects.",  
      content: `The following projects showcase my skills and experience through
    real-world examples of my work. Each project is briefly described and
    links to its live website. They reflect my ability to solve complex
    problems, work with different technologies, and manage projects
    effectively. Click on a picture to open the website.`,
    },
  },
};
