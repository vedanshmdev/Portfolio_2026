import { ClockIcon } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import type { Article } from "@/types";

type ArticleHeaderProps = {
  article: Article;
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export function ArticleHeader({ article }: ArticleHeaderProps) {
  return (
    <header className="space-y-6 border-b border-border/60 pb-10">
      <Link
        href="/articles"
        className="inline-flex text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
      >
        ← All articles
      </Link>

      <div className="space-y-4">
        <ul className="flex flex-wrap gap-2" aria-label="Article tags">
          {article.tags.map((tag) => (
            <li key={tag}>
              <Badge variant="outline">{tag}</Badge>
            </li>
          ))}
        </ul>

        <h1 className="text-4xl text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
          {article.title}
        </h1>

        <p className="max-w-prose text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {article.description}
        </p>

        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <ClockIcon className="size-3.5" aria-hidden="true" />
            {article.readingTime}
          </span>
        </div>
      </div>
    </header>
  );
}
