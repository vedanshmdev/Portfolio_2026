import { siteUrl } from "@/lib/site-url";
import type { Profile } from "@/types";

export const profile: Profile = {
  name: "Vedansh Mishra",
  headline:
    "I build backend systems and developer tools. Lately: a context handoff for coding agents, and a lab for rate-limiting algorithms.",
  role: "Software Engineer · Backend & Full-Stack",
  focus: "Backend & Full-Stack",
  location: "Bengaluru, India",
  about: [
    "I'm a software engineer at CrimsonLogic, where I own the migration of a legacy JSP monolith to React.js and Spring Boot: frontend modules, REST APIs, and the Keycloak-backed authentication that holds the hybrid system together.",
    "Much of that work is AI-assisted. I designed GitHub Copilot agents that trace legacy execution flows, translate backend methods, and split JSP pages into React components and REST endpoints, which cut module migration turnaround by 60%.",
    "Outside work I build developer tools and learn by shipping: ctx-handover, published on npm, hands off live coding context between Claude Code and Codex CLI, RateLab visualizes rate-limiting algorithms, and GitHubfolio turns GitHub profiles into dashboards. I studied Computer Science at RGIPT (class of 2025) after qualifying IIT JEE Advanced in 2021.",
  ],
  resumeUrl: "/resume.pdf",
  email: "vedanshmdev@gmail.com",
  siteUrl,
};
