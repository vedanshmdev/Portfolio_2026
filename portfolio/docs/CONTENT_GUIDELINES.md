# Content Guidelines

## Articles

1. Create `content/articles/{slug}.mdx` (no frontmatter; start with the body).
2. Add an entry to `articleCatalog` in `src/lib/articles/catalog.ts` with the same `slug`, plus `title`, `description`, `date` (ISO), `readingTime`, `tags`, and an optional `coverImage`.
3. Cover images go in `public/images/articles/`.
4. Use `##` for top-level sections (the page title is the `h1`). Import `Callout` from `@/components/articles/callout` at the top of the MDX file when needed.

## Projects

Add an entry to `src/data/projects.ts`. Screenshots go in `public/`. Set `featured: true` to show it on the home page.

## Experience, profile, socials, now

Edit the matching file in `src/data/`. Update `now.lastUpdated` whenever `src/data/now.ts` changes.

## Writing style

- Direct, concrete, first person.
- Prefer specifics (numbers, trade-offs, what went wrong) over generalities.
- Keep alt text meaningful; use empty alt only for decorative images.
