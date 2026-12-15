export type TCommonProps = {
  title?: string;
  name?: string;
  icon?: string;
};

export type TExperience = {
  companyName: string;
  iconBg: string;
  date: string;
  points: string[];
  link:string;
} & Required<Omit<TCommonProps, "name">>;



export type TProject = {
  description: string;
  tags: {
    name: string;
    color: string;
  }[];
  image: string;
  /** A full-page capture of the site: the card scrolls through it like a live preview. */
  preview?: string;
  /** A short screen recording of the site, played muted and looping on the card. */
  video?: string;
  url: string;
} & Required<Pick<TCommonProps, "name">>;

export type TTechnology = Required<Omit<TCommonProps, "title">>;

interface TNavLink {
  id: string;
  title: string;
  className?: string;
  subtitle?: {
    name: string;
    className: string;
    href: string;
  }[];
}

/** A role card in the Overview section. */
export type TService = {
  title: string;
  /** One line on what I do in this role. */
  description: string;
  /** Key tools, shown as chips. */
  stack: string[];
  /** Tailwind gradient classes for the card's glowing border. */
  accent: string;
  icon: "automation" | "testing" | "frontend" | "seo";
  /** The project group this role links to, for example "#projects-seo". */
  projects: string;
};

/** A count-up number in the Overview section. */
export type TStat = {
  value: number;
  suffix: string;
  label: string;
};

export type TMotion = {
  direction: "up" | "down" | "left" | "right" | "";
  type: "tween" | "spring" | "just" | "";
  delay: number;
  duration: number;
};

export type TSkillGroup = {
  title: string;
  skills: string;
};

export type TEducation = {
  title: string;
  place: string;
  detail?: string;
};

/** An animated preview drawn in code on a QA / SEO project card. */
export type TDemo =
  | { kind: "tests"; command: string; tests: string[] }
  | { kind: "apply" }
  | { kind: "seo" }
  /** A grid of browsers and phones that turn green one by one, then the accessibility and report checks. */
  | { kind: "matrix"; command: string; devices: { name: string; type: "desktop" | "phone" }[] }
  /** A WhatsApp chat: order confirmation with buttons, then an AI answer to a customer question. */
  | { kind: "whatsapp" };

export type TQAProject = {
  /** Badge on the picture, for example "QA AUTOMATION". */
  category: string;
  title: string;
  description: string;
  /** Leave out for a private project: the card then shows `privateNote` instead of linking anywhere. */
  url?: string;
  /** Why the project is not public (shown on hover / tap). */
  privateNote?: string;
  /** Picture shown when there is no `demo` (a project with a demo does not need one). */
  image?: string;
  imageAlt: string;
  /** Plays an animated preview in place of the picture. */
  demo?: TDemo;
  tags: string[];
};
