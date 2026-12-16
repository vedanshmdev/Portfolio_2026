import { Container } from "@/components/common/container";
import { FadeIn } from "@/components/common/fade-in";
import { SectionHeader } from "@/components/common/section-header";

type DocSectionProps = {
  id: string;
  number: string;
  title: string;
  intro?: string;
  href?: string;
  linkLabel?: string;
  children: React.ReactNode;
};

/** A numbered home-page section: heading on a rule, then its content. */
export function DocSection({ children, ...header }: DocSectionProps) {
  return (
    <section aria-labelledby={header.id}>
      <Container className="pb-20 sm:pb-28">
        <SectionHeader {...header} />
        <FadeIn className="mt-10 sm:mt-12">{children}</FadeIn>
      </Container>
    </section>
  );
}
