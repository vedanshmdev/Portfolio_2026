import Link from "next/link";

import { Container } from "@/components/common/container";
import { SocialLinks } from "@/components/common/social-links";
import { Separator } from "@/components/ui/separator";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border/60 bg-muted/30">
      <Container as="div" className="py-12 sm:py-16">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3">
            <p className="text-sm font-semibold text-foreground">
              {profile.name}
            </p>
            <p className="max-w-sm text-sm text-muted-foreground">
              {profile.headline}
            </p>
            <SocialLinks links={socials} />
          </div>

          <div className="space-y-2 text-sm text-muted-foreground">
            <p>
              Built with{" "}
              <Link
                href="https://nextjs.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline-offset-4 hover:underline"
              >
                Next.js
              </Link>
              ,{" "}
              <Link
                href="https://tailwindcss.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline-offset-4 hover:underline"
              >
                Tailwind CSS
              </Link>
              , and{" "}
              <Link
                href="https://ui.shadcn.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline-offset-4 hover:underline"
              >
                shadcn/ui
              </Link>
            </p>
            <p>
              <Link
                href="https://github.com/vedanshmdev/Portfolio_2026"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline-offset-4 hover:underline"
              >
                View source code
              </Link>
            </p>
          </div>
        </div>

        <Separator className="my-8" />

        <p className="text-sm text-muted-foreground">
          © {year} {profile.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
