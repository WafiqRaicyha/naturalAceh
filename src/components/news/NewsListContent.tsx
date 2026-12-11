"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Calendar,
  Clock,
  Filter,
  MapPin,
  RotateCcw,
  Search,
  SearchX,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useNewsContent } from "@/context/NewsContentContext";
import {
  NEWS_CATEGORIES,
  formatArticleDate,
  getNewsCategoryMeta,
  type NewsCategoryKey,
} from "@/data/newsData";
import {
  PROGRAMS_DATA,
  PROGRAM_FILTERS_META,
  type SdgNumber,
} from "@/data/programsData";
import { pickText } from "@/data/mockData";
import { Breadcrumb } from "@/components/Breadcrumb";
import { SdgBadge } from "@/components/ui/SdgBadge";
import { Button } from "@/components/ui/Button";

const VALID_CATEGORIES: NewsCategoryKey[] = [
  "news",
  "stories",
  "events",
  "media-releases",
];

export function NewsListContent() {
  const { language } = useLanguage();
  const { publishedArticles } = useNewsContent();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | NewsCategoryKey
  >("all");
  const [selectedSdg, setSelectedSdg] = useState<string>("all");
  const [selectedProgram, setSelectedProgram] = useState<string>("all");

  useEffect(() => {
    const paramCat = searchParams.get("category");
    if (paramCat && VALID_CATEGORIES.includes(paramCat as NewsCategoryKey)) {
      setSelectedCategory(paramCat as NewsCategoryKey);
    }
  }, [searchParams]);

  const hasActiveFilters =
    query.trim() !== "" ||
    selectedCategory !== "all" ||
    selectedSdg !== "all" ||
    selectedProgram !== "all";

  const resetAllFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setSelectedSdg("all");
    setSelectedProgram("all");
  };

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();

    return publishedArticles.filter((article) => {
      if (
        selectedCategory !== "all" &&
        article.category !== selectedCategory
      ) {
        return false;
      }
      if (
        selectedSdg !== "all" &&
        !article.relatedSdgs.includes(Number(selectedSdg) as SdgNumber)
      ) {
        return false;
      }
      if (
        selectedProgram !== "all" &&
        !article.relatedPrograms.includes(selectedProgram)
      ) {
        return false;
      }
      if (q) {
        const haystack = [
          article.title.id,
          article.title.en,
          article.summary.id,
          article.summary.en,
          article.location.id,
          article.location.en,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [publishedArticles, query, selectedCategory, selectedSdg, selectedProgram]);

  const featuredArticle = !hasActiveFilters
    ? filteredArticles.find((a) => a.featured) ?? filteredArticles[0]
    : null;

  const gridArticles = featuredArticle
    ? filteredArticles.filter((a) => a.id !== featuredArticle.id)
    : filteredArticles;

  return (
    <section
      aria-labelledby="news-list-heading"
      className="na-section !pt-10 lg:!pt-14"
    >
      {/* 1. Breadcrumb & Header */}
      <Breadcrumb
        items={[
          { label: { id: "Beranda", en: "Home" }, href: "/" },
          { label: { id: "Berita & Cerita", en: "News & Stories" }, href: "/news" },
        ]}
      />

      <div className="mt-7 max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-forest-hover)]">
          {language === "id"
            ? "NEWS & STORIES • DOKUMENTASI LAPANGAN"
            : "NEWS & STORIES • FIELD DOCUMENTATION"}
        </p>
        <h1
          id="news-list-heading"
          className="na-campaign-heading mt-4 text-[clamp(2.75rem,6vw,5rem)] text-[var(--color-forest)]"
        >
          {language === "id"
            ? "BERITA, CERITA PERUBAHAN, & AGENDA KEGIATAN."
            : "NEWS, STORIES OF CHANGE & FIELD EVENTS."}
        </h1>
        <p className="mt-4 max-w-[680px] text-base leading-[1.7] text-[var(--color-text-body)] sm:text-lg">
          {language === "id"
            ? "Ikuti pembaruan pemantauan ekosistem, cerita komunitas pesisir dengan persetujuan narasumber (consent), jadwal lokakarya, dan rilis pers resmi Natural Aceh."
            : "Follow ecosystem monitoring updates, consent-verified coastal community stories, upcoming workshops, and official Natural Aceh media releases."}
        </p>
      </div>

      {/* 2. Search & Interactive Multi-Filter Panel */}
      <div className="mt-8 rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-5 sm:p-6">
        {/* Editorial Underline Search */}
        <div className="pb-6">
          <label
            htmlFor="news-search"
            className="block text-sm font-semibold text-[var(--color-forest)]"
          >
            {language === "id"
              ? "Cari judul, ringkasan, atau wilayah kegiatan"
              : "Search titles, summaries, or locations"}
          </label>
          <div className="relative mt-2 flex items-center">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-0 h-5 w-5 text-[var(--color-forest-hover)]"
            />
            <input
              id="news-search"
              name="q"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                language === "id"
                  ? "Misal: mangrove, perempuan, Sabang, SDGs..."
                  : "e.g., mangrove, women, Sabang, SDGs..."
              }
              className="min-h-[46px] w-full border-0 border-b border-[var(--color-forest)] bg-transparent py-2.5 pr-10 pl-8 text-base text-[var(--color-forest)] placeholder:text-[var(--color-text-muted)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={
                  language === "id" ? "Hapus pencarian" : "Clear search"
                }
                className="absolute right-0 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[2px] text-[var(--color-text-muted)] hover:bg-[var(--color-surface-sand)] hover:text-[var(--color-forest)]"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Header + Live Result Count */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border-subtle)] pt-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest)]">
            <Filter aria-hidden="true" className="h-4 w-4 text-[var(--color-ocean)]" />
            <span>{language === "id" ? "Saring Konten" : "Filter Articles"}</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <p
              aria-live="polite"
              aria-atomic="true"
              className="text-sm font-medium text-[var(--color-text-muted)] na-tabular"
            >
              {language === "id" ? (
                <>
                  Menampilkan{" "}
                  <strong className="font-bold text-[var(--color-forest)]">
                    {filteredArticles.length}
                  </strong>{" "}
                  dari {publishedArticles.length} artikel terbit
                </>
              ) : (
                <>
                  Showing{" "}
                  <strong className="font-bold text-[var(--color-forest)]">
                    {filteredArticles.length}
                  </strong>{" "}
                  of {publishedArticles.length} published articles
                </>
              )}
            </p>

            <button
              type="button"
              onClick={resetAllFilters}
              disabled={!hasActiveFilters}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-cream)] px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-forest)] transition-colors hover:border-[var(--color-forest)] hover:bg-[var(--color-forest)] hover:text-[var(--color-surface-cream)] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{language === "id" ? "Reset Filter" : "Reset Filters"}</span>
            </button>
          </div>
        </div>

        {/* 3 Filter Dropdowns */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="news-filter-category"
              className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-forest)]"
            >
              {language === "id" ? "Kategori" : "Category"}
            </label>
            <select
              id="news-filter-category"
              name="category"
              value={selectedCategory}
              onChange={(e) =>
                setSelectedCategory(
                  e.target.value as "all" | NewsCategoryKey
                )
              }
              className="na-select"
            >
              {NEWS_CATEGORIES.map((cat) => (
                <option key={cat.key} value={cat.key}>
                  {pickText(cat.label, language)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="news-filter-sdg"
              className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-forest)]"
            >
              {language === "id" ? "SDG Terkait" : "Related SDG"}
            </label>
            <select
              id="news-filter-sdg"
              name="sdg"
              value={selectedSdg}
              onChange={(e) => setSelectedSdg(e.target.value)}
              className="na-select"
            >
              {PROGRAM_FILTERS_META.sdgs.map((s) => (
                <option key={s.key} value={s.key}>
                  {pickText(s.label, language)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="news-filter-program"
              className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-forest)]"
            >
              {language === "id" ? "Program Terkait" : "Related Program"}
            </label>
            <select
              id="news-filter-program"
              name="program"
              value={selectedProgram}
              onChange={(e) => setSelectedProgram(e.target.value)}
              className="na-select"
            >
              <option value="all">
                {language === "id" ? "Semua Program" : "All Programs"}
              </option>
              {PROGRAMS_DATA.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {pickText(p.title, language)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 3. Featured Story + Grid OR Empty State */}
      {filteredArticles.length === 0 ? (
        <div
          role="status"
          className="mt-10 flex flex-col items-center rounded-[2px] border border-dashed border-[var(--color-forest)]/30 bg-[var(--color-surface-white)] px-6 py-14 text-center"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-[2px] bg-[var(--color-surface-sand)] text-[var(--color-forest)]">
            <SearchX aria-hidden="true" className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-xl font-semibold text-[var(--color-forest)]">
            {language === "id"
              ? "Tidak ada berita atau cerita yang cocok dengan filter ini"
              : "No news or stories match this search or filter"}
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
            {language === "id"
              ? "Coba ubah kata kunci pencarian atau atur ulang seluruh filter untuk melihat semua artikel terbit Natural Aceh."
              : "Try adjusting your search keywords or resetting all filters to view every published Natural Aceh story."}
          </p>
          <div className="mt-6">
            <Button type="button" variant="primary" onClick={resetAllFilters}>
              {language === "id" ? "Reset Semua Filter" : "Reset All Filters"}
            </Button>
          </div>
        </div>
      ) : (
        <>
          {/* Featured Article (shown when browsing unfiltered list) */}
          {featuredArticle && (
            <article className="group mt-10 grid grid-cols-1 overflow-hidden rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] lg:grid-cols-12">
              <div
                className="aspect-[3/2] w-full overflow-hidden border-b-2 bg-[var(--color-surface-sand)] lg:col-span-6 lg:aspect-auto lg:border-r-2 lg:border-b-0"
                style={{
                  borderColor: getNewsCategoryMeta(featuredArticle.category)
                    .accentColor,
                }}
              >
                <img
                  src={featuredArticle.heroImage}
                  alt={pickText(featuredArticle.altText, language)}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="rounded-[2px] bg-[var(--color-forest)] px-2.5 py-0.5 font-semibold uppercase tracking-wider text-[var(--color-surface-cream)]">
                      {language === "id" ? "Utama" : "Featured"}
                    </span>
                    <span
                      className="border-b-2 pb-0.5 font-semibold uppercase tracking-[0.08em] text-[var(--color-forest)]"
                      style={{
                        borderBottomColor: getNewsCategoryMeta(
                          featuredArticle.category
                        ).accentColor,
                      }}
                    >
                      {pickText(
                        getNewsCategoryMeta(featuredArticle.category).label,
                        language
                      )}
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl font-bold leading-snug text-[var(--color-forest)] sm:text-3xl">
                    <Link
                      href={`/news/${featuredArticle.slug}`}
                      className="underline-offset-4 transition-colors hover:text-[var(--color-ocean)] hover:underline"
                    >
                      {pickText(featuredArticle.title, language)}
                    </Link>
                  </h2>

                  <p className="mt-3 text-base leading-relaxed text-[var(--color-text-body)]">
                    {pickText(featuredArticle.summary, language)}
                  </p>
                </div>

                <div className="mt-6 space-y-4 border-t border-[var(--color-border-subtle)] pt-4">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[var(--color-text-muted)] na-tabular">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
                      <time dateTime={featuredArticle.publishedAt}>
                        {formatArticleDate(featuredArticle.publishedAt, language)}
                      </time>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>{pickText(featuredArticle.readTime, language)}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>{pickText(featuredArticle.location, language)}</span>
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {featuredArticle.relatedSdgs.map((sdgNum) => (
                        <SdgBadge key={sdgNum} sdgNumber={sdgNum} />
                      ))}
                    </div>

                    <Link
                      href={`/news/${featuredArticle.slug}`}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-ocean)] underline-offset-4 hover:text-[var(--color-forest)] hover:underline"
                    >
                      <span>
                        {language === "id" ? "Baca Selengkapnya" : "Read Article"}
                      </span>
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Responsive Article Grid (1 col mobile, 2 col tablet, 3 col desktop) */}
          <ul
            role="list"
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
          >
            {gridArticles.map((article) => {
              const catMeta = getNewsCategoryMeta(article.category);

              return (
                <li
                  key={article.id}
                  className="group flex flex-col overflow-hidden rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] transition-colors duration-250 hover:border-[var(--color-forest)]/50"
                >
                  <div
                    className="aspect-[3/2] w-full overflow-hidden border-b-2 bg-[var(--color-surface-sand)]"
                    style={{ borderBottomColor: catMeta.accentColor }}
                  >
                    <img
                      src={article.heroImage}
                      alt={pickText(article.altText, language)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span
                        className="border-b-2 pb-0.5 font-semibold uppercase tracking-[0.08em] text-[var(--color-forest)]"
                        style={{ borderBottomColor: catMeta.accentColor }}
                      >
                        {pickText(catMeta.label, language)}
                      </span>

                      <div className="flex items-center gap-2.5 text-[var(--color-text-muted)] na-tabular">
                        <time dateTime={article.publishedAt}>
                          {formatArticleDate(article.publishedAt, language)}
                        </time>
                        <span aria-hidden="true">·</span>
                        <span>{pickText(article.readTime, language)}</span>
                      </div>
                    </div>

                    <h3 className="mt-4 text-lg font-semibold leading-snug text-[var(--color-forest)]">
                      <Link
                        href={`/news/${article.slug}`}
                        className="underline-offset-4 transition-colors hover:text-[var(--color-ocean)] hover:underline"
                      >
                        {pickText(article.title, language)}
                      </Link>
                    </h3>

                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--color-text-body)]">
                      {pickText(article.summary, language)}
                    </p>

                    {article.eventDate && (
                      <p className="mt-3 rounded-[2px] bg-[var(--color-surface-cream)] px-3 py-2 text-xs font-semibold text-[var(--color-forest)]">
                        {pickText(article.eventDate, language)}
                      </p>
                    )}

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border-subtle)] pt-4">
                      <div className="flex flex-wrap gap-1">
                        {article.relatedSdgs.map((sdgNum) => (
                          <SdgBadge key={sdgNum} sdgNumber={sdgNum} />
                        ))}
                      </div>
                      <Link
                        href={`/news/${article.slug}`}
                        className="inline-flex min-h-[32px] items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[var(--color-ocean)] underline-offset-4 hover:text-[var(--color-forest)] hover:underline"
                      >
                        <span>{language === "id" ? "Baca" : "Read"}</span>
                        <span className="visually-hidden">
                          : {pickText(article.title, language)}
                        </span>
                        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}
