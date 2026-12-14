import { ArrowUpRightIcon, ClockIcon } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Article } from "@/types";

type ArticleCardProps = {
  article: Article;
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Card className="group h-full rounded-2xl shadow-sm transition-shadow hover:shadow-md">
      <CardHeader>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <ClockIcon className="size-3" aria-hidden="true" />
            {article.readingTime}
          </span>
        </div>
        <CardTitle className="text-lg leading-snug">
          <Link
            href={`/articles/${article.slug}`}
            className="transition-colors hover:text-accent"
          >
            {article.title}
          </Link>
        </CardTitle>
        <CardDescription className="line-clamp-3 leading-relaxed">
          {article.description}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <ul className="flex flex-wrap gap-2" aria-label="Article tags">
          {article.tags.map((tag) => (
            <li key={tag}>
              <Badge variant="outline">{tag}</Badge>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="mt-auto border-t-0 bg-transparent pt-0">
        <Link
          href={`/articles/${article.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:underline underline-offset-4"
        >
          Read article
          <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
        </Link>
      </CardFooter>
    </Card>
  );
}
