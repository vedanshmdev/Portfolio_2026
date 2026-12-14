import type { Metadata } from "next";

import { ProjectCard } from "@/components/cards/project-card";
import { Container } from "@/components/common/container";
import { FadeIn } from "@/components/common/fade-in";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Projects",
  description: "A collection of projects I've built, from AI-powered platforms to e-commerce applications.",
  alternates: {
    canonical: `${profile.siteUrl}/projects`,
  },
  openGraph: {
    title: `Projects — ${profile.name}`,
    description: "A collection of projects I've built, from AI-powered platforms to e-commerce applications.",
    url: `${profile.siteUrl}/projects`,
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <main id="main-content">
      <Container className="py-16 sm:py-20 lg:py-24">
        <FadeIn className="mx-auto max-w-prose space-y-4 text-center sm:text-left">
          <p className="text-sm font-medium text-accent">Work</p>
          <h1 className="text-4xl text-foreground sm:text-5xl">Projects</h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            A selection of projects I&apos;ve built, ranging from AI-powered
            platforms to full-stack applications. Each project represents a
            unique challenge and learning opportunity.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <FadeIn key={project.slug} delay={index * 0.06}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </main>
  );
}
