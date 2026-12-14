import type { Article } from "@/types";

import { articleCatalog } from "@/lib/articles/catalog";

/** Slugs that have a matching MDX file under `content/articles/`. */
export const articleSlugs = articleCatalog.map((article) => article.slug);

export function getAllArticles(): Article[] {
  return [...articleCatalog].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getLatestArticles(limit = 3): Article[] {
  return getAllArticles().slice(0, limit);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return getAllArticles().find((article) => article.slug === slug);
}
