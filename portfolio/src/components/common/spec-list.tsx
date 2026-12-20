import { cn } from "@/lib/utils";

export type SpecItem = {
  label: string;
  value: React.ReactNode;
  /** Set values that are data (dates, figures, identifiers) in mono. */
  mono?: boolean;
};

type SpecListProps = {
  items: SpecItem[];
  className?: string;
  labelWidth?: "sm" | "md";
};

/** A key/value table separated by hairline rules, with mono labels. */
export function SpecList({ items, className, labelWidth = "md" }: SpecListProps) {
  return (
    <dl
      className={cn(
        "divide-y divide-border border-y border-border text-sm",
        className
      )}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className={cn(
            "grid gap-4 py-2.5",
            labelWidth === "sm"
              ? "grid-cols-[5.5rem_minmax(0,1fr)]"
              : "grid-cols-[7.5rem_minmax(0,1fr)]"
          )}
        >
          <dt className="pt-0.5 font-mono text-[0.6875rem] tracking-wider text-muted-foreground uppercase">
            {item.label}
          </dt>
          <dd
            className={cn(
              "text-foreground",
              item.mono && "font-mono text-[0.8125rem] leading-6"
            )}
          >
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
