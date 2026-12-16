import Link from "next/link";

import { SpecList } from "@/components/common/spec-list";
import { formatDate } from "@/lib/format";
import type { Article } from "@/types";

type ArticleHeaderProps = {
  article: Article;
};

export function ArticleHeader({ article }: ArticleHeaderProps) {
  return (
    <header className="pb-10">
      <div className="flex items-center justify-between border-b border-border pb-3 font-mono text-xs text-muted-foreground">
        <Link
          href="/articles"
          className="transition-colors hover:text-foreground"
        >
          ← Writing
        </Link>
        <span>Article</span>
      </div>

      <h1 className="text-title mt-10 text-4xl leading-[1.05] sm:mt-14 sm:text-5xl">
        {article.title}
      </h1>

      <p className="mt-5 text-lg text-muted-foreground sm:text-xl sm:leading-relaxed">
        {article.description}
      </p>

      <SpecList
        className="mt-8"
        labelWidth="sm"
        items={[
          {
            label: "Published",
            value: <time dateTime={article.date}>{formatDate(article.date)}</time>,
            mono: true,
          },
          { label: "Length", value: article.readingTime, mono: true },
          { label: "Topics", value: article.tags.join(", "), mono: true },
        ]}
      />
    </header>
  );
}
