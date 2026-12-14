import { BookOpenIcon, HammerIcon, GraduationCapIcon } from "lucide-react";

import { Container } from "@/components/common/container";
import { FadeIn } from "@/components/common/fade-in";
import { now } from "@/data/now";

const focusItems = [
  {
    key: "building" as const,
    label: "Building",
    icon: HammerIcon,
    items: now.building,
  },
  {
    key: "learning" as const,
    label: "Learning",
    icon: GraduationCapIcon,
    items: now.learning,
  },
  {
    key: "reading" as const,
    label: "Reading",
    icon: BookOpenIcon,
    items: now.reading,
  },
];

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export function CurrentFocusSection() {
  return (
    <section
      aria-labelledby="current-focus-heading"
      className="border-t border-border/60 bg-muted/20"
    >
      <Container className="py-20 sm:py-24">
        <FadeIn className="space-y-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <h2
                id="current-focus-heading"
                className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              >
                Current Focus
              </h2>
              <p className="max-w-prose text-muted-foreground">
                What I&apos;m building, learning, and reading right now.
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              Updated{" "}
              <time dateTime={now.lastUpdated}>
                {formatDate(now.lastUpdated)}
              </time>
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {focusItems.map(({ key, label, icon: Icon, items }) => (
              <div
                key={key}
                className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
              >
                <div className="mb-4 flex items-center gap-2 text-foreground">
                  <Icon className="size-4 text-accent" aria-hidden="true" />
                  <h3 className="text-sm font-semibold uppercase tracking-wide">
                    {label}
                  </h3>
                </div>
                <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                  {items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </FadeIn>
      </Container>
    </section>
  );
}
