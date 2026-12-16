import { cn } from "@/lib/utils";

type FigureCaptionProps = {
  number: number;
  children: React.ReactNode;
  className?: string;
};

/** "Fig. 2 — caption", as under a figure in a technical document. */
export function FigureCaption({ number, children, className }: FigureCaptionProps) {
  return (
    <figcaption
      className={cn("mt-3 text-[0.8125rem] text-muted-foreground", className)}
    >
      <span className="font-mono text-foreground">Fig. {number}</span>
      <span aria-hidden="true"> — </span>
      {children}
    </figcaption>
  );
}
