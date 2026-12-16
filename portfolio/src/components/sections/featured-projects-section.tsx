import { ProjectEntry } from "@/components/cards/project-entry";
import { DocSection } from "@/components/common/doc-section";
import { featuredProjects, projects } from "@/data/projects";

export function FeaturedProjectsSection() {
  return (
    <DocSection
      id="featured-projects-heading"
      number="01"
      title="Selected work"
      intro="Developer tools and backend systems I designed and built end to end. Each has a case study on how it works."
      href="/projects"
      linkLabel={`All projects (${projects.length})`}
    >
      <div className="divide-y divide-border">
        {featuredProjects.map((project, index) => (
          <div key={project.slug} className="py-12 first:pt-0 last:pb-0 sm:py-16">
            <ProjectEntry
              project={project}
              number={`1.${index + 1}`}
              figure={index + 2}
            />
          </div>
        ))}
      </div>
    </DocSection>
  );
}
