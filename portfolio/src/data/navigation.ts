import { features } from "@/data/features";
import type { NavItem } from "@/types";

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  ...(features.articles ? [{ label: "Writing", href: "/articles" }] : []),
  { label: "Contact", href: "/#contact" },
];
