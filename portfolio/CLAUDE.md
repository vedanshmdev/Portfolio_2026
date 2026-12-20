@AGENTS.md

# Portfolio 2026

Personal portfolio for Vedansh Mishra (software engineer, Bengaluru). Meant to feel like a polished product, not a digital resume. Content matters more than effects.

Specs live in `docs/` (PROJECT, PRODUCT, ARCHITECTURE, DESIGN, DECISIONS, ROADMAP). They describe the *target*; the code is currently a subset (see "Status").

## Stack

- Next.js 16.2 (App Router, Turbopack), React 19.2, TypeScript strict
- Tailwind CSS v4 (CSS-first config in `src/app/globals.css`, no tailwind.config), shadcn/ui `base-nova` style on **Base UI** (`@base-ui/react`, not Radix — use `render={<Link/>} nativeButton={false}` instead of `asChild`)
- MDX via `@next/mdx` (`next.config.ts`), components mapped in `src/mdx-components.tsx`
- `framer-motion` (via `FadeIn`), `next-themes` (class strategy, system default), `lucide-react`
- Fonts: Space Grotesk (`font-heading`, headings and `.text-title`), Inter (`font-sans`, body) and JetBrains Mono (`font-mono`, data: dates, figures, stacks, labels). No serif.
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
src/app/            routes: / , /experience, /projects, /articles, /projects/[slug] (case studies), /articles/[slug]  (empty placeholder folders exist for contact, notes, now, reading, uses)
src/components/
  ui/               shadcn primitives (badge, button, card, separator, sheet)
  layout/           navbar, footer, site-shell
  sections/         home page sections
  cards/            project-entry, project-visual, timeline-row, experience-specs, article-row
  articles/         article header, cover image, callout
  common/           container, fade-in, doc-section, section-header, page-header, spec-list, figure-caption,
                    project-links, copy-email-button, local-time, theme-toggle, rate-limiter-demo
  providers/        theme-provider, motion-provider (MotionConfig reducedMotion="user")
src/data/           typed static data: profile, projects, experience, education, socials, navigation, now, articles
src/lib/            articles/ (catalog + getters), site-url.ts, build-info.ts (build date + commit SHA), format.ts (dates/periods), tokens/, utils.ts (cn)
src/types/index.ts  all shared types
content/articles/   MDX article bodies
public/             project screenshots, resume.pdf, images/articles/
tasks/              task briefs (001-design-system.md)
```

Path aliases: `@/*` -> `src/*`, `@content/*` -> `content/*`.

## How content works

- **Projects / experience / profile / socials / nav / now**: edit the typed arrays in `src/data/*.ts`.
- **Articles**: add `content/articles/{slug}.mdx` AND append metadata to `articleCatalog` in `src/lib/articles/catalog.ts` (slug must match). Frontmatter is *not* used; the catalog is the source of truth. `[slug]` page is statically generated with `dynamicParams = false`. Import `Callout` from `@/components/articles/callout` at the top of an MDX file to use it. See `docs/CONTENT_GUIDELINES.md`.
- Home page (`src/app/page.tsx`) composes: Hero (name, spec table, and "Fig. 1" = `RateLimiterDemo`, an interactive client-side token-bucket demo), then numbered sections 01 Selected work, 02 Experience (+ education), 03 About, 04 Writing, 05 Contact. Inner pages each have their own `layout.tsx` that wraps Navbar/Footer (the home page includes them directly).
- **Projects**: each entry in `src/data/projects.ts` has a `kind` (shown as "Type"), a short `imageCaption` (figure caption), a `tagline` and optional `caseStudy` (overview, highlights, stats). The first `caseStudy.stats` item is shown as the entry's "Key figure". Experience entries have an optional `keyFigure`. Projects with a `caseStudy` get a page at `/projects/[slug]` automatically; `featured: true` shows them on the home page. Case-study copy is drafted from the resume, READMEs and screenshots; keep it factual. `imageFit: "contain"` is for diagrams (ctx-handover, `public/ctx-handover-flow.png`, whose `imageGradient` matches the image background so there are no seams); screenshots use cover, with optional `imagePosition` (e.g. RateLab `"left top"`).
- Layout is full-bleed: sections span the viewport and `Container` caps content at `--max-width-content` (72rem); prose is 46rem. Tune both in `globals.css`.

## Conventions

**Architecture**
- Server Components by default; `"use client"` only when needed (navbar, theme toggle, fade-in, rate-limiter-demo, local-time, copy-email-button).
- Keep pages thin. Business logic in `src/lib`; shared UI in `src/components`; static content in `content/`; static data in `src/data/`.
- Prefer composition over big components; no duplicated code.

**Code style**
- TypeScript everywhere, never `any`. Named exports (pages/layouts use default as Next requires).
- Components under ~250 lines; extract reusables. Self-documenting code, minimal comments. Prefer async/await. Follow ESLint.

**Next.js**
- App Router, Metadata API, `next/image`, `next/link`, lazy-load heavy components, optimize images.

**Design**
- Minimal, typography first, generous whitespace, subtle animation (150–250ms, no bounce/overshoot/big scaling), no gratuitous gradients, Lucide icons (socials are text links, no brand icons), mobile first.
- **Design language: tech / futuristic** (replaced the earlier "engineering datasheet" look on 2026-12-20; the pre-redesign state is saved at git ref `refs/checkpoints/pre-redesign`). Rounded panels (radius tokens 4-24px) with hairline borders that glow cyan on hover (`glow-accent`), a cyan glow behind the hero, `TerminalPanel` window chrome, "01." mono section numbers, ▹ bullets, cyan tech chips, `text-gradient` on a word or two of display text. Still no background grids (the owner rejected them).
- Tokens are oklch CSS variables in `globals.css` (light + dark). Cool slate background (light) / dark navy #0F172A (dark), ink foreground, one signal-cyan `accent` (#22D3EE dark, cyan-600 light) used for links, marks, data highlights (section numbers, periods, key figures, stack chips, "Fig. N") and the primary button, never for paragraphs. `border-border` = hairlines, `border-rule` = solid section rules.
- Building blocks: `DocSection` (numbered home section) = `SectionHeader` ("01. Title" with a hairline to the edge, optional intro + link) + content. `TerminalPanel` (rounded panel with a window bar, used for the hero specs). `SpecList` for any key/value data (`mono` for data values). `FigureCaption` under every image/figure. `PageHeader` at the top of inner pages (title, description, optional mono meta line). `TimelineRow` for career/education. Utilities: `.text-title` (large medium-weight titles), `.link-underline` (hairline underline, accent on hover).
- Grid: 12 columns at `lg`; labels/dates/section titles take 3 columns, content takes 9 (`lg:col-start-4`). Project entries are 5 (specs) / 7 (figure). Keep this alignment when adding sections.
- Accessibility is required: semantic HTML, visible focus, `aria-*`, reduced-motion support. `FadeIn` must always render the motion element (reduced motion is handled by `MotionProvider`); a `<noscript>` style in `layout.tsx` un-hides `[data-fade-in]` content without JS. Never branch on `useReducedMotion` to render a different element: it leaves the server-rendered `opacity:0` in place.
- Widths: content `max-w-content` (72rem), prose `max-w-prose` (46rem).

**Workflow**
- For non-trivial changes, state the approach (architecture, reusable pieces, trade-offs) briefly before coding. Ask when requirements are ambiguous.
- Don't touch unrelated files. Prefer small incremental changes.

## Status (what's built vs. planned)

Removed: TinaCMS / `/admin` (conflicted with the static-content decision) and the X-feed code (`/api/tweets`, tweet ticker, "Recent on X" and "Current Focus" home sections). The X API is pay-per-use and the owner chose not to use it; X is only a social link. The files are in git history if ever needed.

Built: home, `/experience` (with education), `/projects` + case studies for ctx-handover, RateLab, GitHubfolio, `/articles` ("Writing") + article pages with JSON-LD/OG metadata, theme toggle, mobile sheet nav, copy-email button, live IST clock, build revision in the footer, Ctrl/⌘+K `CommandPalette` (navbar), `ScrollProgress` bar (navbar), cursor spotlight (`SpotlightTracker` in the root layout + `data-spotlight` on a surface), `TypedText` hero line, OG/Twitter image (`src/app/opengraph-image.tsx`), home "03 Activity" section (`GithubActivitySection`, data from `src/lib/github.ts`: contribution calendar via github-contributions-api.jogruber.de + GitHub REST, fetched with `next.revalidate` 1h so `/` is ISR; optional `GITHUB_TOKEN`).

Visual QA: screenshots via puppeteer-core with reduced motion and a slow scroll (so `whileInView` reveals fire), checked at 1440px (light + dark) and 390px for horizontal overflow.

Planned in docs but **not built**: `/contact`, `/now`, notes, reading, uses, sitemap/robots, analytics, AI chat, guestbook, terminal mode.

## Known issues / gotchas

`tsc`, `eslint` and `next build` are all clean as of 2026-12-15.

- `profile.siteUrl` comes from `src/lib/site-url.ts`: `NEXT_PUBLIC_SITE_URL` -> `VERCEL_PROJECT_PRODUCTION_URL` -> `http://localhost:3000`. **Set `NEXT_PUBLIC_SITE_URL` in Vercel if using a custom domain**, otherwise canonical/OG/JSON-LD use the `*.vercel.app` host (or localhost if built elsewhere).
- `.env.local` still contains an `X_API_TOKEN` that nothing reads any more; the owner should delete the line and revoke the token in the X developer console.
- `public/ctx-bridge1.png` (README screenshot) is unused; `public/rateLab.png` and `public/ctx-handover-flow.png` were retouched (stray UI controls painted out).
- `next build` fails with ENOTEMPTY/EPERM on `.next/` while `next dev` or `next start` is running on Windows; stop it or retry.
- Placeholder-quality copy: `now.ts` and the four sample articles are generic (articles are intentionally kept as samples). `profile.about`, experience and projects come from the resume (Dec 2026). Backend focus in `headline`/`role` is intentional (the owner enjoys backend systems).
- Articles are on hold: `features.articles` in `src/data/features.ts` is `false`, which hides the Writing nav item and home section and makes `/articles` routes 404. Flip it to `true` once real articles replace the samples. Navbar "Contact" goes to `/#contact` (the home Contact section), not `mailto:`, because mailto does nothing without a mail app.
- Contact is email only (CTA on the home page). `/contact` and `/now` are empty folders, so nothing links to them; add links when those pages are built.
- `next.config.ts` pins `turbopack.root` because a stray `package-lock.json` exists in the user's home folder.
- `.env.local` is git-ignored; never print or commit it. `.env.example` is un-ignored and safe to commit.
- Git: repo root is `Portfolio_2026/` (one level above this folder), branch `main`, remote `origin` = github.com/vedanshmdev/Portfolio_2026.
