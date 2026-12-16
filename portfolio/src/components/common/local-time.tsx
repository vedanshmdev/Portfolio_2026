"use client";

import { useSyncExternalStore } from "react";

const TIME_ZONE = "Asia/Kolkata";
const UPDATE_MS = 15_000;

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: TIME_ZONE,
});

function subscribe(onChange: () => void) {
  const interval = window.setInterval(onChange, UPDATE_MS);
  return () => window.clearInterval(interval);
}

function getSnapshot() {
  return formatter.format(new Date());
}

function getServerSnapshot() {
  return "";
}

/** The current time in Bengaluru, rendered on the client only. */
export function LocalTime({ className }: { className?: string }) {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (!time) {
    return null;
  }

  return (
    <time className={className} suppressHydrationWarning>
      {time} IST
    </time>
  );
}
