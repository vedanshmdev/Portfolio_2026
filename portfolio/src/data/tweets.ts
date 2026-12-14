import type { Tweet } from "@/types";

/**
 * Hand-picked posts shown when the X API is unavailable (no token, no credits,
 * request failure). Leave empty to fall back to the plain profile link card.
 *
 * Example:
 * { id: "1234567890", text: "Shipped ctx-bridge today.", createdAt: "2026-12-01T10:00:00Z",
 *   url: "https://x.com/vedanshmdev/status/1234567890" }
 */
export const curatedTweets: Tweet[] = [];
