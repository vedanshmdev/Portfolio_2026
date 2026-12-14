import Link from "next/link";

import { ProjectCard } from "@/components/cards/project-card";
import { Container } from "@/components/common/container";
import { FadeIn } from "@/components/common/fade-in";
import { SectionHeader } from "@/components/common/section-header";
import { Button } from "@/components/ui/button";
import { featuredProjects } from "@/data/projects";

export function FeaturedProjectsSection() {
  return (
    <section
      aria-labelledby="featured-projects-heading"
      className="border-t border-border/60 bg-muted/20"
    >
      <Container className="py-20 sm:py-24">
        <SectionHeader
          title="Featured Projects"
          description="Selected work spanning distributed systems, developer tools, and platform engineering."
          href="/projects"
          linkLabel="View all projects"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <FadeIn key={project.slug} delay={index * 0.08}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>

        <div className="mt-10 flex justify-center sm:hidden">
          <Button variant="outline" render={<Link href="/projects" />} nativeButton={false}>
            View all projects
          </Button>
        </div>
      </Container>
    </section>
  );
}
