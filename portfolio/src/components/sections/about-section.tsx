import { DocSection } from "@/components/common/doc-section";
import { profile } from "@/data/profile";

export function AboutSection() {
  const [lede, ...rest] = profile.about;

  return (
    <DocSection id="about-heading" number="03" title="About">
      <div className="grid lg:grid-cols-12 lg:gap-10">
        <div className="max-w-3xl lg:col-span-9 lg:col-start-4">
          <p className="text-xl leading-relaxed text-foreground sm:text-2xl sm:leading-snug">
            {lede}
          </p>
          <div className="mt-8 gap-10 space-y-5 text-muted-foreground md:columns-2 md:space-y-0 [&>p]:break-inside-avoid md:[&>p+p]:mt-5">
            {rest.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </DocSection>
  );
}
