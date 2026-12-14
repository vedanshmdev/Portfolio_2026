import { cn } from "@/lib/utils";

type SiteShellProps = {
  children: React.ReactNode;
  className?: string;
};

export function SiteShell({ children, className }: SiteShellProps) {
  return (
    <div
      className={cn(
        "mx-auto flex min-h-full w-full max-w-full flex-col md:max-w-[var(--site-width)]",
        className
      )}
    >
      {children}
    </div>
  );
}
