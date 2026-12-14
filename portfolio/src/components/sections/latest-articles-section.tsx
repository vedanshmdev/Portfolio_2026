import Link from "next/link";

import { ArticleCard } from "@/components/cards/article-card";
import { Container } from "@/components/common/container";
import { FadeIn } from "@/components/common/fade-in";
import { SectionHeader } from "@/components/common/section-header";
import { Button } from "@/components/ui/button";
import { latestArticles } from "@/data/articles";

export function LatestArticlesSection() {
  return (
    <section
      aria-labelledby="latest-articles-heading"
      className="border-t border-border/60"
    >
      <Container className="py-20 sm:py-24">
        <SectionHeader
          title="Latest Articles"
          description="Long-form notes on backend systems, architecture, and the craft of building software."
          href="/articles"
          linkLabel="View all articles"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latestArticles.map((article, index) => (
            <FadeIn key={article.slug} delay={index * 0.08}>
              <ArticleCard article={article} />
            </FadeIn>
          ))}
        </div>

        <div className="mt-10 flex justify-center sm:hidden">
          <Button variant="outline" render={<Link href="/articles" />} nativeButton={false}>
            View all articles
          </Button>
        </div>
      </Container>
    </section>
  );
}
