import type { Experience } from "@/types";

export const experience: Experience[] = [
  {
    id: "1",
    company: "CrimsonLogic",
    role: "Software Developer",
    location: "Bengaluru, India",
    startDate: "July 2025",
    endDate: "Present",
    description: [
      "Built the React migration foundation with Redux state management and a global i18n framework for multi-language support.",
      "Developed hybrid migration using Nginx and iFrames to seamlessly switch between React modules and legacy JSP pages through feature flags.",
      "Integrated Keycloak for secure authentication and unified session management across the hybrid application.",
      "Developed Spring Boot microservices and integrated REST APIs to replace legacy backend functionality.",
      "Built AI agents to automate migration of legacy Servlet service-layer business logic into Spring Boot services, reducing repetitive development effort.",
      "Created AI agents to convert legacy JSP pages into React components, accelerating frontend migration while maintaining existing functionality.",
      "Developed AI-assisted test generation workflows for validation and manually reviewed generated test cases before integration to ensure correctness.",
    ],
    technologies: ["Java", "JavaScript", "React.js", "Spring Boot", "Nginx", "Redux", "MicroServices", "Keycloak", "Agentic AI"],
  },
];
