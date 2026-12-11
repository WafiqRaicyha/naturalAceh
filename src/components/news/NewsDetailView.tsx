"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  ShieldCheck,
  User,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useNewsContent } from "@/context/NewsContentContext";
import {
  formatArticleDate,
  getNewsCategoryMeta,
  type NewsArticle,
} from "@/data/newsData";
import { PROGRAMS_DATA } from "@/data/programsData";
import { pickText } from "@/data/mockData";
import { Breadcrumb } from "@/components/Breadcrumb";
import { SdgBadge } from "@/components/ui/SdgBadge";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { Button } from "@/components/ui/Button";

export function NewsDetailView({ article }: { article: NewsArticle }) {
  const { language } = useLanguage();
  const { publishedArticles } = useNewsContent();
  const catMeta = getNewsCategoryMeta(article.category);

  const linkedPrograms = PROGRAMS_DATA.filter((p) =>
    article.relatedPrograms.includes(p.slug)
  );

  const relatedArticles = publishedArticles.filter(
    (other) => other.id !== article.id
  )
    .sort((a, b) => {
      const aMatch =
        a.category === article.category ||
        a.relatedSdgs.some((s) => article.relatedSdgs.includes(s))
          ? 1
          : 0;
      const bMatch =
        b.category === article.category ||
        b.relatedSdgs.some((s) => article.relatedSdgs.includes(s))
          ? 1
          : 0;
      return bMatch - aMatch;
    })
    .slice(0, 3);

  return (
    <article>
      {/* 1. Article Header & Metadata */}
      <section
        aria-labelledby="article-detail-heading"
        className="na-section !pt-10 !pb-10 lg:!pt-14 lg:!pb-12"
      >
        <Breadcrumb
          items={[
            { label: { id: "Beranda", en: "Home" }, href: "/" },
            {
              label: { id: "Berita & Cerita", en: "News & Stories" },
              href: "/news",
            },
            { label: article.title, href: `/news/${article.slug}` },
          ]}
        />

        <div className="mt-7 max-w-3xl">
          <span
            className="inline-block border-b-2 pb-1 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-forest)]"
            style={{ borderBottomColor: catMeta.accentColor }}
          >
            {pickText(catMeta.label, language)}
          </span>

          <h1
            id="article-detail-heading"
            className="mt-4 text-3xl font-bold leading-[1.15] tracking-[-0.015em] text-[var(--color-forest)] sm:text-4xl lg:text-[44px]"
          >
            {pickText(article.title, language)}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[var(--color-text-body)] sm:text-lg">
            {pickText(article.summary, language)}
          </p>

          {/* Author, Published Date, Optional Updated Date & Reading Time */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[var(--color-border-subtle)] py-3.5 text-xs text-[var(--color-text-muted)] na-tabular sm:text-sm">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--color-forest)]">
              <User aria-hidden="true" className="h-4 w-4 text-[var(--color-forest-hover)]" />
              <span>{pickText(article.author, language)}</span>
            </span>

            <span className="inline-flex items-center gap-1.5">
              <Calendar aria-hidden="true" className="h-4 w-4" />
              <time dateTime={article.publishedAt}>
                {formatArticleDate(article.publishedAt, language)}
              </time>
            </span>

            {article.updatedAt && (
              <span className="font-medium text-[var(--color-ocean)]">
                {language === "id" ? "Diperbarui pada " : "Updated on "}
                <time dateTime={article.updatedAt}>
                  {formatArticleDate(article.updatedAt, language)}
                </time>
              </span>
            )}

            <span className="inline-flex items-center gap-1.5">
              <Clock aria-hidden="true" className="h-4 w-4" />
              <span>{pickText(article.readTime, language)}</span>
            </span>
          </div>

          {/* Events Category Callout Strip */}
          {article.category === "events" && article.eventDate && (
            <div className="mt-5 grid grid-cols-1 gap-4 rounded-[2px] border border-[var(--color-forest)]/25 bg-[var(--color-surface-white)] p-5 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                  {language === "id" ? "Jadwal Kegiatan" : "Event Schedule"}
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-[var(--color-forest)] na-tabular">
                  <Calendar aria-hidden="true" className="h-4 w-4 text-[var(--color-ocean)]" />
                  <span>{pickText(article.eventDate, language)}</span>
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                  {language === "id"
                    ? "Wilayah Administratif"
                    : "Administrative Region"}
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-[var(--color-forest)]">
                  <MapPin aria-hidden="true" className="h-4 w-4 text-[var(--color-ocean)]" />
                  <span>{pickText(article.location, language)}</span>
                </p>
              </div>
            </div>
          )}
        </div>

        {/* 2. Hero Media + Caption (14px) & Photographer Credit */}
        <figure className="mt-8 overflow-hidden rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)]">
          <div
            className="aspect-[16/9] w-full overflow-hidden border-b-2 bg-[var(--color-surface-sand)]"
            style={{ borderBottomColor: catMeta.accentColor }}
          >
            <img
              src={article.heroImage}
              alt={pickText(article.altText, language)}
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="flex flex-col gap-1 px-5 py-3.5 text-[14px] leading-snug text-[var(--color-text-muted)] sm:flex-row sm:items-center sm:justify-between">
            <span>{pickText(article.caption, language)}</span>
            <span className="text-xs font-medium">
              {pickText(article.photoCredit, language)}
            </span>
          </figcaption>
        </figure>
      </section>

      {/* 3. Long-Form Editorial Body (max-w-[660px], 16px-18px, line-height 1.65) */}
      <section className="na-section !pt-4 !pb-12">
        <div className="max-w-[660px] space-y-6 text-base leading-[1.65] text-[var(--color-text-body)] sm:text-[18px]">
          {article.body.map((paragraph, index) => (
            <p key={index}>{pickText(paragraph, language)}</p>
          ))}
        </div>

        {/* Stories of Change Informed Consent Ethics Notice */}
        {article.category === "stories" && (
          <div
            role="note"
            className="mt-8 flex max-w-[660px] items-start gap-3 rounded-[2px] border border-[var(--color-border-subtle)] border-l-4 border-l-[var(--color-forest)] bg-[var(--color-surface-white)] px-5 py-4 text-sm text-[var(--color-forest)]"
          >
            <ShieldCheck
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-forest)]"
            />
            <p className="leading-relaxed">
              {language === "id"
                ? "Cerita, kutipan, dan dokumentasi ini dipublikasikan dengan persetujuan narasumber (informed consent)."
                : "This story, its quotes, and accompanying documentation are published with the informed consent of the featured community members."}
            </p>
          </div>
        )}

        {/* Linked Programs & SDGs Badges */}
        <div className="mt-10 max-w-[660px] space-y-4 border-t border-[var(--color-border-subtle)] pt-6">
          {linkedPrograms.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                {language === "id" ? "Program Terkait" : "Related Programs"}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {linkedPrograms.map((prog) => (
                  <Link
                    key={prog.slug}
                    href={`/programs/${prog.slug}`}
                    className="inline-flex min-h-[34px] items-center rounded-[2px] border border-[var(--color-forest)]/30 bg-[var(--color-surface-white)] px-3 py-1 text-xs font-semibold text-[var(--color-forest)] transition-colors hover:border-[var(--color-ocean)] hover:text-[var(--color-ocean)]"
                  >
                    {pickText(prog.title, language)}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {article.relatedSdgs.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                {language === "id" ? "SDGs Terhubung" : "Connected SDGs"}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {article.relatedSdgs.map((sdgNum) => (
                  <Link
                    key={sdgNum}
                    href={`/sdgs/${sdgNum}`}
                    className="inline-flex rounded-[2px] transition-opacity hover:opacity-90"
                  >
                    <SdgBadge sdgNumber={sdgNum} showName size="md" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <SectionDivider variant="line" />

      {/* 4. Related Articles (2–3 Cards) */}
      <section aria-labelledby="related-articles-heading" className="na-section">
        <h2
          id="related-articles-heading"
          className="text-2xl font-bold leading-[1.15] text-[var(--color-forest)] sm:text-3xl"
        >
          {language === "id"
            ? "Artikel & Cerita Terkait Lainnya"
            : "More Related Articles & Stories"}
        </h2>

        <ul
          role="list"
          className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {relatedArticles.map((other) => {
            const otherCat = getNewsCategoryMeta(other.category);
            return (
              <li
                key={other.id}
                className="flex flex-col rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-5"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span
                    className="border-b-2 pb-0.5 font-semibold uppercase tracking-wider text-[var(--color-forest)]"
                    style={{ borderBottomColor: otherCat.accentColor }}
                  >
                    {pickText(otherCat.label, language)}
                  </span>
                  <time
                    dateTime={other.publishedAt}
                    className="text-[var(--color-text-muted)] na-tabular"
                  >
                    {formatArticleDate(other.publishedAt, language)}
                  </time>
                </div>

                <h3 className="mt-3 text-base font-semibold leading-snug text-[var(--color-forest)]">
                  <Link
                    href={`/news/${other.slug}`}
                    className="underline-offset-4 hover:text-[var(--color-ocean)] hover:underline"
                  >
                    {pickText(other.title, language)}
                  </Link>
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-text-body)]">
                  {pickText(other.summary, language)}
                </p>

                <Link
                  href={`/news/${other.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-ocean)] hover:text-[var(--color-forest)]"
                >
                  <span>{language === "id" ? "Baca Artikel" : "Read Article"}</span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-8">
          <Button href="/news" variant="tertiary">
            {language === "id"
              ? "Kembali ke Semua Berita & Cerita"
              : "Back to All News & Stories"}
          </Button>
        </div>
      </section>
    </article>
  );
}
