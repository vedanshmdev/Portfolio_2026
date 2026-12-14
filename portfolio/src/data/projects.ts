import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "ctx-bridge",
    name: "ctx-bridge",
    description:
      "Local-first CLI and stdio MCP server that transfers live coding context between Claude Code and OpenAI Codex CLI when you hit rate limits or interrupts. Compiles Git state and session logs into a ~350-token handoff, with SHA-256 stale-state detection, atomic lock-coordinated writes, and secret redaction.",
    technologies: ["TypeScript", "Node.js", "MCP SDK", "Commander.js", "Zod", "Git CLI"],
    imageGradient: "from-slate-700/90 to-zinc-950/95",
    githubUrl: "https://github.com/vedanshmdev/ctx-bridge",
    featured: true,
  },
  {
    slug: "ratelab",
    name: "RateLab",
    description:
      "Interactive API rate-limiting simulator and visualizer. Implements Token Bucket, Leaky Bucket, Fixed Window, Sliding Window Log, and Sliding Window Counter, using atomic Redis Lua scripts to avoid race conditions under high concurrency, with real-time views of allowed vs. throttled (429) traffic.",
    technologies: ["React.js", "Spring Boot", "Redis", "Docker"],
    imageGradient: "from-rose-600/80 to-orange-900/90",
    image: "/rateLab.png",
    githubUrl: "https://github.com/vedanshmdev/RateLab",
    liveUrl: "https://ratelab.vercel.app/",
    featured: true,
  },
  {
    slug: "githubfolio",
    name: "GitHubfolio",
    description:
      "AI-powered Next.js platform that turns GitHub profiles into interactive dashboards for developers and recruiters, used by 1,300+ people. Gemini 1.5 Pro rates repositories, PRs, and coding patterns (0–10) across code quality, security, and documentation, with repo/PR pinning, detailed reports, and Google Sign-In.",
    technologies: ["JavaScript", "Next.js", "NextAuth", "AWS EC2", "Gemini"],
    imageGradient: "from-blue-600/80 to-indigo-900/90",
    image: "/githubfolio_homepage.png",
    githubUrl: "https://github.com/vedanshmdev/githubfolio",
    liveUrl: "https://github-folio.vercel.app/",
    featured: true,
  },
  {
    slug: "furnistore",
    name: "Furnistore",
    description:
      "Furniture e-commerce front-end implementing advanced React patterns. Features include a streamlined cart, wish list, product detail page, user account management, and notification section to enhance user engagement.",
    technologies: ["JavaScript", "React.js", "GitHub", "AWS", "VS Code"],
    imageGradient: "from-emerald-600/80 to-teal-900/90",
    image: "/ecommerce_homepage-1.png",
    githubUrl: "https://github.com/vedanshmdev/ecommerce",
    liveUrl: "https://furnistore-ecommerce.vercel.app/",
  },
  {
    slug: "socialweave",
    name: "SocialWeave",
    description:
      "Robust social media application built with MERN stack. Features include JWT authentication, posts, comments, like/follow functionality, dark mode, and responsive design with real-time communication capabilities.",
    technologies: ["MongoDB", "Express", "React.js", "Node.js", "Cloudinary"],
    imageGradient: "from-violet-600/80 to-purple-900/90",
    image: "/SocialWeave.png",
    githubUrl: "https://github.com/vedanshmdev/thread-app",
    liveUrl: "https://thread-app-initiald-deploy-version.onrender.com/",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
