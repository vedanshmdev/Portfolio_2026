import type { ContributionDay } from "@/lib/github";
import { cn } from "@/lib/utils";

type ContributionGraphProps = {
  days: ContributionDay[];
  total: number;
  className?: string;
};

const LEVEL_CLASS: Record<ContributionDay["level"], string> = {
  0: "bg-foreground/[0.07]",
  1: "bg-accent/30",
  2: "bg-accent/55",
  3: "bg-accent/80",
  4: "bg-accent shadow-[0_0_6px_var(--accent)]",
};

function label(day: ContributionDay) {
  const date = new Date(`${day.date}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  return `${day.count} contribution${day.count === 1 ? "" : "s"} on ${date}`;
}

/** GitHub-style contribution heatmap: one column per week, Sunday on top. */
export function ContributionGraph({ days, total, className }: ContributionGraphProps) {
  const firstWeekday = days.length
    ? new Date(`${days[0].date}T00:00:00Z`).getUTCDay()
    : 0;
  const cells: (ContributionDay | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...days,
  ];

  return (
    <div className={cn("overflow-x-auto", className)}>
      <div
        role="img"
        aria-label={`${total} contributions on GitHub in the last year`}
        className="grid w-max grid-flow-col grid-rows-7 gap-[3px]"
      >
        {cells.map((day, index) =>
          day ? (
            <span
              key={day.date}
              title={label(day)}
              className={cn("size-[11px] rounded-[3px]", LEVEL_CLASS[day.level])}
            />
          ) : (
            <span key={`pad-${index}`} className="size-[11px]" />
          )
        )}
      </div>
      <div
        className="mt-3 flex items-center justify-end gap-1.5 font-mono text-[0.6875rem] text-muted-foreground"
        aria-hidden="true"
      >
        Less
        {([0, 1, 2, 3, 4] as const).map((level) => (
          <span key={level} className={cn("size-[11px] rounded-[3px]", LEVEL_CLASS[level])} />
        ))}
        More
      </div>
    </div>
  );
}
