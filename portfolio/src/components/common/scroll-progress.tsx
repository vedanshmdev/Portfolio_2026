"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** A thin accent bar along the bottom edge of its (relative) parent that fills as the page scrolls. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent shadow-[0_0_10px_var(--accent)]"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
