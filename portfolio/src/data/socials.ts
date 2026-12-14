import type { SocialLink } from "@/types";
import { profile } from "@/data/profile";

export const socials: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/vedanshmdev",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vedanshmdev/",
    icon: "linkedin",
  },
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    icon: "email",
  },
  {
    label: "X",
    href: "https://x.com/vedanshmdev",
    icon: "x",
  },
];
