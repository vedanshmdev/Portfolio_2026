# Recent on X Section - Implementation Guide

> **Status (2026-12-14):** the homepage "Recent on X" section is live. It fetches your latest posts server-side from the X API (cached 1 day via ISR), shows them in a bottom-to-top ticker, and falls back to `curatedTweets` in `src/data/tweets.ts`, then to a profile link card. Needs `X_API_TOKEN` (bearer token; X API is pay-per-use, so add credits at console.x.com). Optional `X_USER_ID` saves one request per refresh. The sections below describe the original design and are partly outdated (the `/api/tweets` route no longer exists).

## Overview

The "Recent on X" section has been implemented as a single shared container that displays your 3 most recent X (Twitter) posts on your portfolio homepage. The posts are fetched dynamically from the X API in real-time.

## Features

✅ **Single Shared Container**: All 3 tweets displayed in one elegant container with subtle dividers
✅ **Real-time Data**: Fetches your actual latest posts from X API 
✅ **Server-side Fetching**: Data is fetched on the server, not on the client
✅ **Responsive Design**: Works perfectly on desktop, tablet, and mobile
✅ **Minimal Design**: Matches your existing portfolio aesthetic
✅ **Accessibility**: Semantic HTML, keyboard navigable, screen reader friendly
✅ **Performance**: Includes smart caching (1-hour revalidation)
✅ **Error Handling**: Gracefully fails if API is unavailable
✅ **Subtle Interactions**: Refined hover effects with no auto-scrolling or animations

## Architecture

### Files Modified/Created:

1. **`src/app/api/tweets/route.ts`** (NEW)
   - Next.js API route that fetches tweets from X API
   - Handles authentication with X API Bearer Token
   - Normalizes X API response to your Tweet type
   - Returns JSON response for use in server components

2. **`src/lib/tweets/index.ts`** (UPDATED)
   - New async function: `fetchLatestTweetsFromX(limit)`
   - Calls the `/api/tweets` endpoint
   - Includes smart caching (1-hour revalidation)
   - Handles errors gracefully

3. **`src/components/sections/recent-on-x-section.tsx`** (UPDATED)
   - Now a server component (async)
   - Fetches tweets server-side at build/render time
   - Renders tweets in a single shared container
   - Shows subtle dividers between tweets
   - Hides section if no tweets available

4. **`src/lib/tweets/catalog.ts`** (UPDATED)
   - Mock data removed
   - File retained for backward compatibility
   - Clear comments pointing to new API implementation

5. **`.env.example`** (NEW)
   - Template showing required environment variables
   - Instructions for setting up X API token

6. **`.env.local`** (NEW)
   - Your local environment configuration
   - Add your X API Bearer Token here

## Setup Instructions

### Step 1: Get Your X API Bearer Token

1. Go to [X Developer Portal](https://developer.x.com/en/portal/dashboard)
2. Sign in with your @vedanshmdev account
3. Navigate to **"Keys and tokens"** section
4. Under **"Bearer Token"**, click **"Generate"** or **"Regenerate"**
5. Copy the token (it will look like: `AAAA...xxxxxxxxxxxxx`)

### Step 2: Add Token to Environment

Edit `.env.local` in the project root:

```env
X_API_TOKEN=YOUR_COPIED_BEARER_TOKEN_HERE
```

Replace `YOUR_COPIED_BEARER_TOKEN_HERE` with the actual token from Step 1.

### Step 3: Test the Implementation

Run the development server:

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) and scroll down. You should see the "Recent on X" section with your 3 latest posts before the Contact section.

### Step 4: Build and Deploy

```bash
npm run build
npm run start
```

The section will display on your live site once the environment variable is set on your hosting platform.

## How It Works

### Data Flow

```
X API
  ↓
/api/tweets (Next.js Route Handler)
  ↓
fetchLatestTweetsFromX() (Server Function)
  ↓
RecentOnXSection (Server Component)
  ↓
TweetItem Components (Rendered HTML)
  ↓
Browser (No client-side fetching)
```

### Caching & Revalidation

- **ISR (Incremental Static Regeneration)**: 1-hour revalidation
- **Build-time Generation**: Pages pre-generate with cached tweet data
- **On-demand Revalidation**: Server re-fetches tweets if cache expires
- **No Client-side Requests**: Tweets load instantly with zero client-side overhead

### Error Handling

If the X API is unavailable or credentials are missing:
- The section will **silently not render** (returns `null`)
- No error messages or broken UI elements
- Rest of the homepage continues to work normally

## Component Structure

### RecentOnXSection (Server Component)
- Fetches tweets from X API
- Returns `null` if no tweets available
- Renders a container with all tweets

### TweetItem (UI Component)
- Individual tweet within the container
- Displays: X icon, handle, date, text, link
- Shows dividers between tweets (except last one)
- Clickable to open original tweet on X
- Subtle hover effects

## Styling

The section uses your existing design system:
- **Container**: Uses existing `<Container>` component
- **Typography**: Matches existing portfolio typeface
- **Colors**: Matches existing color palette (cream bg, dark text)
- **Borders**: Thin, subtle dividers (`border-border/60`)
- **Spacing**: Follows your existing spacing scale
- **Responsive**: Uses existing Tailwind breakpoints

## Customization

### Change Number of Posts Displayed

Edit `src/components/sections/recent-on-x-section.tsx`:

```typescript
const tweets = await fetchLatestTweetsFromX(3); // Change 3 to any number
```

### Change Cache Duration

Edit `src/lib/tweets/index.ts`:

```typescript
next: { revalidate: 3600 }, // 3600 seconds = 1 hour
// Change to: 
next: { revalidate: 1800 }, // 30 minutes
next: { revalidate: 86400 }, // 1 day
```

### Change Styling

All styling is in `recent-on-x-section.tsx`. Modify Tailwind classes:

```typescript
className="border border-border/60 rounded-lg overflow-hidden bg-card/40"
// Customize colors, spacing, borders, etc.
```

## Troubleshooting

### Section Not Showing

**Cause**: Missing or invalid X API token

**Solution**:
1. Check `.env.local` has correct token
2. Verify token is active in X Developer Portal
3. Restart dev server after adding token

### "Failed to fetch tweets" in Console

**Cause**: API credentials are missing or invalid

**Solution**:
1. Verify `X_API_TOKEN` is set in `.env.local`
2. Check token hasn't been revoked in X Developer Portal
3. Ensure token has access to read tweets from your account

### Tweets Not Updating

**Cause**: ISR cache hasn't revalidated yet (1-hour default)

**Solution**:
1. Manual revalidation: Restart dev server or redeploy
2. Change revalidation interval to test faster
3. Wait 1 hour for automatic revalidation in production

## Security Considerations

✅ **Token is Server-side Only**: Never exposed to client-side JavaScript
✅ **Environment Variables**: Token in `.env.local`, not in git
✅ **No Credentials in Code**: API calls happen on server
✅ **Safe for Public**: No sensitive data in HTML output

⚠️ **Important**: 
- Never commit `.env.local` to git
- Keep your X API token secret
- Regenerate token if accidentally exposed

## API Quota

X API has rate limits (typically 450 requests/15 minutes for v2 API). This section:
- Makes only 2 requests per fetch: 1 to get user ID, 1 to get tweets
- Caches for 1 hour, reducing actual API calls
- Should easily fit within free tier limits

## Accessibility Features

- **Semantic HTML**: Uses `<article>`, `<time>`, `<section>` tags
- **ARIA Labels**: Proper labels for X icon and external link
- **Keyboard Navigation**: All links are keyboard accessible
- **Link Affordance**: Clear "View on X ↗" text
- **Focus States**: Visible focus rings on interactive elements
- **Color Contrast**: Text meets WCAG AA standards
- **Reduced Motion**: Hover animations respect `prefers-reduced-motion`

## Mobile Responsiveness

✅ Tweets stack vertically
✅ Text wraps naturally
✅ No horizontal scrolling
✅ Comfortable touch targets
✅ Proper spacing on small screens
✅ Container maintains visual hierarchy

## SEO Impact

- **No Negative Impact**: Tweets are server-rendered, not iframes
- **Semantic Markup**: Proper heading and section tags
- **Clean URLs**: Links to actual X post URLs
- **No Duplicate Content**: Only displaying excerpts

## What's Different from Before

| Aspect | Before | Now |
|--------|--------|-----|
| **Data Source** | Mock/static data | Real-time X API |
| **Display** | Individual cards | Single shared container |
| **Dividers** | No dividers | Thin borders between tweets |
| **Fetching** | Static build-time only | Server-side ISR |
| **Updates** | Never (static) | Every 1 hour (configurable) |
| **Performance** | Fast (no API) | Fast (server-cached) |

## Next Steps

1. ✅ Copy your X API Bearer Token
2. ✅ Add it to `.env.local`
3. ✅ Run `npm run dev`
4. ✅ Check homepage for "Recent on X" section
5. ✅ Test links open your actual tweets
6. ✅ Deploy to production with environment variable set

## Support

If you encounter issues:
1. Check X Developer Portal for active API access
2. Verify token in `.env.local`
3. Review console logs for error messages
4. Check that the API route exists at `/api/tweets`
5. Ensure Next.js version is 16.2.12 or higher
