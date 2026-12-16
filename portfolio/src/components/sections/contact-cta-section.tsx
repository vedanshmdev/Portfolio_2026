import { ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";

import { CopyEmailButton } from "@/components/common/copy-email-button";
import { DocSection } from "@/components/common/doc-section";
import { SpecList, type SpecItem } from "@/components/common/spec-list";
import { features } from "@/data/features";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";

function handleOf(href: string) {
  const path = new URL(href).pathname.replace(/\/$/, "");
  return path.split("/").pop() ?? href;
}

export function ContactCtaSection() {
  const channels: SpecItem[] = socials
    .filter((social) => social.icon !== "email")
    .map((social) => ({
      label: social.label,
      mono: true,
      value: (
        <Link
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1"
        >
          <span className="link-underline">{handleOf(social.href)}</span>
          <ArrowUpRightIcon
            className="size-3.5 text-muted-foreground transition-colors group-hover:text-foreground"
            aria-hidden="true"
          />
        </Link>
      ),
    }));

  return (
    <DocSection
      id="contact"
      number={features.articles ? "05" : "04"}
      title="Contact"
    >
      <div className="grid lg:grid-cols-12 lg:gap-10">
        <div className="max-w-3xl lg:col-span-9 lg:col-start-4">
          <p className="max-w-xl text-muted-foreground">
            Email is the fastest way to reach me. I&apos;m also on GitHub,
            LinkedIn and X.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href={`mailto:${profile.email}`}
              className="text-title text-2xl break-all decoration-accent decoration-2 underline-offset-[0.2em] hover:underline sm:text-4xl"
            >
              {profile.email}
            </Link>
            <CopyEmailButton email={profile.email} />
          </div>
          <SpecList items={channels} className="mt-10" labelWidth="sm" />
        </div>
      </div>
    </DocSection>
  );
}
