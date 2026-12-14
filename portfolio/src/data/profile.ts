import { siteUrl } from "@/lib/site-url";
import type { Profile } from "@/types";

export const profile: Profile = {
  name: "Vedansh Mishra",
  headline:
    "I build reliable backend systems and thoughtful developer experiences.",
  role: "Software Engineer · Backend & Platform",
  location: "Bangalore, India",
  about: [
    "I'm a software engineer focused on building production-grade systems with Spring Boot, Node.js, AWS, and modern web tooling. I care about clean architecture, observability, and shipping software that teams can maintain for years.",
    "Over the past few years, I've worked on API platforms, event-driven services, and internal developer tools — always with an eye toward performance, reliability, and clear documentation.",
    "When I'm not writing code, I'm reading about distributed systems and refining my writing. This portfolio is where I share what I'm building and learning.",
  ],
  resumeUrl: "/resume.pdf",
  email: "vedanshmdev@gmail.com",
  siteUrl,
};
