import type { NavItem } from "@/types";
import { profile } from "@/data/profile";

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Articles", href: "/articles" },
  { label: "Contact", href: `mailto:${profile.email}` },
];
