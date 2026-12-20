"use client";

import { useEffect, useState } from "react";

type TypedTextProps = {
  /** Phrases to cycle through; the first is what the server renders. */
  phrases: string[];
  className?: string;
};

const TYPE_MS = 55;
const DELETE_MS = 30;
const HOLD_MS = 2200;

/**
 * Types and deletes each phrase in turn, terminal style. Screen readers get
 * the first phrase only; with reduced motion the first phrase stays put.
 */
export function TypedText({ phrases, className }: TypedTextProps) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(phrases[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (phrases.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const phrase = phrases[index];
    let delay = deleting ? DELETE_MS : TYPE_MS;
    if (!deleting && length === phrase.length) delay = HOLD_MS;

    const timer = window.setTimeout(() => {
      if (!deleting && length === phrase.length) {
        setDeleting(true);
      } else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((index + 1) % phrases.length);
      } else {
        setLength(length + (deleting ? -1 : 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [phrases, index, length, deleting]);

  return (
    <span className={className}>
      <span className="sr-only">{phrases[0]}</span>
      <span aria-hidden="true">{phrases[index].slice(0, length)}</span>
    </span>
  );
}
