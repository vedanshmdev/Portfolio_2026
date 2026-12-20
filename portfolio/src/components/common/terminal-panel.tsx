import { cn } from "@/lib/utils";

type TerminalPanelProps = {
  /** File-like title shown in the window bar, e.g. "profile.json". */
  title: string;
  children: React.ReactNode;
  className?: string;
};

/** A rounded panel with a terminal-style window bar. */
export function TerminalPanel({ title, children, className }: TerminalPanelProps) {
  return (
    <div
      data-spotlight
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card/70 backdrop-blur-sm transition-[border-color,box-shadow] duration-200 hover:border-accent/40 hover:glow-accent",
        className
      )}
    >
      <div className="flex items-center gap-3 border-b border-border px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-foreground/15" />
          <span className="size-2.5 rounded-full bg-foreground/15" />
          <span className="size-2.5 rounded-full bg-accent/70" />
        </span>
        <span className="font-mono text-xs text-muted-foreground">{title}</span>
      </div>
      <div className="px-5 py-3">{children}</div>
    </div>
  );
}
