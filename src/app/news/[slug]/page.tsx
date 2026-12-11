import type { Metadata } from "next";
import React from "react";
import { notFound } from "next/navigation";
import {
  ALL_NEWS_ARTICLES,
  PUBLISHED_NEWS_ARTICLES,
  getPublishedArticleBySlug,
} from "@/data/newsData";
import { NewsDetailClientLoader } from "@/components/news/NewsDetailClientLoader";

export function generateStaticParams() {
  return PUBLISHED_NEWS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getPublishedArticleBySlug(slug);
  if (!article) {
    return { title: "News & Stories — Natural Aceh" };
  }

  return {
    title: `${article.title.en} — News & Stories | Natural Aceh`,
    description: article.summary.id,
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const seeded = ALL_NEWS_ARTICLES.find((a) => a.slug === slug);

  // Explicitly block known internal non-published seeded slugs at the server boundary
  if (seeded && seeded.status !== "published") {
    notFound();
  }

  return (
    <NewsDetailClientLoader
      slug={slug}
      initialArticle={seeded?.status === "published" ? seeded : undefined}
    />
  );
}
