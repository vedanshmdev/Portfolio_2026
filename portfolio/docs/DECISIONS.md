# Architecture Decisions

---

## 2026-08-02

### Decision

Use Next.js App Router.

### Reason

Modern architecture.
Better Server Components support.
Excellent SEO.

---

## 2026-08-02

### Decision

Use MDX for content.

### Reason

Version controlled.

Easy to maintain.

Perfect for developers.

---

## 2026-08-02

### Decision

Use static content instead of a CMS.

### Reason

Simpler.

Faster.

Lower maintenance.

No authentication required.

---

## 2026-08-02

### Decision

Use TypeScript for all data files.

### Reason

Type safety.

Better editor support.

Reusable types.

---

## 2026-08-02

### Decision

Keep the portfolio mostly static.

### Reason

Excellent SEO.

Fast loading.

Minimal backend.

Lower hosting cost.

Future AI features can be added without changing the core architecture.
---

## 2026-12-14

### Decision

Remove TinaCMS (`/admin`, `tina/`, `tinacms` deps).

### Reason

Contradicts the static-content decision and the "not a CMS" non-goal.
The integration never compiled against the installed version.

---

## 2026-12-14

### Decision

Use Newsreader (body) and Instrument Serif (headings) instead of Geist.

### Reason

Editorial, typography-first look that matches the calm, content-first goal.

---

## 2026-12-15

### Decision

Return to Geist for body and UI text, with Geist Mono for labels. Keep Instrument Serif, but only for display headings. Replaces the 2026-12-14 Newsreader decision.

### Reason

A serif body made the site read like a blog, not a product. Geist is cleaner at small UI sizes. The serif stays as the one distinctive accent, used for page and section titles.

---

## 2026-12-15

### Decision

Neutral grey palette with a single blue accent, and a small elevation scale (`surface`, `raised`, `float`, `button`) instead of borders alone.

### Reason

Soft layered shadows and one accent colour give depth without visual noise.

---

## 2026-12-16

### Decision

Redesign around an "engineering datasheet" identity: IBM Plex Sans and Mono, warm paper and ink, hairline rules, numbered sections, spec tables, figure captions and a single signal-orange accent. Replaces the Geist + Instrument Serif look, the blue accent and the elevation/shadow system from 2026-12-15.

### Reason

The owner felt the site still read as an AI-generated template. The serif-display + mono-eyebrow + dot-grid look, status pill, stats strip and identical section formula are the default output of AI site builders. A datasheet gives the site an identity tied to the owner's backend-engineering work and a consistent structural grammar.

