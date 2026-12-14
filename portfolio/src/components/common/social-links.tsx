import { MailIcon, GlobeIcon } from "lucide-react";
import Link from "next/link";

import {
  GithubIcon,
  LinkedinIcon,
  XIcon,
} from "@/components/common/brand-icons";
import { cn } from "@/lib/utils";
import type { SocialLink } from "@/types";

const iconMap = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  email: MailIcon,
  x: XIcon,
  website: GlobeIcon,
};

type SocialLinksProps = {
  links: SocialLink[];
  className?: string;
  iconClassName?: string;
};

export function SocialLinks({
  links,
  className,
  iconClassName,
}: SocialLinksProps) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {links.map((link) => {
        const Icon = iconMap[link.icon];

        return (
          <li key={link.label}>
            <Link
              href={link.href}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={
                link.href.startsWith("mailto:")
                  ? undefined
                  : "noopener noreferrer"
              }
              aria-label={link.label}
              className={cn(
                "inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                iconClassName
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
