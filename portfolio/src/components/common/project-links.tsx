import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import type { Project } from "@/types";

type ProjectLinksProps = {
  project: Project;
  className?: string;
};

const externalLink =
  "group/link inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground";

export function ProjectLinks({ project, className }: ProjectLinksProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-6 gap-y-2", className)}>
      {project.caseStudy ? (
        <Link
          href={`/projects/${project.slug}`}
          className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-foreground"
        >
          <span className="link-underline">Case study</span>
          <ArrowRightIcon
            className="size-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      ) : null}
      {project.githubUrl ? (
        <Link
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={externalLink}
        >
          Source
          <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
        </Link>
      ) : null}
      {project.npmUrl ? (
        <Link
          href={project.npmUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={externalLink}
        >
          npm
          <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
        </Link>
      ) : null}
      {project.liveUrl ? (
        <Link
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={externalLink}
        >
          Live site
          <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}
