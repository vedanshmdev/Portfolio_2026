import Image from "next/image";

import { cn } from "@/lib/utils";
import type { Project } from "@/types";

type ProjectVisualProps = {
  project: Project;
  className?: string;
  sizes: string;
  priority?: boolean;
};

export function ProjectVisual({
  project,
  className,
  sizes,
  priority = false,
}: ProjectVisualProps) {
  const contain = project.imageFit === "contain";

  return (
    <div
      className={cn(
        "relative overflow-hidden",
        contain || !project.image
          ? cn("bg-gradient-to-br", project.imageGradient)
          : "bg-muted",
        className
      )}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={project.imageAlt ?? `${project.name} screenshot`}
          fill
          sizes={sizes}
          priority={priority}
          className={contain ? "object-contain p-2" : "object-cover"}
          style={
            contain ? undefined : { objectPosition: project.imagePosition ?? "top" }
          }
        />
      ) : (
        <span className="absolute bottom-4 left-4 font-mono text-xs tracking-widest text-white/70 uppercase">
          {project.slug}
        </span>
      )}
    </div>
  );
}
