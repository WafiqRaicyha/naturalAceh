"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useNewsContent } from "@/context/NewsContentContext";
import type { NewsArticle } from "@/data/newsData";
import { NewsDetailView } from "@/components/news/NewsDetailView";
import { Button } from "@/components/ui/Button";

export function NewsDetailClientLoader({
  slug,
  initialArticle,
}: {
  slug: string;
  initialArticle?: NewsArticle;
}) {
  const { language } = useLanguage();
  const { publishedArticles, isHydrated } = useNewsContent();

  const liveArticle = publishedArticles.find((a) => a.slug === slug);
  const article = isHydrated ? liveArticle : initialArticle;

  if (!article) {
    return (
      <section className="na-section min-h-[60vh] !pt-16">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
            404 • {language === "id" ? "ARTIKEL TIDAK TERSEDIA" : "ARTICLE NOT AVAILABLE"}
          </p>
          <h1 className="na-campaign-heading mt-3 text-4xl text-[var(--color-forest)] sm:text-5xl">
            {language === "id"
              ? "ARTIKEL TIDAK DITEMUKAN ATAU BELUM DIPUBLIKASIKAN."
              : "ARTICLE NOT FOUND OR NOT YET PUBLISHED."}
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-body)]">
            {language === "id"
              ? "Konten yang Anda tuju mungkin telah diarsipkan atau masih berada pada tahap draf internal."
              : "The requested story may have been archived or remains in internal draft review."}
          </p>
          <div className="mt-6">
            <Button href="/news" variant="primary">
              {language === "id" ? "Kembali ke News & Stories" : "Back to News & Stories"}
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return <NewsDetailView article={article} />;
}
