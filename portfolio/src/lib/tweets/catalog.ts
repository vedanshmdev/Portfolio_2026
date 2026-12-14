import type { Tweet } from "@/types";

/**
 * This file is kept for backward compatibility.
 * The actual tweet data is now fetched from the X API in real-time.
 * See src/app/api/tweets/route.ts for the API implementation.
 * 
 * Required environment variable:
 * - X_API_TOKEN: Your X API v2 Bearer Token from https://developer.x.com
 */
export const tweetCatalog: Tweet[] = [];
