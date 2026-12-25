import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProjectVisual } from "@/components/cards/project-visual";
import { Container } from "@/components/common/container";
import { FadeIn } from "@/components/common/fade-in";
import { FigureCaption } from "@/components/common/figure-caption";
import { ScrambleLabel } from "@/components/common/scramble-text";
import { SectionHeader } from "@/components/common/section-header";
import { SpecList, type SpecItem } from "@/components/common/spec-list";
import { profile } from "@/data/profile";
import { caseStudyProjects, getProjectBySlug } from "@/data/projects";
import type { Project } from "@/types";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudyProjects.map((project) => ({ slug: project.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project?.caseStudy) {
    return {};
  }

  const url = `${profile.siteUrl}/projects/${project.slug}`;

  return {
    title: `${project.name} — Case study`,
    description: project.tagline,
    alternates: { canonical: url },
    openGraph: {
      title: `${project.name} — ${profile.name}`,
      description: project.tagline,
      url,
      type: "article",
      images: project.image
        ? [{ url: `${profile.siteUrl}${project.image}` }]
        : undefined,
    },
  };
}

function ExternalLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-1"
    >
      <span className="link-underline">
        <ScrambleLabel text={label} />
      </span>
      <ArrowUpRightIcon
        className="size-3.5 text-muted-foreground transition-colors group-hover:text-foreground"
        aria-hidden="true"
      />
    </Link>
  );
}

function specsFor(project: Project): SpecItem[] {
  return [
    { label: "Type", value: project.kind },
    ...(project.period
      ? [{ label: "Built", value: project.period, mono: true }]
      : []),
    { label: "Stack", value: project.technologies.join(", "), mono: true },
    ...(project.githubUrl
      ? [
          {
            label: "Source",
            mono: true,
            value: (
              <ExternalLink
                href={project.githubUrl}
                label={project.githubUrl.replace("https://github.com/", "")}
              />
            ),
          },
        ]
      : []),
    ...(project.npmUrl
      ? [
          {
            label: "npm",
            mono: true,
            value: (
              <ExternalLink
                href={project.npmUrl}
                label={project.npmUrl.replace("https://www.npmjs.com/package/", "")}
              />
            ),
          },
        ]
      : []),
    ...(project.liveUrl
      ? [
          {
            label: "Live",
            mono: true,
            value: (
              <ExternalLink
                href={project.liveUrl}
                label={new URL(project.liveUrl).host}
              />
            ),
          },
        ]
      : []),
  ];
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project?.caseStudy) {
    notFound();
  }

  const { caseStudy } = project;
  const currentIndex = caseStudyProjects.findIndex((p) => p.slug === slug);
  const nextProject =
    caseStudyProjects[(currentIndex + 1) % caseStudyProjects.length];
  const caseNumber = String(currentIndex + 1).padStart(2, "0");

  return (
    <main id="main-content">
      <Container className="pt-10 pb-20 sm:pt-14 sm:pb-28">
        <FadeIn>
          <div className="flex items-center justify-between border-b border-border pb-3 font-mono text-xs text-muted-foreground">
            <Link
              href="/projects"
              className="transition-colors hover:text-foreground"
            >
              <ScrambleLabel text="← Projects" />
            </Link>
            <span>Case study {caseNumber}</span>
          </div>

          <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="text-title text-5xl sm:text-7xl">{project.name}</h1>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl sm:leading-relaxed">
                {project.tagline}
              </p>
            </div>
            <SpecList
              items={specsFor(project)}
              className="lg:col-span-5 lg:mt-2"
              labelWidth="sm"
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.05} className="mt-14 sm:mt-16">
          <figure>
            <ProjectVisual
              project={project}
              className="aspect-[16/9] rounded-sm border border-border"
              sizes="(max-width: 1152px) 100vw, 1152px"
              priority
            />
            <FigureCaption number={1}>
              {caseStudy.diagramCaption ??
                `${project.name}: ${project.imageCaption ?? project.kind}`}
            </FigureCaption>
          </figure>
        </FadeIn>

        {caseStudy.stats ? (
          <section aria-labelledby="figures-heading" className="mt-20 sm:mt-28">
            <SectionHeader id="figures-heading" number="1" title="Key figures" />
            <dl className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-3">
              {caseStudy.stats.map((stat) => (
                <div key={stat.label} className="bg-background p-6">
                  <dt className="font-mono text-3xl font-medium tracking-tight tabular-nums">
                    {stat.value}
                  </dt>
                  <dd className="mt-2 text-sm text-muted-foreground">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        <section aria-labelledby="overview-heading" className="mt-20 sm:mt-28">
          <SectionHeader id="overview-heading" number="2" title="Overview" />
          <div className="mt-8 grid lg:grid-cols-12 lg:gap-10">
            <div className="max-w-3xl space-y-5 text-lg text-muted-foreground lg:col-span-9 lg:col-start-4 [&>p:first-child]:text-foreground">
              {caseStudy.overview.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="how-heading" className="mt-20 sm:mt-28">
          <SectionHeader id="how-heading" number="3" title="How it works" />
          <ol className="mt-8 divide-y divide-border">
            {caseStudy.highlights.map((highlight, index) => (
              <li
                key={highlight.title}
                className="grid gap-2 py-6 first:pt-0 lg:grid-cols-12 lg:gap-10"
              >
                <h3 className="flex gap-3 font-medium tracking-tight lg:col-span-3">
                  <span className="font-mono text-sm font-normal text-muted-foreground tabular-nums">
                    3.{index + 1}
                  </span>
                  {highlight.title}
                </h3>
                <p className="max-w-3xl text-muted-foreground lg:col-span-9">
                  {highlight.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {nextProject && nextProject.slug !== project.slug ? (
          <nav aria-label="Next case study" className="mt-20 sm:mt-28">
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group grid gap-2 border-t border-rule pt-4 lg:grid-cols-12 lg:gap-10"
            >
              <span className="font-mono text-xs text-muted-foreground lg:col-span-3 lg:pt-3">
                Next case study
              </span>
              <span className="flex items-center justify-between gap-6 lg:col-span-9">
                <span className="text-title text-4xl decoration-accent decoration-2 underline-offset-[0.2em] group-hover:underline sm:text-5xl">
                  <ScrambleLabel text={nextProject.name} />
                </span>
                <ArrowRightIcon
                  className="size-6 text-muted-foreground transition-transform duration-150 group-hover:translate-x-1 group-hover:text-foreground"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </nav>
        ) : null}
      </Container>
    </main>
  );
}
