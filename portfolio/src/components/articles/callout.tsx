import { cn } from "@/lib/utils";

type CalloutProps = {
  title?: string;
  children: React.ReactNode;
  variant?: "note" | "tip" | "warning";
};

const variantStyles = {
  note: "border-accent/30 bg-accent/5",
  tip: "border-success/30 bg-success/5",
  warning: "border-warning/40 bg-warning/10",
};

export function Callout({
  title,
  children,
  variant = "note",
}: CalloutProps) {
  return (
    <aside
      className={cn(
        "my-8 rounded-xl border px-5 py-4 text-foreground/90",
        variantStyles[variant]
      )}
    >
      {title ? (
        <p className="mb-2 text-sm font-medium tracking-wide text-foreground uppercase">
          {title}
        </p>
      ) : null}
      <div className="space-y-3 text-base leading-relaxed [&>p:last-child]:mb-0">
        {children}
      </div>
    </aside>
  );
}
