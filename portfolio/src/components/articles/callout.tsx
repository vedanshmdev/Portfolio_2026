import { cn } from "@/lib/utils";

type CalloutProps = {
  title?: string;
  children: React.ReactNode;
  variant?: "note" | "tip" | "warning";
};

const variantStyles = {
  note: "border-accent",
  tip: "border-success",
  warning: "border-warning",
};

export function Callout({
  title,
  children,
  variant = "note",
}: CalloutProps) {
  return (
    <aside
      className={cn(
        "my-8 border-l-2 bg-muted/60 px-5 py-4 text-foreground/90",
        variantStyles[variant]
      )}
    >
      {title ? (
        <p className="mb-2 font-mono text-xs text-muted-foreground">
          {title}
        </p>
      ) : null}
      <div className="space-y-3 text-base leading-relaxed [&>p:last-child]:mb-0">
        {children}
      </div>
    </aside>
  );
}
