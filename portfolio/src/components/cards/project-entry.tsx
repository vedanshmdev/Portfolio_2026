import Link from "next/link";

import { ProjectVisual } from "@/components/cards/project-visual";
import { FigureCaption } from "@/components/common/figure-caption";
import { ProjectLinks } from "@/components/common/project-links";
import { ScrambleLabel } from "@/components/common/scramble-text";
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
    {
      label: "Stack",
      value: (
        <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-accent/25 bg-accent/10 px-2 py-0.5 font-mono text-xs text-accent"
            >
              {tech}
            </li>
          ))}
        </ul>
      ),
    },
    ...(keyFigure
      ? [
          {
            label: "Key figure",
            value: (
              <>
                <span className="text-accent">{keyFigure.value}</span>{" "}
                {keyFigure.label}
              </>
            ),
            mono: true,
          },
        ]
      : []),
    ...(project.period
      ? [{ label: "Built", value: project.period, mono: true }]
      : []),
  ];
}

/** One project as a glowing card: specs on the left, figure on the right. */
export function ProjectEntry({
  project,
  number,
  figure,
  headingLevel: Heading = "h3",
}: ProjectEntryProps) {
  const caseStudyHref = project.caseStudy ? `/projects/${project.slug}` : null;

  return (
    <article
      data-spotlight
      className="group/card grid gap-8 rounded-2xl border border-border bg-card/60 p-5 transition-[border-color,box-shadow] duration-200 hover:border-accent/40 hover:glow-accent sm:p-8 lg:grid-cols-12 lg:gap-10">
      <div className="flex flex-col lg:col-span-5">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-sm text-accent tabular-nums">
            {number}
          </span>
          <Heading className="text-title text-3xl sm:text-4xl">
            {caseStudyHref ? (
              <Link
                href={caseStudyHref}
                className="transition-colors duration-150 hover:text-accent"
              >
                <ScrambleLabel text={project.name} scope="article" />
              </Link>
            ) : (
              <ScrambleLabel text={project.name} scope="article" />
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
              className="aspect-[16/10] rounded-lg border border-border transition-colors duration-200 group-hover/card:border-accent/40"
              sizes="(max-width: 1024px) 100vw, 680px"
            />
          </Link>
        ) : (
          <ProjectVisual
            project={project}
            className="aspect-[16/10] rounded-lg border border-border"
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
