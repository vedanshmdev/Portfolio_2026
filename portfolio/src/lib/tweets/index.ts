import { curatedTweets } from "@/data/tweets";
import type { Tweet } from "@/types";

const X_API_BASE = "https://api.x.com/2";
export const X_USERNAME = "vedanshmdev";
export const X_PROFILE_URL = `https://x.com/${X_USERNAME}`;

/** Posts rarely change, so the X API is hit at most once a day. */
const REVALIDATE_SECONDS = 60 * 60 * 24;
/** The user-timeline endpoint requires max_results >= 5. */
const FETCH_COUNT = 5;

type XPost = { id: string; text: string; created_at: string };

async function xFetch<T>(path: string, token: string): Promise<T | null> {
  try {
    const response = await fetch(`${X_API_BASE}${path}`, {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: REVALIDATE_SECONDS },
    });

    if (!response.ok) {
      console.warn(`X API ${response.status} for ${path.split("?")[0]}`);
      return null;
    }

    return (await response.json()) as T;
  } catch (error) {
    console.warn("X API request failed:", error);
    return null;
  }
}

function cleanText(text: string): string {
  return text
    .replace(/https:\/\/t\.co\/\w+/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+\n/g, "\n")
    .trim();
}

async function resolveUserId(token: string): Promise<string | null> {
  if (process.env.X_USER_ID) {
    return process.env.X_USER_ID;
  }

  const user = await xFetch<{ data?: { id: string } }>(
    `/users/by/username/${X_USERNAME}`,
    token
  );

  return user?.data?.id ?? null;
}

async function fetchTweetsFromX(limit: number): Promise<Tweet[]> {
  const token = process.env.X_API_TOKEN;

  if (!token) {
    return [];
  }

  const userId = await resolveUserId(token);

  if (!userId) {
    return [];
  }

  const timeline = await xFetch<{ data?: XPost[] }>(
    `/users/${userId}/tweets?max_results=${FETCH_COUNT}&tweet.fields=created_at&exclude=replies,retweets`,
    token
  );

  return (timeline?.data ?? [])
    .map((post) => ({
      id: post.id,
      text: cleanText(post.text),
      createdAt: post.created_at,
      url: `${X_PROFILE_URL}/status/${post.id}`,
    }))
    .filter((tweet) => tweet.text.length > 0)
    .slice(0, limit);
}

/**
 * Latest posts from X (cached for a day), falling back to `curatedTweets`.
 * Server-only: reads X_API_TOKEN and optional X_USER_ID.
 */
export async function getRecentTweets(limit = 5): Promise<Tweet[]> {
  const live = await fetchTweetsFromX(limit);

  return live.length > 0 ? live : curatedTweets.slice(0, limit);
}

export function formatTweetDate(createdAt: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(createdAt));
}
