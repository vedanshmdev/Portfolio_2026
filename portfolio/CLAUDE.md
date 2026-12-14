@AGENTS.md

# Portfolio 2026

Personal portfolio for Vedansh Mishra (software engineer, Bengaluru). Meant to feel like a polished product, not a digital resume. Content matters more than effects.

Specs live in `docs/` (PROJECT, PRODUCT, ARCHITECTURE, DESIGN, DECISIONS, ROADMAP). They describe the *target*; the code is currently a subset (see "Status").

## Stack

- Next.js 16.2 (App Router, Turbopack), React 19.2, TypeScript strict
- Tailwind CSS v4 (CSS-first config in `src/app/globals.css`, no tailwind.config), shadcn/ui `base-nova` style on **Base UI** (`@base-ui/react`, not Radix — use `render={<Link/>} nativeButton={false}` instead of `asChild`)
- MDX via `@next/mdx` (`next.config.ts`), components mapped in `src/mdx-components.tsx`
- `framer-motion` (via `FadeIn`), `next-themes` (class strategy, system default), `lucide-react`
- Fonts: Newsreader (body, `font-sans`), Instrument Serif (headings, `font-heading`), JetBrains Mono (`font-mono`)
- Deploy target: Vercel. Windows dev machine.

Next.js 16 differs from older versions — check `node_modules/next/dist/docs/` before using unfamiliar APIs (see AGENTS.md).

## Commands

```
npm run dev     # next dev
npm run build   # next build
npm run lint    # eslint (flat config, next core-web-vitals + typescript)
npx tsc --noEmit
```

No test suite.

## Layout

```
src/app/            routes: / , /experience, /projects, /articles, /articles/[slug]  (empty placeholder folders exist for contact, notes, now, reading, uses)
src/components/
  ui/               shadcn primitives (badge, button, card, separator, sheet)
  layout/           navbar, footer, site-shell
  sections/         home page sections
  cards/            project-card, article-card, tweet-ticker
  articles/         article header, cover image, callout
  common/           container, fade-in, section-header, social-links, theme-toggle, brand-icons
  providers/        theme-provider
src/data/           typed static data: profile, projects, experience, education, socials, navigation, now, articles, tweets
src/lib/            articles/ (catalog + getters), tweets/, tokens/ (motion, layout), utils.ts (cn)
src/types/index.ts  all shared types
content/articles/   MDX article bodies
public/             project screenshots, resume.pdf, images/articles/
tasks/              task briefs (001-design-system.md)
```

Path aliases: `@/*` -> `src/*`, `@content/*` -> `content/*`.

## How content works

- **Projects / experience / profile / socials / nav / now**: edit the typed arrays in `src/data/*.ts`.
- **Articles**: add `content/articles/{slug}.mdx` AND append metadata to `articleCatalog` in `src/lib/articles/catalog.ts` (slug must match). Frontmatter is *not* used; the catalog is the source of truth. `[slug]` page is statically generated with `dynamicParams = false`. Import `Callout` from `@/components/articles/callout` at the top of an MDX file to use it. See `docs/CONTENT_GUIDELINES.md`.
- Home page (`src/app/page.tsx`) composes: Hero, About, FeaturedProjects, LatestArticles, RecentOnX, CurrentFocus, ContactCta. Inner pages each have their own `layout.tsx` that wraps Navbar/Footer (the home page includes them directly).
- `SiteShell` caps the page width at `--site-width: 64rem` (md and up); tune it in `globals.css`.

## Conventions

**Architecture**
- Server Components by default; `"use client"` only when needed (navbar, theme toggle, fade-in, tweet-card).
- Keep pages thin. Business logic in `src/lib`; shared UI in `src/components`; static content in `content/`; static data in `src/data/`.
- Prefer composition over big components; no duplicated code.

**Code style**
- TypeScript everywhere, never `any`. Named exports (pages/layouts use default as Next requires).
- Components under ~250 lines; extract reusables. Self-documenting code, minimal comments. Prefer async/await. Follow ESLint.

**Next.js**
- App Router, Metadata API, `next/image`, `next/link`, lazy-load heavy components, optimize images.

**Design**
- Minimal, typography first, generous whitespace, subtle animation (150–250ms, no bounce/overshoot/big scaling), no gratuitous gradients, Lucide icons (brand marks in `brand-icons.tsx`), mobile first.
- Use semantic color tokens (`bg-background`, `text-muted-foreground`, `text-accent`…), never hardcoded colors. Tokens are oklch CSS variables in `globals.css`, light + dark.
- Accessibility is required: semantic HTML, visible focus, `aria-*`, reduced-motion support (already handled in `FadeIn` and globals).
- Widths: content `max-w-content` (80rem), prose `max-w-prose` (48rem).

**Workflow**
- For non-trivial changes, state the approach (architecture, reusable pieces, trade-offs) briefly before coding. Ask when requirements are ambiguous.
- Don't touch unrelated files. Prefer small incremental changes.

## Status (what's built vs. planned)

Removed: TinaCMS / `/admin` (conflicted with the static-content decision).

Built: home, `/experience`, `/projects` (list only), `/articles` + article pages with JSON-LD/OG metadata, theme toggle, mobile sheet nav.

Planned in docs but **not built**: `/contact`, `/now`, notes, reading, uses, per-project pages, search / command palette, reading progress, sitemap/robots, analytics, AI chat, guestbook, terminal mode.

## Known issues / gotchas

`tsc`, `eslint` and `next build` are all clean as of 2026-12-14.

- `profile.siteUrl` comes from `src/lib/site-url.ts`: `NEXT_PUBLIC_SITE_URL` -> `VERCEL_PROJECT_PRODUCTION_URL` -> `http://localhost:3000`. **Set `NEXT_PUBLIC_SITE_URL` in Vercel if using a custom domain**, otherwise canonical/OG/JSON-LD use the `*.vercel.app` host (or localhost if built elsewhere).
- **Recent on X**: `RecentOnXSection` (async server component) calls `getRecentTweets()` in `src/lib/tweets/index.ts`, which fetches the X API v2 directly with `next: { revalidate: 86400 }` (1 day), then falls back to `curatedTweets` in `src/data/tweets.ts`, then to a plain profile link card. `TweetTicker` is a client component: CSS bottom-to-top ticker (`.ticker-*` in `globals.css`), pauses on hover/focus and via a Pause button, static list under `prefers-reduced-motion` or with fewer than 3 posts. Env: `X_API_TOKEN` (bearer), optional `X_USER_ID` (skips one lookup). X API is **pay-per-use**; a 402 "credits depleted" response just triggers the fallback. A failed fetch during ISR can leave the fallback in place until the next daily revalidation or redeploy. Setup notes: `docs/RECENT_ON_X_SETUP.md` (older docs in `docs/archive/` are outdated).
- Placeholder-quality copy: `now.ts` and the four sample articles are generic (articles are intentionally kept as samples). `profile.about`, experience and projects come from the resume (Dec 2026). Backend focus in `headline`/`role` is intentional (the owner enjoys backend systems).
- Contact is a `mailto:` link only (navbar + CTA). `/contact` and `/now` are empty folders, so nothing links to them; add links when those pages are built.
- `next.config.ts` pins `turbopack.root` because a stray `package-lock.json` exists in the user's home folder.
- `.env.local` holds a real X token — never print or commit it. `.env.example` is un-ignored and safe to commit.
- Git: repo root is `Portfolio_2026/` (one level above this folder), one commit on `main`, remote `origin` = github.com/vedanshmdev/Portfolio_2026. Most work is uncommitted.
