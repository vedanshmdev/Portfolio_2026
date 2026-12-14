import { ArrowUpRightIcon, DownloadIcon } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/common/container";
import { FadeIn } from "@/components/common/fade-in";
import { SocialLinks } from "@/components/common/social-links";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading">
      <Container className="py-20 sm:py-28 lg:py-32">
        <FadeIn className="mx-auto max-w-prose space-y-8">
          <div className="space-y-4">
            <p className="text-sm font-medium text-accent">{profile.role}</p>
            <h1
              id="hero-heading"
              className="text-4xl text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.05]"
            >
              {profile.name}
            </h1>
            <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {profile.headline}
            </p>
            <p className="text-sm text-muted-foreground">{profile.location}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button render={<Link href="/projects" />} nativeButton={false}>
              View Projects
              <ArrowUpRightIcon aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              render={<Link href="/articles" />}
              nativeButton={false}
            >
              Read Articles
            </Button>
            <Button
              variant="secondary"
              render={<Link href={profile.resumeUrl} />}
              nativeButton={false}
            >
              <DownloadIcon aria-hidden="true" />
              Resume
            </Button>
          </div>

          <SocialLinks links={socials} />
        </FadeIn>
      </Container>
    </section>
  );
}
