import { NextResponse } from "next/server";

const X_API_BASE = "https://api.x.com/2";
const X_USERNAME = "vedanshmdev";
const MAX_TWEETS = 10;

export type TweetData = {
  id: string;
  text: string;
  created_at: string;
};

async function xFetch<T>(path: string, token: string): Promise<T | null> {
  try {
    const response = await fetch(`${X_API_BASE}${path}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
      console.error(`X API request failed: ${response.status} ${path}`);
      return null;
    }

    return (await response.json()) as T;
  } catch (error) {
    console.error("X API request error:", error);
    return null;
  }
}

async function fetchTweetsFromX(
  token: string,
  limit: number
): Promise<TweetData[]> {
  const user = await xFetch<{ data?: { id: string } }>(
    `/users/by/username/${X_USERNAME}`,
    token
  );
  const userId = user?.data?.id;

  if (!userId) {
    return [];
  }

  const tweets = await xFetch<{ data?: TweetData[] }>(
    `/users/${userId}/tweets?max_results=${limit}&tweet.fields=created_at`,
    token
  );

  return tweets?.data ?? [];
}

/**
 * GET /api/tweets?limit=3
 * Requires X_API_TOKEN (X API v2 bearer token). Returns an empty list when unset.
 */
export async function GET(request: Request) {
  const token = process.env.X_API_TOKEN;

  if (!token) {
    return NextResponse.json({ tweets: [] });
  }

  const { searchParams } = new URL(request.url);
  const requested = Number.parseInt(searchParams.get("limit") ?? "3", 10);
  // X API v2 requires max_results between 5 and 100 for this endpoint.
  const limit = Math.min(
    Math.max(Number.isNaN(requested) ? 3 : requested, 5),
    MAX_TWEETS
  );

  const tweets = await fetchTweetsFromX(token, limit);

  return NextResponse.json({ tweets: tweets.slice(0, requested || 3) });
}
