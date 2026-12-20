import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "ctx-handover",
    name: "ctx-handover",
    kind: "CLI + stdio MCP server",
    tagline:
      "Switch between Claude Code and Codex CLI without losing the thread. A local-first CLI and MCP server that hands your live coding context to the next agent. Published on npm.",
    period: "December 2026",
    technologies: [
      "TypeScript",
      "Node.js",
      "MCP SDK",
      "Commander.js",
      "Zod",
      "Git CLI",
    ],
    imageGradient: "from-[#0e1116] to-[#0e1116]",
    image: "/ctx-handover-flow.png",
    imageAlt:
      "Flow diagram: git, session transcripts, Claude Code hooks and MCP checkpoints are compiled, merged and redacted into state.json and HANDOFF.md",
    imageFit: "contain",
    imageCaption: "How a handoff is compiled",
    githubUrl: "https://github.com/vedanshmdev/ctx-handover",
    npmUrl: "https://www.npmjs.com/package/ctx-handover",
    featured: true,
    caseStudy: {
      overview: [
        "Agent sessions end: a rate limit hits, you interrupt, or a long session gets compacted. The next session knows nothing, and you spend the first ten minutes re-explaining the goal, the half-finished edits, and the test that was failing.",
        "ctx-handover writes that context down for you, automatically, in a form an agent can trust. It is a zero-cloud CLI plus a stdio MCP server: no server, no database, no network. State lives in two files in .ctx/.",
        "It is published on npm as ctx-handover, so anyone can install it from the public registry.",
      ],
      stats: [
        { value: "~350", label: "tokens in a compiled handoff" },
        { value: "0", label: "cloud services, everything stays local" },
        { value: "2", label: "runtime dependencies" },
      ],
      diagramCaption:
        "Git state, session transcripts, Claude Code hooks and MCP checkpoints are merged and redacted into one compact handoff.",
      highlights: [
        {
          title: "Published on npm",
          body: "Released as the ctx-handover package on the public npm registry, with a CLI and an MCP server ready to install. The original name, ctx-bridge, was already taken on npm, so the project was renamed for release.",
        },
        {
          title: "Evidence over recollection",
          body: "Facts are compiled from Git internals (status, diff, HEAD SHA) and streamed .jsonl session transcripts, each tagged with its provenance. Guesses are labelled as guesses.",
        },
        {
          title: "A handoff small enough to load",
          body: "The compiled handoff is roughly 350 tokens. Bulky evidence stays on disk and is retrieved on demand through MCP diff tools, so loading context costs almost nothing.",
        },
        {
          title: "Hooks capture the moments that matter",
          body: "Claude Code lifecycle hooks (Stop, StopFailure, Interrupt, PreCompact) trigger a compile. SessionStart injects the handoff, and an MCP checkpoint tool lets either agent save state on demand.",
        },
        {
          title: "Safe by construction",
          body: "Lock-coordinated atomic file writes, SHA-256 workspace fingerprinting to detect stale state, and secret redaction using regex plus Shannon entropy.",
        },
        {
          title: "Built for messy reality",
          body: "Retroactive session recovery (rescue), idempotent JSON and TOML config setup, and a node:test suite covering non-git fallbacks, crash-truncated logs, and MCP contracts.",
        },
      ],
    },
  },
  {
    slug: "ratelab",
    name: "RateLab",
    kind: "Web app + Spring Boot API",
    tagline:
      "An interactive API rate-limiting simulator. Pick an algorithm, send real requests, and watch each one get allowed or throttled with a 429.",
    period: "September – October 2026",
    technologies: ["React.js", "Spring Boot", "Redis", "Docker"],
    imageGradient: "from-rose-600/80 to-orange-900/90",
    image: "/rateLab.png",
    imagePosition: "left top",
    imageCaption: "The playground running Sliding Window Log",
    imageAlt:
      "RateLab playground showing the Sliding Window Log algorithm with per-request results and a rolling request log",
    githubUrl: "https://github.com/vedanshmdev/RateLab",
    liveUrl: "https://ratelab.vercel.app/",
    featured: true,
    caseStudy: {
      overview: [
        "RateLab is a playground for API rate limiting. Choose an algorithm, set its limit and window, and send requests from the browser to see every outcome in real time.",
        "Each request travels from the browser to a Spring Boot service, which asks Redis for a decision through a Lua script. What you see on screen is the confirmed result of that real round trip, not a simulation in the browser.",
      ],
      stats: [
        { value: "5", label: "rate-limiting algorithms" },
        { value: "Lua", label: "atomic Redis scripts, no race conditions" },
        { value: "429", label: "throttled requests visualized live" },
      ],
      highlights: [
        {
          title: "Five algorithms, one playground",
          body: "Token Bucket, Leaky Bucket, Fixed Window, Sliding Window Log, and Sliding Window Counter. Switch between them and compare how each one treats the same traffic.",
        },
        {
          title: "Atomic decisions in Redis",
          body: "Every check runs as a Lua script, so reading and updating limiter state happens in one atomic step. That removes race conditions under high concurrency. The Sliding Window Log, for example, expires old timestamps and records allowed requests atomically in a sorted set.",
        },
        {
          title: "See what the limiter sees",
          body: "Per-request paths, a rolling request log, and allowed vs. throttled counters show every decision as it happens, including when old events expire from the window.",
        },
        {
          title: "Burst testing built in",
          body: "Burst-testing controls and guided runs push the limiter to its edge so you can see how each algorithm behaves exactly when the limit is hit.",
        },
        {
          title: "Containerized and deployed",
          body: "The backend services are containerized with Docker and deployed across Render and Vercel.",
        },
      ],
    },
  },
  {
    slug: "githubfolio",
    name: "GitHubfolio",
    kind: "Web app",
    tagline:
      "AI-powered dashboards that turn a GitHub profile into something developers and recruiters can actually read. Used by 1,300+ people.",
    period: "March – May 2025",
    technologies: ["JavaScript", "Next.js", "NextAuth", "AWS EC2", "Gemini"],
    imageGradient: "from-blue-600/80 to-indigo-900/90",
    image: "/githubfolio_homepage.png",
    imageAlt: "GitHubfolio home page with a GitHub profile search box",
    imageCaption: "Home page and profile search",
    githubUrl: "https://github.com/vedanshmdev/githubfolio",
    liveUrl: "https://github-folio.vercel.app/",
    featured: true,
    caseStudy: {
      overview: [
        "GitHubfolio transforms a GitHub profile into an interactive dashboard for developers and recruiters, and has been used by over 1,300 people.",
        "Gemini 1.5 Pro analyzes repositories, pull requests, and coding patterns, then rates them from 0 to 10 across code quality, security, and documentation.",
      ],
      stats: [
        { value: "1,300+", label: "users" },
        { value: "0–10", label: "AI ratings per category" },
        { value: "1M", label: "token limit worked within" },
      ],
      highlights: [
        {
          title: "AI analysis of real code",
          body: "Gemini 1.5 Pro reviews repositories, PRs, and coding patterns and produces ratings for code quality, security, and documentation.",
        },
        {
          title: "Pinning and detailed reports",
          body: "Users can pin repositories and pull requests to curate what a visitor sees first, and open detailed GitHub reports for each profile.",
        },
        {
          title: "Token-aware processing",
          body: "Profile data is processed within the model's 1M-token limit through deliberate token management, so large profiles still produce a complete analysis.",
        },
        {
          title: "Sign in with Google",
          body: "Authentication uses Google Sign-In through NextAuth.",
        },
      ],
    },
  },
  {
    slug: "furnistore",
    name: "Furnistore",
    kind: "Web front-end",
    tagline:
      "Furniture e-commerce front-end with advanced React patterns: a streamlined cart, wish list, product detail pages, account management, and notifications.",
    period: "May – July 2024",
    technologies: ["JavaScript", "React.js", "GitHub", "AWS", "VS Code"],
    imageGradient: "from-emerald-600/80 to-teal-900/90",
    image: "/ecommerce_homepage-1.png",
    imageAlt: "Furnistore home page showing a featured chair",
    imageCaption: "Storefront home page",
    githubUrl: "https://github.com/vedanshmdev/ecommerce",
    liveUrl: "https://furnistore-ecommerce.vercel.app/",
  },
  {
    slug: "socialweave",
    name: "SocialWeave",
    kind: "Full-stack web app",
    tagline:
      "A MERN-stack social app with JWT authentication, posts, comments, likes and follows, dark mode, and real-time communication.",
    period: "March – May 2024",
    technologies: ["MongoDB", "Express", "React.js", "Node.js", "Cloudinary"],
    imageGradient: "from-violet-600/80 to-purple-900/90",
    image: "/SocialWeave.png",
    imageAlt: "SocialWeave feed with posts in dark mode",
    imageCaption: "Feed in dark mode",
    githubUrl: "https://github.com/vedanshmdev/thread-app",
    liveUrl: "https://thread-app-initiald-deploy-version.onrender.com/",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export const caseStudyProjects = projects.filter(
  (project) => project.caseStudy
);
