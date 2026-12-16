"use client";

import { motion } from "framer-motion";

import { fadeInUp } from "@/lib/tokens/motion";

type FadeInProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article";
};

/**
 * Fades content in as it scrolls into view. Always renders the same element on
 * server and client; reduced motion is handled globally by MotionProvider and
 * a <noscript> rule in the root layout keeps content visible without JS.
 */
export function FadeIn({
  children,
  className,
  delay = 0,
  as = "div",
}: FadeInProps) {
  const Component = motion[as];

  return (
    <Component
      data-fade-in=""
      className={className}
      initial={fadeInUp.initial}
      whileInView={fadeInUp.animate}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{ ...fadeInUp.transition, delay }}
    >
      {children}
    </Component>
  );
}
