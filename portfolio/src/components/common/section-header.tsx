import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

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
 * Numbered section heading on a solid rule, as in a datasheet:
 * "■ 01  Selected work" on the left, an optional intro and link on the right.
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
    <div
      className={cn(
        "grid gap-4 border-t border-rule pt-4 lg:grid-cols-12 lg:gap-8",
        className
      )}
    >
      <h2
        id={id}
        className="flex scroll-mt-24 items-center gap-3 self-start text-xl font-medium tracking-tight lg:col-span-3"
      >
        <span className="size-2 shrink-0 bg-accent" aria-hidden="true" />
        <span className="font-mono text-sm font-normal text-muted-foreground tabular-nums">
          {number}
        </span>
        {title}
      </h2>

      {intro || href ? (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 lg:col-span-9">
          {intro ? (
            <p className="max-w-xl text-muted-foreground">{intro}</p>
          ) : (
            <span />
          )}
          {href && linkLabel ? (
            <Link
              href={href}
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground"
            >
              <span className="link-underline">{linkLabel}</span>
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
