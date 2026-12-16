import type { Metadata } from "next";

import { ProjectEntry } from "@/components/cards/project-entry";
import { Container } from "@/components/common/container";
import { FadeIn } from "@/components/common/fade-in";
import { PageHeader } from "@/components/common/page-header";
import { caseStudyProjects, projects } from "@/data/projects";
import { profile } from "@/data/profile";

const description =
  "Projects by Vedansh Mishra: developer tools, backend systems, and full-stack products, with case studies.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: {
    canonical: `${profile.siteUrl}/projects`,
  },
  openGraph: {
    title: `Projects — ${profile.name}`,
    description,
    url: `${profile.siteUrl}/projects`,
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <main id="main-content">
      <Container className="pt-10 pb-20 sm:pt-14 sm:pb-28">
        <PageHeader
          title="Projects"
          description="Developer tools, backend systems, and full-stack products. The newest ones have a case study covering how they work and why they were built that way."
          meta={`${projects.length} entries · ${caseStudyProjects.length} case studies`}
        />

        <div className="mt-14 divide-y divide-border border-t border-rule sm:mt-20">
          {projects.map((project, index) => (
            <FadeIn key={project.slug} className="py-12 sm:py-16">
              <ProjectEntry
                project={project}
                number={String(index + 1).padStart(2, "0")}
                figure={index + 1}
                headingLevel="h2"
              />
            </FadeIn>
          ))}
        </div>
      </Container>
    </main>
  );
}
