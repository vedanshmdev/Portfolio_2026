import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { formatDate } from "@/lib/format";
import type { Article } from "@/types";

type ArticleRowProps = {
  article: Article;
};

/** One article as a table row: date, title and summary, length. */
export function ArticleRow({ article }: ArticleRowProps) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group grid gap-2 py-6 lg:grid-cols-12 lg:gap-10"
    >
      <time
        dateTime={article.date}
        className="font-mono text-[0.8125rem] text-muted-foreground tabular-nums lg:col-span-3 lg:pt-0.5"
      >
        {formatDate(article.date)}
      </time>
      <div className="space-y-1.5 lg:col-span-7">
        <h3 className="font-medium tracking-tight decoration-accent decoration-2 underline-offset-[0.25em] group-hover:underline">
          {article.title}
        </h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {article.description}
        </p>
      </div>
      <p className="flex items-start justify-between gap-4 font-mono text-[0.8125rem] text-muted-foreground lg:col-span-2 lg:pt-0.5">
        {article.readingTime}
        <ArrowRightIcon
          className="hidden size-4 text-subtle transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:text-foreground lg:block"
          aria-hidden="true"
        />
      </p>
    </Link>
  );
}
