import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticleRow } from "@/components/cards/article-row";
import { Container } from "@/components/common/container";
import { FadeIn } from "@/components/common/fade-in";
import { PageHeader } from "@/components/common/page-header";
import { getAllArticles } from "@/lib/articles";
import { features } from "@/data/features";
import { profile } from "@/data/profile";

const description =
  "Long-form writing on backend systems, architecture, and building reliable software.";

export const metadata: Metadata = {
  title: "Writing",
  description,
  alternates: {
    canonical: `${profile.siteUrl}/articles`,
  },
  openGraph: {
    title: `Writing — ${profile.name}`,
    description,
    url: `${profile.siteUrl}/articles`,
    type: "website",
  },
};

export default function ArticlesPage() {
  if (!features.articles) {
    notFound();
  }

  const articles = getAllArticles();

  return (
    <main id="main-content">
      <Container className="pt-10 pb-20 sm:pt-14 sm:pb-28">
        <PageHeader
          title="Writing"
          description="Deep dives on production systems, trade-offs learned in the field, and notes on building reliable software."
          meta={`${articles.length} articles`}
        />

        <FadeIn className="mt-14 sm:mt-20">
          <div
            className="hidden grid-cols-12 gap-10 border-t border-rule pt-3 pb-1 font-mono text-xs text-muted-foreground lg:grid"
            aria-hidden="true"
          >
            <span className="col-span-3">Published</span>
            <span className="col-span-7">Title</span>
            <span className="col-span-2">Length</span>
          </div>
          <ul className="divide-y divide-border border-y border-border max-lg:border-t-rule">
            {articles.map((article) => (
              <li key={article.slug}>
                <ArticleRow article={article} />
              </li>
            ))}
          </ul>
        </FadeIn>
      </Container>
    </main>
  );
}
