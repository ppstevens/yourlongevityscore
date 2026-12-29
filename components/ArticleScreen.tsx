import Link from "next/link";
import type { ReactNode } from "react";
import { getArticle, readArticleMarkdown, readingMinutes } from "@/lib/articles";
import { Markdown } from "@/lib/markdown";
import { SITE_URL } from "@/lib/site";
import RelatedGuides from "@/components/RelatedGuides";

export default function ArticleScreen({
  slug,
  cta,
}: {
  slug: string;
  cta?: ReactNode;
}) {
  const article = getArticle(slug);
  const markdown = readArticleMarkdown(article.file);
  const minutes = readingMinutes(markdown);
  const publishedLabel = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${article.published}T00:00:00Z`));
  const url = `${SITE_URL}/${article.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.published,
    dateModified: article.published,
    mainEntityOfPage: url,
    author: {
      "@type": "Organization",
      name: "Your Longevity Score",
      url: `${SITE_URL}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: "Your Longevity Score",
      url: SITE_URL,
    },
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-emerald-50 px-6 py-12 md:py-16">
      <article className="mx-auto max-w-3xl">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <p className="mb-4 text-sm text-gray-500">
          <Link href="/articles" className="font-medium text-emerald-800 underline underline-offset-2">
            Guides
          </Link>
          <span aria-hidden="true"> / </span>
          <span>{article.title}</span>
        </p>
        <h1 className="mb-4 text-4xl font-bold tracking-tighter text-gray-900 md:text-5xl">{article.title}</h1>
        <p className="mb-10 text-sm text-gray-500">
          By{" "}
          <Link href="/about" className="underline underline-offset-2">
            Your Longevity Score editors
          </Link>
          {" · "}
          <time dateTime={article.published}>{publishedLabel}</time>
          {" · "}
          {minutes} min read
        </p>
        {cta}
        <Markdown source={markdown} />
        <RelatedGuides links={article.related} />
        <p className="mt-10 text-center">
          <Link
            href="/"
            className="inline-block rounded-2xl border border-gray-300 px-8 py-3 text-gray-700 transition hover:bg-white"
          >
            ← Longevity Score Calculator
          </Link>
        </p>
      </article>
    </div>
  );
}
