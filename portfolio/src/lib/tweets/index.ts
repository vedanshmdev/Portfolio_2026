import type { Tweet } from "@/types";
import { tweetCatalog } from "@/lib/tweets/catalog";

/**
 * Get all tweets sorted by date (newest first)
 */
export function getAllTweets(): Tweet[] {
  return [...tweetCatalog].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

/**
 * Get the latest N tweets (default: 3)
 */
export function getLatestTweets(limit = 3): Tweet[] {
  return getAllTweets().slice(0, limit);
}

/**
 * Fetch the latest tweets from the X API
 * This is an async function that should be called from server components
 */
export async function fetchLatestTweetsFromX(
  limit = 3
): Promise<Tweet[]> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/api/tweets?limit=${limit}`,
      {
        // Revalidate the data every 1 hour
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      console.error("Failed to fetch tweets from API");
      return [];
    }

    const data = (await response.json()) as {
      tweets: Array<{
        id: string;
        text: string;
        created_at: string;
      }>;
    };

    // Transform X API response to our Tweet type
    return data.tweets
      .map((tweet) => ({
        id: tweet.id,
        text: tweet.text,
        createdAt: tweet.created_at,
        url: `https://x.com/vedanshmdev/status/${tweet.id}`,
      }))
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  } catch (error) {
    console.error("Error fetching tweets from X API:", error);
    return [];
  }
}

/**
 * Format a tweet's creation date as a relative time string (e.g., "2d", "1h")
 */
export function formatTweetDate(createdAt: string): string {
  const now = new Date();
  const tweetDate = new Date(createdAt);
  const diffMs = now.getTime() - tweetDate.getTime();
  
  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  
  if (seconds < 60) return "now";
  if (minutes < 60) return `${minutes}m`;
  if (hours < 24) return `${hours}h`;
  if (days < 7) return `${days}d`;
  if (weeks < 4) return `${weeks}w`;
  
  return tweetDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}
