import Link from "next/link";

import { ProjectVisual } from "@/components/cards/project-visual";
import { FigureCaption } from "@/components/common/figure-caption";
import { ProjectLinks } from "@/components/common/project-links";
import { SpecList, type SpecItem } from "@/components/common/spec-list";
import type { Project } from "@/types";

type ProjectEntryProps = {
  project: Project;
  /** Entry number shown before the name, e.g. "1.1". */
  number: string;
  figure: number;
  headingLevel?: "h2" | "h3";
};

function specsFor(project: Project): SpecItem[] {
  const keyFigure = project.caseStudy?.stats?.[0];

  return [
    { label: "Type", value: project.kind },
    { label: "Stack", value: project.technologies.join(", "), mono: true },
    ...(keyFigure
      ? [
          {
            label: "Key figure",
            value: `${keyFigure.value} ${keyFigure.label}`,
            mono: true,
          },
        ]
      : []),
    ...(project.period
      ? [{ label: "Built", value: project.period, mono: true }]
      : []),
  ];
}

/** One project as a datasheet entry: specs on the left, figure on the right. */
export function ProjectEntry({
  project,
  number,
  figure,
  headingLevel: Heading = "h3",
}: ProjectEntryProps) {
  const caseStudyHref = project.caseStudy ? `/projects/${project.slug}` : null;

  return (
    <article className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="flex flex-col lg:col-span-5">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-sm text-muted-foreground tabular-nums">
            {number}
          </span>
          <Heading className="text-title text-3xl sm:text-4xl">
            {caseStudyHref ? (
              <Link
                href={caseStudyHref}
                className="decoration-accent decoration-2 underline-offset-[0.2em] hover:underline"
              >
                {project.name}
              </Link>
            ) : (
              project.name
            )}
          </Heading>
        </div>

        <p className="mt-4 text-muted-foreground">{project.tagline}</p>

        <SpecList items={specsFor(project)} className="mt-6" labelWidth="sm" />

        <ProjectLinks project={project} className="mt-6" />
      </div>

      <figure className="lg:col-span-7">
        {caseStudyHref ? (
          <Link
            href={caseStudyHref}
            tabIndex={-1}
            aria-hidden="true"
            className="group block"
          >
            <ProjectVisual
              project={project}
              className="aspect-[16/10] rounded-sm border border-border transition-colors duration-200 group-hover:border-border-strong"
              sizes="(max-width: 1024px) 100vw, 680px"
            />
          </Link>
        ) : (
          <ProjectVisual
            project={project}
            className="aspect-[16/10] rounded-sm border border-border"
            sizes="(max-width: 1024px) 100vw, 680px"
          />
        )}
        <FigureCaption number={figure}>
          {project.name}: {project.imageCaption ?? project.kind}
        </FigureCaption>
      </figure>
    </article>
  );
}
