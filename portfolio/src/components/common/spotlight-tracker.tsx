"use client";

import { useEffect } from "react";

/**
 * Feeds the pointer position to the `[data-spotlight]` element under it as
 * --spot-x / --spot-y, which globals.css turns into a soft accent glow.
 * One listener for the whole page; renders nothing.
 */
export function SpotlightTracker() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;

    let frame = 0;

    function onPointerMove(event: PointerEvent) {
      const target = event.target as Element | null;
      const surface = target?.closest<HTMLElement>("[data-spotlight]");
      if (!surface) return;

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = surface.getBoundingClientRect();
        surface.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
        surface.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
      });
    }

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return null;
}
