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
