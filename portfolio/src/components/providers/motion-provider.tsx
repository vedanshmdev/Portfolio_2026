"use client";

import { MotionConfig } from "framer-motion";

/** Respects the OS "reduce motion" setting: transforms are skipped, fades stay short. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
