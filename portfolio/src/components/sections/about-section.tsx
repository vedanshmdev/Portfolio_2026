import { Container } from "@/components/common/container";
import { FadeIn } from "@/components/common/fade-in";
import { profile } from "@/data/profile";

export function AboutSection() {
  return (
    <section aria-labelledby="about-heading" className="border-t border-border/60">
      <Container className="py-20 sm:py-24">
        <FadeIn className="mx-auto max-w-prose space-y-6">
          <h2
            id="about-heading"
            className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          >
            About
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
            {profile.about.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
