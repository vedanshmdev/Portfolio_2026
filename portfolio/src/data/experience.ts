import type { Experience } from "@/types";

export const experience: Experience[] = [
  {
    id: "1",
    company: "CrimsonLogic",
    role: "Software Engineer",
    location: "Bengaluru, India",
    startDate: "June 2025",
    endDate: "Present",
    keyFigure: "60% faster module migration turnaround",
    description: [
      "Own end-to-end delivery of migrated modules, from the React.js frontend and Spring Boot REST APIs to full-stack integration.",
      "Designed specialized GitHub Copilot agents that automate migrating a legacy monolith into React.js and Spring Boot microservices, cutting module migration turnaround by 60%.",
      "Built an execution-flow analyzer agent that traces legacy entry action paths as a single source of truth for migration planning, alongside a method-level backend translator and a JSP-to-React splitter that decouples business logic into REST endpoints.",
      "Architected the React migration foundation with Redux and a global i18n framework, using Nginx and iFrames with feature flags to switch seamlessly between React components and legacy JSP modules.",
      "Integrated Keycloak for unified session management and secure authentication across the hybrid architecture.",
    ],
    technologies: [
      "Java",
      "JavaScript",
      "React.js",
      "Redux",
      "Spring Boot",
      "Nginx",
      "Keycloak",
      "i18n",
      "GitHub Copilot",
    ],
  },
];
