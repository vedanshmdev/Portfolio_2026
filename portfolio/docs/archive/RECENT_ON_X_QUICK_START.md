# Quick Start: Recent on X Section

> **Status:** the homepage "Recent on X" section currently renders a static link card to the X profile. The live-feed code (`src/app/api/tweets/route.ts`, `src/lib/tweets`, `src/components/cards/tweet-card.tsx`) is kept but not wired into the UI. Re-enable it by making `recent-on-x-section.tsx` an async server component that calls `fetchLatestTweetsFromX()`. Note the X API user-timeline endpoint requires `max_results` of at least 5 and may need a paid API tier.

## 🚀 One Step Setup

### Step 1: Get Your X API Token (2 minutes)

1. Go to: https://developer.x.com/en/portal/dashboard
2. Sign in with **@vedanshmdev**
3. Click **"Keys and tokens"** tab
4. Under **"Bearer Token"**, click **"Generate"**
5. Copy the token (looks like: `AAAA...xxxxxxxxxxxxx`)

### Step 2: Add Token to .env.local (1 minute)

Open `.env.local` in your project root and update:

```env
X_API_TOKEN=PASTE_YOUR_TOKEN_HERE
```

Replace `PASTE_YOUR_TOKEN_HERE` with the token from Step 1.

### Step 3: Run & Test (1 minute)

```bash
npm run dev
```

Visit: http://localhost:3000

Scroll down to see "Recent on X" section with your 3 latest tweets!

---

## ✅ What You Should See

- **Section Title**: "Recent on X"
- **Subtitle**: "Thoughts, things I'm learning, and things I'm building."
- **Single Container** with 3 tweets inside
- **Each Tweet Shows**:
  - 𝕏 icon and @vedanshmdev handle
  - Relative date (e.g., "2d", "5d")
  - Your tweet text
  - "View on X ↗" link

---

## 🔧 For Production

When deploying to production (Vercel, Netlify, etc.):

1. Add `X_API_TOKEN` to your hosting platform's environment variables
2. Use the same token value
3. Deploy normally
4. Section will automatically pull your latest tweets

---

## 📱 Responsive Design

- ✅ Desktop: Single container, full width
- ✅ Tablet: Adapts to container width  
- ✅ Mobile: Stacks naturally, proper padding
- ✅ No horizontal scrolling
- ✅ Clickable on all devices

---

## 🎨 Design Features

- Matches your portfolio aesthetic
- Subtle dividers between tweets (not separate cards)
- Minimal, editorial style
- Hover effects on tweets
- Links open in new tab
- No auto-scrolling or animations

---

## ❌ If Section Doesn't Show

**Most Common Cause**: Missing X API Token

**Solution**:
1. Double-check `.env.local` has your token
2. Verify token is active in X Developer Portal
3. Restart dev server: `npm run dev`
4. Clear browser cache if needed

**Still not working?** See `docs/RECENT_ON_X_SETUP.md` for troubleshooting.

---

## 🔒 Security Notes

✅ Token stored in `.env.local` (not in git)  
✅ Token never exposed to client  
✅ Server-side fetching only  
✅ Safe for production deployment  

⚠️ **Important**: Keep your X API token secret!

---

## 📚 Want More Details?

- `docs/RECENT_ON_X_SETUP.md` - Full setup guide
- `docs/RECENT_ON_X_IMPLEMENTATION.md` - What changed
- `src/app/api/tweets/route.ts` - API code
- `src/components/sections/recent-on-x-section.tsx` - Component code

---

**That's it!** Your "Recent on X" section is now live with your real tweets. 🎉
