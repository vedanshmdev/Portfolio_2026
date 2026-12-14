import type { Metadata } from "next";

import { ArticleCard } from "@/components/cards/article-card";
import { Container } from "@/components/common/container";
import { FadeIn } from "@/components/common/fade-in";
import { getAllArticles } from "@/lib/articles";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Articles",
  description:
    "Long-form writing on backend systems, architecture, and building reliable software.",
  alternates: {
    canonical: `${profile.siteUrl}/articles`,
  },
  openGraph: {
    title: `Articles — ${profile.name}`,
    description:
      "Long-form writing on backend systems, architecture, and building reliable software.",
    url: `${profile.siteUrl}/articles`,
    type: "website",
  },
};

export default function ArticlesPage() {
  const articles = getAllArticles();

  return (
    <main id="main-content">
      <Container className="py-16 sm:py-20 lg:py-24">
        <FadeIn className="mx-auto max-w-prose space-y-4 text-center sm:text-left">
          <p className="text-sm font-medium text-accent">Writing</p>
          <h1 className="text-4xl text-foreground sm:text-5xl">Articles</h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Deep dives on production systems, trade-offs I&apos;ve learned in
            the field, and notes I wish I had earlier in my career.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {articles.map((article, index) => (
            <FadeIn key={article.slug} delay={index * 0.06}>
              <ArticleCard article={article} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </main>
  );
}
