import type { NavItem } from "@/types";
import { profile } from "@/data/profile";

export const navigation: NavItem[] = [
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Writing", href: "/articles" },
  { label: "Contact", href: `mailto:${profile.email}` },
];
