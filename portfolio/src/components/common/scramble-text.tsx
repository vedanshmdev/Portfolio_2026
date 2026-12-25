"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const GLYPHS = "0123456789#%@&*";
const DURATION_MS = 500;
const FLICKER_MS = 45;

/**
 * Scramble-then-settle effect: every character flickers through random glyphs,
 * then locks to the real letter from left to right. Call `run` from a hover or
 * focus handler on whatever element should trigger it.
 */
export function useScramble(text: string) {
  const [display, setDisplay] = useState<string | null>(null);
  const frame = useRef(0);
  const running = useRef(false);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const run = useCallback(() => {
    if (running.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    running.current = true;
    const start = performance.now();
    let lastFlicker = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / DURATION_MS, 1);
      if (progress >= 1) {
        running.current = false;
        setDisplay(null);
        return;
      }
      if (now - lastFlicker >= FLICKER_MS) {
        lastFlicker = now;
        const locked = Math.floor(progress * text.length);
        setDisplay(
          text
            .split("")
            .map((char, i) =>
              char === " " || i < locked
                ? char
                : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
            )
            .join("")
        );
      }
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [text]);

  return { display, run };
}

type ScrambleTextProps = {
  text: string;
  /** Scrambled string from useScramble, or null when idle. */
  display: string | null;
  /** Let the scrambled overlay wrap like the real text (long strings). */
  wrap?: boolean;
  /** Extra classes for the overlay, e.g. a gradient that clips to text. */
  overlayClassName?: string;
};

/**
 * Renders the real text (so layout never shifts and screen readers always read
 * it) and overlays the scrambled characters while the effect is running.
 */
export function ScrambleText({
  text,
  display,
  wrap,
  overlayClassName,
}: ScrambleTextProps) {
  return (
    <span className="relative inline-block">
      <span className={display === null ? undefined : "invisible"}>{text}</span>
      {display !== null && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute top-0 left-0",
            wrap ? "right-0 break-all" : "whitespace-nowrap",
            overlayClassName
          )}
        >
          {display}
        </span>
      )}
    </span>
  );
}

type ScrambleLabelProps = {
  text: string;
  /**
   * CSS selector for the ancestor whose hover or focus triggers the effect.
   * Defaults to the nearest link or button, so a label scrambles when the
   * whole link is hovered, not just its text.
   */
  scope?: string;
  wrap?: boolean;
  overlayClassName?: string;
};

/** Drop-in label for links and buttons; usable from server components. */
export function ScrambleLabel({
  text,
  scope = "a, button",
  wrap,
  overlayClassName,
}: ScrambleLabelProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const { display, run } = useScramble(text);

  useEffect(() => {
    const target = ref.current?.closest(scope);
    if (!target) return;

    target.addEventListener("mouseenter", run);
    target.addEventListener("focusin", run);
    return () => {
      target.removeEventListener("mouseenter", run);
      target.removeEventListener("focusin", run);
    };
  }, [scope, run]);

  return (
    <span ref={ref} className="contents">
      <ScrambleText
        text={text}
        display={display}
        wrap={wrap}
        overlayClassName={overlayClassName}
      />
    </span>
  );
}
