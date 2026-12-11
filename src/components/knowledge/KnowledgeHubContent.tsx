"use client";

import React, { useMemo, useState } from "react";
import { Filter, RotateCcw, Search, SearchX, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  PUBLICATION_CATEGORIES,
  PUBLIC_PUBLICATIONS,
  type DocumentLanguage,
  type PublicationCategoryKey,
} from "@/data/publicationsData";
import { PROGRAMS_DATA } from "@/data/programsData";
import { pickText } from "@/data/mockData";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PublicationCard } from "@/components/publications/PublicationCard";
import { Button } from "@/components/ui/Button";

export function KnowledgeHubContent() {
  const { language } = useLanguage();

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | PublicationCategoryKey
  >("all");
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const [selectedProgram, setSelectedProgram] = useState<string>("all");
  const [selectedDocLang, setSelectedDocLang] = useState<
    "all" | DocumentLanguage
  >("all");

  const hasActiveFilters =
    query.trim() !== "" ||
    selectedCategory !== "all" ||
    selectedYear !== "all" ||
    selectedProgram !== "all" ||
    selectedDocLang !== "all";

  const resetAllFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setSelectedYear("all");
    setSelectedProgram("all");
    setSelectedDocLang("all");
  };

  const filteredDocs = useMemo(() => {
    const q = query.trim().toLowerCase();

    return PUBLIC_PUBLICATIONS.filter((doc) => {
      if (selectedCategory !== "all" && doc.category !== selectedCategory) {
        return false;
      }
      if (selectedYear !== "all" && doc.year !== selectedYear) {
        return false;
      }
      if (
        selectedProgram !== "all" &&
        doc.relatedProgramSlug !== selectedProgram
      ) {
        return false;
      }
      if (selectedDocLang !== "all" && doc.docLanguage !== selectedDocLang) {
        return false;
      }
      if (q) {
        const haystack = [
          doc.title.id,
          doc.title.en,
          doc.summary.id,
          doc.summary.en,
          doc.author.id,
          doc.author.en,
          doc.relatedProgramTitle.id,
          doc.relatedProgramTitle.en,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [query, selectedCategory, selectedYear, selectedProgram, selectedDocLang]);

  return (
    <section
      aria-labelledby="knowledge-hub-heading"
      className="na-section !pt-10 lg:!pt-14"
    >
      {/* 1. Breadcrumb & Editorial Header */}
      <Breadcrumb
        items={[
          { label: { id: "Beranda", en: "Home" }, href: "/" },
          {
            label: { id: "Pusat Pengetahuan", en: "Knowledge Hub" },
            href: "/knowledge",
          },
        ]}
      />

      <div className="mt-7 max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-forest-hover)]">
          {language === "id"
            ? "KNOWLEDGE HUB • RISET & PUBLIKASI TERBUKA"
            : "KNOWLEDGE HUB • OPEN RESEARCH & PUBLICATIONS"}
        </p>
        <h1
          id="knowledge-hub-heading"
          className="na-campaign-heading mt-4 text-[clamp(2.75rem,6vw,5rem)] text-[var(--color-forest)]"
        >
          {language === "id"
            ? "PUSAT PENGETAHUAN KONSERVASI PESISIR ACEH."
            : "ACEH COASTAL CONSERVATION KNOWLEDGE HUB."}
        </h1>
        <p className="mt-4 max-w-[680px] text-base leading-[1.7] text-[var(--color-text-body)] sm:text-lg">
          {language === "id"
            ? "Repositori publik bagi peneliti, akademisi, mitra pembangunan, dan media untuk mengakses publikasi, policy brief, studi kasus lapangan, serta panduan teknis Natural Aceh."
            : "Open repository for researchers, academics, partners, and journalists to explore Natural Aceh's publications, policy briefs, field case studies, and practical toolkits."}
        </p>
      </div>

      {/* 2. Editorial Underline Search + Multi-Facet Filter Bar */}
      <div className="mt-8 rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-5 sm:p-6">
        {/* Editorial Minimalist Underline Search Input */}
        <div className="pb-6">
          <label
            htmlFor="knowledge-search"
            className="block text-sm font-semibold text-[var(--color-forest)]"
          >
            {language === "id"
              ? "Cari judul, ringkasan, atau topik dokumen"
              : "Search document titles, summaries, or topics"}
          </label>
          <div className="relative mt-2 flex items-center">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-0 h-5 w-5 text-[var(--color-forest-hover)]"
            />
            <input
              id="knowledge-search"
              name="q"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                language === "id"
                  ? "Misal: mangrove, lamun, Eco Oyster, perempuan..."
                  : "e.g., mangrove, seagrass, Eco Oyster, women..."
              }
              className="min-h-[46px] w-full border-0 border-b border-[var(--color-forest)] bg-transparent py-2.5 pr-10 pl-8 text-base text-[var(--color-forest)] placeholder:text-[var(--color-text-muted)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={
                  language === "id" ? "Hapus kata kunci" : "Clear search query"
                }
                className="absolute right-0 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[2px] text-[var(--color-text-muted)] hover:bg-[var(--color-surface-sand)] hover:text-[var(--color-forest)]"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Controls Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border-subtle)] pt-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest)]">
            <Filter aria-hidden="true" className="h-4 w-4 text-[var(--color-ocean)]" />
            <span>
              {language === "id" ? "Saring Dokumen" : "Filter Documents"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <p
              aria-live="polite"
              aria-atomic="true"
              className="text-sm font-medium text-[var(--color-text-muted)] na-tabular"
            >
              {language === "id" ? (
                <>
                  Ditemukan{" "}
                  <strong className="font-bold text-[var(--color-forest)]">
                    {filteredDocs.length}
                  </strong>{" "}
                  dari {PUBLIC_PUBLICATIONS.length} dokumen publik
                </>
              ) : (
                <>
                  Found{" "}
                  <strong className="font-bold text-[var(--color-forest)]">
                    {filteredDocs.length}
                  </strong>{" "}
                  of {PUBLIC_PUBLICATIONS.length} public documents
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

        {/* 4 Select Filters */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="kh-filter-category"
              className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-forest)]"
            >
              {language === "id" ? "Kategori" : "Category"}
            </label>
            <select
              id="kh-filter-category"
              name="category"
              value={selectedCategory}
              onChange={(e) =>
                setSelectedCategory(
                  e.target.value as "all" | PublicationCategoryKey
                )
              }
              className="na-select"
            >
              {PUBLICATION_CATEGORIES.map((cat) => (
                <option key={cat.key} value={cat.key}>
                  {pickText(cat.label, language)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="kh-filter-year"
              className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-forest)]"
            >
              {language === "id" ? "Tahun" : "Year"}
            </label>
            <select
              id="kh-filter-year"
              name="year"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="na-select"
            >
              <option value="all">
                {language === "id" ? "Semua Tahun" : "All Years"}
              </option>
              <option value="2026">2026</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="kh-filter-program"
              className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-forest)]"
            >
              {language === "id" ? "Program Terkait" : "Related Program"}
            </label>
            <select
              id="kh-filter-program"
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

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="kh-filter-lang"
              className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-forest)]"
            >
              {language === "id" ? "Bahasa Dokumen" : "Document Language"}
            </label>
            <select
              id="kh-filter-lang"
              name="docLanguage"
              value={selectedDocLang}
              onChange={(e) =>
                setSelectedDocLang(e.target.value as "all" | DocumentLanguage)
              }
              className="na-select"
            >
              <option value="all">
                {language === "id" ? "Semua Bahasa" : "All Languages"}
              </option>
              <option value="ID">
                {language === "id" ? "Indonesia (ID)" : "Indonesian (ID)"}
              </option>
              <option value="EN">
                {language === "id" ? "Inggris (EN)" : "English (EN)"}
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* 3. Publications Grid OR 4. Empty State */}
      {filteredDocs.length === 0 ? (
        <div
          role="status"
          className="mt-10 flex flex-col items-center rounded-[2px] border border-dashed border-[var(--color-forest)]/30 bg-[var(--color-surface-white)] px-6 py-14 text-center"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-[2px] bg-[var(--color-surface-sand)] text-[var(--color-forest)]">
            <SearchX aria-hidden="true" className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-xl font-semibold text-[var(--color-forest)]">
            {language === "id"
              ? "Tidak ada dokumen yang sesuai dengan pencarian atau filter Anda"
              : "No documents match your search or selected filters"}
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
            {language === "id"
              ? "Coba gunakan kata kunci yang lebih umum atau atur ulang seluruh filter untuk menjelajahi seluruh dokumen publik Natural Aceh."
              : "Try broadening your keywords or reset all filters to browse all public Natural Aceh documents."}
          </p>
          <div className="mt-6">
            <Button type="button" variant="primary" onClick={resetAllFilters}>
              {language === "id" ? "Reset Semua Filter" : "Reset All Filters"}
            </Button>
          </div>
        </div>
      ) : (
        <ul
          role="list"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {filteredDocs.map((doc) => (
            <li key={doc.id} className="flex">
              <PublicationCard publication={doc} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
