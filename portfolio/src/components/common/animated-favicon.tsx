"use client";

import { useEffect } from "react";

/*
 * The tab icon is a live token bucket, the same model as the hero demo:
 * five tokens, a burst of requests drains them, the bucket sits empty
 * (a 429 moment), then it refills one token every 1.2s.
 *
 * Canvas needs literal colours; these match the site's ink and accent.
 */
const INK = "#1b1916";
const TRACK = "#3a3631";
const ACCENT = "#e8561c";

const CAPACITY = 5;
const SIZE = 64;
const TICK_MS = 100;

const HOLD_FULL_MS = 2400;
const DRAIN_STEP_MS = 180;
const HOLD_EMPTY_MS = 700;
const REFILL_MS = 1200;

const DISABLED_REL = "x-static-icon";

/**
 * Next renders the static icon.svg with sizes="any", which Chrome prefers over
 * any other icon. Park every icon link that isn't ours (including ones Next
 * re-inserts after navigation) and return a function that restores them.
 */
function parkStaticIcons(ownLink: HTMLLinkElement) {
  document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]').forEach((link) => {
    if (link !== ownLink) {
      link.rel = DISABLED_REL;
    }
  });
}

function restoreStaticIcons() {
  document
    .querySelectorAll<HTMLLinkElement>(`link[rel="${DISABLED_REL}"]`)
    .forEach((link) => {
      link.rel = "icon";
    });
}

const DRAIN_MS = DRAIN_STEP_MS * CAPACITY;
const CYCLE_MS = HOLD_FULL_MS + DRAIN_MS + HOLD_EMPTY_MS + REFILL_MS * CAPACITY;

/** Tokens available at time t, as a pure function so throttled timers just sample it. */
function tokensAt(t: number) {
  let phase = t % CYCLE_MS;

  if (phase < HOLD_FULL_MS) return CAPACITY;
  phase -= HOLD_FULL_MS;

  if (phase < DRAIN_MS) return CAPACITY - Math.floor(phase / DRAIN_STEP_MS) - 1;
  phase -= DRAIN_MS;

  if (phase < HOLD_EMPTY_MS) return 0;
  phase -= HOLD_EMPTY_MS;

  return Math.min(CAPACITY, phase / REFILL_MS);
}

function draw(context: CanvasRenderingContext2D, tokens: number) {
  const scale = SIZE / 32;
  context.setTransform(scale, 0, 0, scale, 0, 0);
  context.clearRect(0, 0, 32, 32);

  context.fillStyle = INK;
  context.beginPath();
  context.roundRect(0, 0, 32, 32, 6);
  context.fill();

  for (let index = 0; index < CAPACITY; index++) {
    const x = 5 + index * 4.6;
    const fill = Math.min(Math.max(tokens - index, 0), 1);

    context.fillStyle = TRACK;
    context.fillRect(x, 8, 3.6, 16);

    if (fill > 0) {
      const height = 16 * fill;
      context.fillStyle = ACCENT;
      context.fillRect(x, 24 - height, 3.6, height);
    }
  }
}

export function AnimatedFavicon() {
  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = SIZE;
    canvas.height = SIZE;
    const context = canvas.getContext("2d");

    if (!context || typeof context.roundRect !== "function") {
      return;
    }

    const link = document.createElement("link");
    link.rel = "icon";
    link.type = "image/png";
    link.sizes = "any";
    document.head.appendChild(link);
    parkStaticIcons(link);

    const cleanup = () => {
      link.remove();
      restoreStaticIcons();
    };

    let lastKey = "";
    const render = (tokens: number) => {
      const key = (Math.round(tokens * 8) / 8).toFixed(3);
      if (key === lastKey) return;
      lastKey = key;
      draw(context, tokens);
      link.href = canvas.toDataURL("image/png");
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) {
      render(CAPACITY);
      return cleanup;
    }

    const start = performance.now();
    render(CAPACITY);
    const interval = window.setInterval(
      () => {
        parkStaticIcons(link);
        render(tokensAt(performance.now() - start));
      },
      TICK_MS
    );

    return () => {
      window.clearInterval(interval);
      cleanup();
    };
  }, []);

  return null;
}
