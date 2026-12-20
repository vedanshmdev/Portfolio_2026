export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "email" | "x" | "website";
};

export type CaseStudyStat = {
  value: string;
  label: string;
};

export type CaseStudyHighlight = {
  title: string;
  body: string;
};

export type CaseStudy = {
  overview: string[];
  highlights: CaseStudyHighlight[];
  stats?: CaseStudyStat[];
  diagramCaption?: string;
};

export type Project = {
  slug: string;
  name: string;
  /** What kind of thing it is, e.g. "CLI + MCP server". */
  kind: string;
  tagline: string;
  period?: string;
  technologies: string[];
  imageGradient: string;
  image?: string;
  imageAlt?: string;
  /** Short figure caption shown under the image. */
  imageCaption?: string;
  imageFit?: "cover" | "contain";
  /** CSS object-position for cover images, e.g. "left top". Defaults to "top". */
  imagePosition?: string;
  githubUrl?: string;
  liveUrl?: string;
  /** Package page on the npm registry. */
  npmUrl?: string;
  featured?: boolean;
  caseStudy?: CaseStudy;
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
  tags: string[];
  coverImage?: {
    src: string;
    alt: string;
    caption?: string;
  };
};

export type NowContent = {
  building: string[];
  learning: string[];
  reading: string[];
  lastUpdated: string;
};

export type Profile = {
  name: string;
  headline: string;
  role: string;
  focus: string;
  location: string;
  about: string[];
  resumeUrl: string;
  email: string;
  siteUrl: string;
};


export type Experience = {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
  technologies: string[];
  /** One headline result, shown in the spec table. */
  keyFigure?: string;
};

export type Education = {
  id: string;
  institution: string;
  degree: string;
  startDate: string;
  endDate: string;
  highlights: string[];
};

export type Stat = {
  value: string;
  label: string;
};
