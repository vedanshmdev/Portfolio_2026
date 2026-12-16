import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticleCoverImage } from "@/components/articles/article-cover-image";
import { ArticleHeader } from "@/components/articles/article-header";
import { Container } from "@/components/common/container";
import { FadeIn } from "@/components/common/fade-in";
import { features } from "@/data/features";
import { profile } from "@/data/profile";
import { articleSlugs, getArticleBySlug } from "@/lib/articles";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articleSlugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {};
  }

  const url = `${profile.siteUrl}/articles/${article.slug}`;

  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.description,
      url,
      type: "article",
      publishedTime: article.date,
      tags: article.tags,
      images: article.coverImage
        ? [{ url: `${profile.siteUrl}${article.coverImage.src}` }]
        : undefined,
    },
    twitter: {
      card: article.coverImage ? "summary_large_image" : "summary",
      title: article.title,
      description: article.description,
    },
  };
}

function ArticleJsonLd({ article }: { article: NonNullable<ReturnType<typeof getArticleBySlug>> }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    author: {
      "@type": "Person",
      name: profile.name,
      url: profile.siteUrl,
    },
    url: `${profile.siteUrl}/articles/${article.slug}`,
    keywords: article.tags.join(", "),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article || !features.articles) {
    notFound();
  }

  const { default: Content } = await import(
    `@content/articles/${slug}.mdx`
  );

  return (
    <>
      <ArticleJsonLd article={article} />
      <main id="main-content">
        <Container narrow className="py-14 sm:py-16 lg:py-20">
          <FadeIn>
            <article>
              <ArticleHeader article={article} />

              {article.coverImage ? (
                <ArticleCoverImage
                  src={article.coverImage.src}
                  alt={article.coverImage.alt}
                  caption={article.coverImage.caption}
                  priority
                />
              ) : null}

              <div className="article-body pt-4">
                <Content />
              </div>
            </article>
          </FadeIn>
        </Container>
      </main>
    </>
  );
}
