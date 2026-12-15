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
  /** Full role name, used in the download link's accessible name. */
  role: string;
  url: string;
  /** Where "View Projects" goes for this role (a project group in the Projects section). */
  projects: { href: string; label: string };
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  /** One CV per role (PDFs in the /public folder). The first one is selected by default. */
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
  };
  contact: {
    form: {
      name: {
        span: string;
        placeholder: string;
      };
      email: {
        span: string;
        placeholder: string;
      };
      message: {
        span: string;
        placeholder: string;
      };
    };
  } & TSection;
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
    title: "Moussa Souag | Software Engineer · QA & AI Automation",
    fullName: "Moussa Souag",
    email: "moussaswag5@gmail.com",
  },
  cvs: [
    { id: "software", label: "Software Engineer", short: "Software", role: "Software Engineer", url: "/Software_Engineer_CV.pdf", projects: { href: "#projects", label: "View Projects" } },
    { id: "qa", label: "QA Automation", short: "QA", role: "QA Automation Engineer", url: "/QA_Automation_CV.pdf", projects: { href: "#projects-qa", label: "View QA Projects" } },
    { id: "frontend", label: "Frontend", short: "Frontend", role: "Frontend Developer", url: "/Frontend_Developer_CV.pdf", projects: { href: "#projects-frontend", label: "View Front-End Projects" } },
    { id: "seo", label: "SEO", short: "SEO", role: "SEO Specialist", url: "/SEO_Specialist_CV.pdf", projects: { href: "#projects-seo", label: "View SEO Projects" } },
  ],
  // Kept in line with the CVs in /public.
  hero: {
    name: "Moussa Souag",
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
  },
  contact: {
    p: "Get in touch",
    h2: "Contact.",
    form: {
      name: {
        span: "Your Name",
        placeholder: "What's your name?",
      },
      email: { span: "Your Email", placeholder: "What's your email?" },
      message: {
        span: "Your Message",
        placeholder: "What do you want to say?",
      },
    },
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
