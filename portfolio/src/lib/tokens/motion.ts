export const transitions = {
  fast: { duration: 0.15, ease: [0.4, 0, 0.2, 1] as const },
  normal: { duration: 0.2, ease: [0.4, 0, 0.2, 1] as const },
  slow: { duration: 0.25, ease: [0.4, 0, 0.2, 1] as const },
} as const;

export const fadeInUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: transitions.normal,
} as const;
