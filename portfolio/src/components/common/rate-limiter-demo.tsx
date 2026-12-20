"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const CAPACITY = 5;
const REFILL_MS = 1200;
const TICK_MS = 100;
const MAX_LOG = 6;

type LogEntry = {
  id: number;
  status: 200 | 429;
  detail: string;
};

/**
 * A token-bucket rate limiter running in the browser. Laid out as a wide
 * instrument panel: the bucket and controls on the left, the response log on
 * the right.
 */
export function RateLimiterDemo() {
  const [tokens, setTokens] = useState(CAPACITY);
  const [log, setLog] = useState<LogEntry[]>([]);
  const [allowedCount, setAllowedCount] = useState(0);
  const [throttledCount, setThrottledCount] = useState(0);

  const tokensRef = useRef(CAPACITY);
  const lastTickRef = useRef(0);
  const nextIdRef = useRef(1);

  useEffect(() => {
    lastTickRef.current = performance.now();

    const interval = window.setInterval(() => {
      const now = performance.now();
      const elapsed = now - lastTickRef.current;
      lastTickRef.current = now;

      if (tokensRef.current >= CAPACITY) {
        return;
      }

      tokensRef.current = Math.min(
        CAPACITY,
        tokensRef.current + elapsed / REFILL_MS
      );
      setTokens(tokensRef.current);
    }, TICK_MS);

    return () => window.clearInterval(interval);
  }, []);

  const sendRequest = useCallback(() => {
    const id = nextIdRef.current++;
    let entry: LogEntry;

    if (tokensRef.current >= 1) {
      tokensRef.current -= 1;
      setTokens(tokensRef.current);
      setAllowedCount((count) => count + 1);
      entry = {
        id,
        status: 200,
        detail: `OK, ${Math.floor(tokensRef.current)} left`,
      };
    } else {
      const retry = (((1 - tokensRef.current) * REFILL_MS) / 1000).toFixed(1);
      setThrottledCount((count) => count + 1);
      entry = { id, status: 429, detail: `Too Many Requests, retry in ${retry}s` };
    }

    setLog((previous) => [entry, ...previous].slice(0, MAX_LOG));
  }, []);

  const available = Math.floor(tokens);

  return (
    <div data-spotlight className="grid overflow-hidden rounded-2xl border border-border bg-card/60 transition-[border-color,box-shadow] duration-200 hover:border-accent/40 hover:glow-accent md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="flex flex-col gap-5 border-b border-border p-5 sm:p-6 md:border-r md:border-b-0">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="font-medium">Token bucket</p>
          <p className="font-mono text-xs text-muted-foreground">
            capacity {CAPACITY} · refill 1 per {(REFILL_MS / 1000).toFixed(1)}s
          </p>
        </div>

        <div>
          <div
            className="grid grid-cols-5 gap-1"
            role="img"
            aria-label={`${available} of ${CAPACITY} tokens available`}
          >
            {Array.from({ length: CAPACITY }, (_, index) => {
              const fill = Math.min(Math.max(tokens - index, 0), 1);

              return (
                <div key={index} className="h-6 bg-muted">
                  <div
                    className={cn(
                      "h-full origin-left",
                      fill === 1 ? "bg-accent" : "bg-accent/40"
                    )}
                    style={{ transform: `scaleX(${fill})` }}
                  />
                </div>
              );
            })}
          </div>
          <div className="mt-2 flex justify-between font-mono text-xs text-muted-foreground tabular-nums">
            <span>
              {available}/{CAPACITY} tokens
            </span>
            <span>
              {allowedCount} allowed · {throttledCount} throttled
            </span>
          </div>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2">
          <Button onClick={sendRequest}>Send request</Button>
          <p className="text-sm text-muted-foreground">
            Click fast to hit the limit.
          </p>
        </div>
      </div>

      <div className="p-5 sm:p-6" aria-hidden="true">
        <p className="mb-3 font-mono text-xs text-muted-foreground">
          Response log
        </p>
        <div className="h-28 overflow-hidden md:h-36 font-mono text-[0.8125rem] leading-6">
          {log.length === 0 ? (
            <p className="text-subtle">No requests yet.</p>
          ) : (
            <ul>
              {log.map((entry) => (
                <li key={entry.id} className="flex gap-3 whitespace-nowrap">
                  <span className="text-subtle tabular-nums">
                    #{String(entry.id).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "font-medium",
                      entry.status === 200 ? "text-success" : "text-destructive"
                    )}
                  >
                    {entry.status}
                  </span>
                  <span className="truncate text-muted-foreground">
                    {entry.detail}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {log[0] ? `${log[0].status} ${log[0].detail}` : ""}
      </p>
    </div>
  );
}
