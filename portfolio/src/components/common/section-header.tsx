import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { ScrambleLabel } from "@/components/common/scramble-text";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  id: string;
  number: string;
  title: string;
  intro?: string;
  href?: string;
  linkLabel?: string;
  className?: string;
};

/**
 * Numbered section heading: "01. Selected work" with a hairline running to
 * the edge, then an optional intro and link underneath.
 */
export function SectionHeader({
  id,
  number,
  title,
  intro,
  href,
  linkLabel,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-5", className)}>
      <div className="flex items-center gap-5">
        <h2
          id={id}
          className="flex shrink-0 scroll-mt-24 items-baseline gap-3 text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          <span className="font-mono text-base font-normal text-accent tabular-nums sm:text-lg">
            {number}.
          </span>
          {title}
        </h2>
        <span
          className="h-px flex-1 bg-gradient-to-r from-accent/50 via-border to-transparent"
          aria-hidden="true"
        />
      </div>

      {intro || href ? (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
          {intro ? (
            <p className="max-w-xl text-muted-foreground">{intro}</p>
          ) : (
            <span />
          )}
          {href && linkLabel ? (
            <Link
              href={href}
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent"
            >
              <span className="link-underline">
                <ScrambleLabel text={linkLabel} />
              </span>
              <ArrowRightIcon
                className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
