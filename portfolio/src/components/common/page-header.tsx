import { FadeIn } from "@/components/common/fade-in";

type PageHeaderProps = {
  title: string;
  description: string;
  /** Short mono detail under the description, e.g. "5 entries". */
  meta?: string;
};

export function PageHeader({ title, description, meta }: PageHeaderProps) {
  return (
    <FadeIn>
      <h1 className="text-title text-5xl sm:pt-6 sm:text-6xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
        {description}
      </p>
      {meta ? (
        <p className="mt-4 font-mono text-xs text-muted-foreground">{meta}</p>
      ) : null}
    </FadeIn>
  );
}
