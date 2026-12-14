"use client";

import { ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";

import { formatTweetDate } from "@/lib/tweets";
import type { Tweet } from "@/types";
import { cn } from "@/lib/utils";

type TweetCardProps = {
  tweet: Tweet;
};

export function TweetCard({ tweet }: TweetCardProps) {
  return (
    <Link href={tweet.url} target="_blank" rel="noopener noreferrer">
      <article
        className={cn(
          "group/tweet flex flex-col gap-4 rounded-lg border border-border/60 bg-card p-6 transition-all duration-200",
          "hover:border-border hover:bg-muted/30 hover:shadow-sm",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2">
            {/* X Icon - using Unicode approximation */}
            <span
              className="text-lg font-bold text-foreground"
              aria-label="X"
              role="img"
            >
              𝕏
            </span>
            <span className="text-sm font-medium text-muted-foreground">
              @vedanshmdev
            </span>
          </div>
          <time
            dateTime={tweet.createdAt}
            className="text-xs text-muted-foreground whitespace-nowrap"
          >
            {formatTweetDate(tweet.createdAt)}
          </time>
        </div>

        <p className="leading-relaxed text-foreground break-normal">
          {tweet.text}
        </p>

        <div className="flex items-center justify-end gap-1 text-sm text-accent transition-transform duration-200 group-hover/tweet:gap-2">
          <span>View on X</span>
          <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
        </div>
      </article>
    </Link>
  );
}
