import { ArticleRow } from "@/components/cards/article-row";
import { DocSection } from "@/components/common/doc-section";
import { latestArticles } from "@/data/articles";

export function LatestArticlesSection() {
  return (
    <DocSection
      id="latest-articles-heading"
      number="04"
      title="Writing"
      href="/articles"
      linkLabel="All articles"
    >
      <ul className="-mt-6 divide-y divide-border border-b border-border">
        {latestArticles.map((article) => (
          <li key={article.slug}>
            <ArticleRow article={article} />
          </li>
        ))}
      </ul>
    </DocSection>
  );
}
