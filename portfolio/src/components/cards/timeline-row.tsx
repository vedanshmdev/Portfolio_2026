import { cn } from "@/lib/utils";

type TimelineRowProps = {
  period: string;
  title: string;
  organisation: string;
  meta?: string;
  points?: string[];
  footer?: React.ReactNode;
  className?: string;
};

/** One row of a career or education table: period on the left, detail on the right. */
export function TimelineRow({
  period,
  title,
  organisation,
  meta,
  points = [],
  footer,
  className,
}: TimelineRowProps) {
  return (
    <li
      className={cn(
        "grid gap-3 py-8 first:pt-0 last:pb-0 lg:grid-cols-12 lg:gap-10",
        className
      )}
    >
      <p className="font-mono text-[0.8125rem] text-accent tabular-nums lg:col-span-3 lg:pt-1">
        {period}
      </p>

      <div className="lg:col-span-9">
        <h3 className="text-lg font-medium tracking-tight">
          {title}
          <span className="text-muted-foreground">, {organisation}</span>
        </h3>
        {meta ? (
          <p className="mt-0.5 text-sm text-muted-foreground">{meta}</p>
        ) : null}

        {points.length > 0 ? (
          <ul className="mt-5 max-w-3xl space-y-3 text-muted-foreground">
            {points.map((point) => (
              <li key={point} className="flex gap-3.5">
                <span
                  className="shrink-0 font-mono text-accent"
                  aria-hidden="true"
                >
                  ▹
                </span>
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {footer ? <div className="mt-6 max-w-3xl">{footer}</div> : null}
      </div>
    </li>
  );
}
