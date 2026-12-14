import { MailIcon } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/common/container";
import { FadeIn } from "@/components/common/fade-in";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

export function ContactCtaSection() {
  return (
    <section aria-labelledby="contact-cta-heading" className="border-t border-border/60">
      <Container className="py-20 sm:py-24">
        <FadeIn>
          <div className="mx-auto max-w-prose rounded-2xl border border-border/60 bg-card p-8 text-center shadow-sm sm:p-12">
            <h2
              id="contact-cta-heading"
              className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              Let&apos;s build something together
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              I&apos;m open to interesting engineering roles, consulting on
              backend systems, and collaborating on open source. The best way to
              reach me is email.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                render={<Link href={`mailto:${profile.email}`} />}
                nativeButton={false}
              >
                <MailIcon aria-hidden="true" />
                {profile.email}
              </Button>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
