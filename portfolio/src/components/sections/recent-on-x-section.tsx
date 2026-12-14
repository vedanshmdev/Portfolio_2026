import { ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";

import { TweetTicker } from "@/components/cards/tweet-ticker";
import { Container } from "@/components/common/container";
import { SectionHeader } from "@/components/common/section-header";
import { getRecentTweets, X_PROFILE_URL, X_USERNAME } from "@/lib/tweets";

function ProfileLinkCard() {
  return (
    <Link
      href={X_PROFILE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group block overflow-hidden rounded-lg border border-border/60 bg-card/40 transition-colors duration-200 hover:bg-card/60"
    >
      <div className="flex items-center justify-between gap-4 p-8">
        <div className="flex items-center gap-4">
          <div className="text-4xl font-bold text-foreground" aria-label="X">
            𝕏
          </div>
          <div>
            <div className="text-lg font-semibold text-foreground">
              @{X_USERNAME}
            </div>
            <div className="text-sm text-muted-foreground">
              Follow along on X
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-accent transition-all duration-200 group-hover:gap-3">
          <span className="text-sm font-medium">View on X</span>
          <ArrowUpRightIcon className="size-5" aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
}

export async function RecentOnXSection() {
  const tweets = await getRecentTweets();

  return (
    <section
      aria-labelledby="recent-on-x-heading"
      className="border-t border-border/60"
    >
      <Container className="py-20 sm:py-24">
        <SectionHeader
          title="Recent on X"
          description="Thoughts, things I'm learning, and things I'm building."
          href={X_PROFILE_URL}
          linkLabel="View all posts"
        />

        {tweets.length > 0 ? (
          <div className="mx-auto max-w-prose">
            <TweetTicker tweets={tweets} />
          </div>
        ) : (
          <ProfileLinkCard />
        )}
      </Container>
    </section>
  );
}
