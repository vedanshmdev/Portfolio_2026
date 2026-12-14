import type { Article } from "@/types";

/**
 * Add a new article:
 * 1. Create `content/articles/{slug}.mdx` with the post body.
 * 2. Append metadata for that slug to `articleCatalog` below (same slug as the filename).
 */
export const articleCatalog: Article[] = [
  {
    slug: "spring-boot-observability",
    title: "Production Observability with Spring Boot 3",
    description:
      "A practical guide to structured logging, metrics, and distributed tracing in Spring Boot — from local development to production.",
    date: "2026-07-18",
    readingTime: "12 min read",
    tags: ["Spring Boot", "Observability", "AWS"],
    coverImage: {
      src: "/images/articles/observability-cover.svg",
      alt: "Abstract illustration of metrics, logs, and traces",
      caption:
        "The three pillars work best when they share the same request context.",
    },
  },
  {
    slug: "event-driven-architecture-patterns",
    title: "Event-Driven Architecture Patterns That Actually Scale",
    description:
      "Lessons from building event pipelines at scale: idempotency, ordering guarantees, schema evolution, and operational playbooks.",
    date: "2026-06-02",
    readingTime: "15 min read",
    tags: ["System Design", "Kafka", "Architecture"],
  },
  {
    slug: "react-server-components-guide",
    title: "React Server Components: A Backend Developer's Perspective",
    description:
      "Understanding RSC from someone who mostly lives on the server — when to use them, trade-offs, and integration with Next.js App Router.",
    date: "2026-05-14",
    readingTime: "10 min read",
    tags: ["React", "Next.js", "Frontend"],
  },
  {
    slug: "aws-lambda-cold-starts",
    title: "Taming AWS Lambda Cold Starts",
    description:
      "Benchmarks and strategies for reducing cold start latency in Java and Node.js Lambda functions without over-provisioning.",
    date: "2026-04-22",
    readingTime: "8 min read",
    tags: ["AWS", "Lambda", "Performance"],
  },
];
