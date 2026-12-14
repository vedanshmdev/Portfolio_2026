export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "email" | "x" | "website";
};

export type Project = {
  slug: string;
  name: string;
  description: string;
  technologies: string[];
  imageGradient: string;
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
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
  location: string;
  about: string[];
  resumeUrl: string;
  email: string;
  siteUrl: string;
};

export type Tweet = {
  id: string;
  text: string;
  createdAt: string;
  url: string;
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
};

export type Education = {
  id: string;
  institution: string;
  degree: string;
  startDate: string;
  endDate: string;
  highlights: string[];
};
