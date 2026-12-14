"use client";

import { ArrowUpRightIcon, PauseIcon, PlayIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { formatTweetDate } from "@/lib/tweets";
import { cn } from "@/lib/utils";
import type { Tweet } from "@/types";

const SECONDS_PER_TWEET = 9;
/** Fewer posts than this would visibly repeat in a loop, so they stay static. */
const MIN_TWEETS_TO_ANIMATE = 3;

type TweetListProps = {
  tweets: Tweet[];
  decorative?: boolean;
};

function TweetList({ tweets, decorative = false }: TweetListProps) {
  return (
    <ul
      className={cn(
        "flex flex-col gap-4 pb-4",
        decorative && "motion-reduce:hidden"
      )}
      aria-hidden={decorative || undefined}
      inert={decorative || undefined}
    >
      {tweets.map((tweet) => (
        <li key={tweet.id}>
          <Link
            href={tweet.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-lg border border-border/60 bg-card p-5 transition-colors hover:border-border hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="mb-2 flex items-center justify-between gap-4 text-xs text-muted-foreground">
              <span className="font-medium">@vedanshmdev</span>
              <time dateTime={tweet.createdAt}>
                {formatTweetDate(tweet.createdAt)}
              </time>
            </div>
            <p className="whitespace-pre-line leading-relaxed text-foreground">
              {tweet.text}
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm text-accent">
              View on X
              <ArrowUpRightIcon
                className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

type TweetTickerProps = {
  tweets: Tweet[];
};

export function TweetTicker({ tweets }: TweetTickerProps) {
  const [paused, setPaused] = useState(false);

  if (tweets.length < MIN_TWEETS_TO_ANIMATE) {
    return <TweetList tweets={tweets} />;
  }

  return (
    <div className="space-y-3">
      <div
        className="ticker ticker-mask h-96 overflow-hidden motion-reduce:h-auto motion-reduce:overflow-visible"
        data-paused={paused}
      >
        <div
          className="ticker-track"
          style={
            {
              "--ticker-duration": `${tweets.length * SECONDS_PER_TWEET}s`,
            } as React.CSSProperties
          }
        >
          <TweetList tweets={tweets} />
          <TweetList tweets={tweets} decorative />
        </div>
      </div>

      <div className="flex justify-end motion-reduce:hidden">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
        >
          {paused ? (
            <PlayIcon aria-hidden="true" />
          ) : (
            <PauseIcon aria-hidden="true" />
          )}
          {paused ? "Play" : "Pause"} animation
        </Button>
      </div>
    </div>
  );
}
