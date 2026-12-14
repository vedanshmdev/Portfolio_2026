import { ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { GithubIcon } from "@/components/common/brand-icons";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Project } from "@/types";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="group h-full overflow-hidden rounded-2xl shadow-sm transition-shadow hover:shadow-md">
      <div
        className={`relative flex h-44 items-end overflow-hidden ${project.imageGradient}`}
        aria-hidden="true"
      >
        {project.image ? (
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        ) : null}
        <div className="relative z-10 p-6">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-white/70">
            {project.slug}
          </span>
        </div>
      </div>

      <CardHeader>
        <CardTitle className="text-lg">
          {project.liveUrl ? (
            <Link
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              {project.name}
            </Link>
          ) : (
            project.name
          )}
        </CardTitle>
        <CardDescription className="line-clamp-3 leading-relaxed">
          {project.description}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <li key={tech}>
              <Badge variant="secondary">{tech}</Badge>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="mt-auto gap-3 border-t-0 bg-transparent pt-0">
        {project.githubUrl ? (
          <Link
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <GithubIcon className="size-3.5" aria-hidden="true" />
            Code
          </Link>
        ) : null}
        {project.liveUrl ? (
          <Link
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Live demo
            <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
          </Link>
        ) : null}
      </CardFooter>
    </Card>
  );
}
