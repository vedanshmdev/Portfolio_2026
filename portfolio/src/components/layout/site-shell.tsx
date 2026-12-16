import { cn } from "@/lib/utils";

type SiteShellProps = {
  children: React.ReactNode;
  className?: string;
};

export function SiteShell({ children, className }: SiteShellProps) {
  return (
    <div
      className={cn(
        "flex min-h-full w-full flex-col",
        className
      )}
    >
      {children}
    </div>
  );
}
