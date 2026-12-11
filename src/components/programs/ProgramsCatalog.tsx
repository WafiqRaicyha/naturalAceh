"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Filter,
  MapPin,
  RotateCcw,
  SearchX,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  PROGRAMS_CATALOG_COPY,
  PROGRAMS_DATA,
  PROGRAM_FILTERS_META,
  type ProgramLocationKey,
  type ProgramStatusKey,
  type ProgramThemeKey,
  type SdgNumber,
} from "@/data/programsData";
import { pickText } from "@/data/mockData";
import { Breadcrumb } from "@/components/Breadcrumb";
import { SdgBadge } from "@/components/ui/SdgBadge";
import { Button } from "@/components/ui/Button";

const STATUS_BADGE_CLASS: Record<ProgramStatusKey, string> = {
  active: "bg-[#E6F4EC] text-[#15803D] border-[#15803D]/25",
  completed: "bg-[#E8F0FA] text-[#1D4E89] border-[#1D4E89]/25",
  planned: "bg-[#EFEAE1] text-[#1B4332] border-[#1B4332]/25",
};

export function ProgramsCatalog() {
  const { language } = useLanguage();

  const [selectedTheme, setSelectedTheme] = useState<"all" | ProgramThemeKey>(
    "all"
  );
  const [selectedSdg, setSelectedSdg] = useState<"all" | string>("all");
  const [selectedLocation, setSelectedLocation] = useState<
    "all" | ProgramLocationKey
  >("all");
  const [selectedStatus, setSelectedStatus] = useState<
    "all" | ProgramStatusKey
  >("all");

  const hasActiveFilters =
    selectedTheme !== "all" ||
    selectedSdg !== "all" ||
    selectedLocation !== "all" ||
    selectedStatus !== "all";

  const resetFilters = () => {
    setSelectedTheme("all");
    setSelectedSdg("all");
    setSelectedLocation("all");
    setSelectedStatus("all");
  };

  const filteredPrograms = useMemo(() => {
    return PROGRAMS_DATA.filter((program) => {
      if (
        selectedTheme !== "all" &&
        !program.themes.includes(selectedTheme)
      ) {
        return false;
      }
      if (
        selectedSdg !== "all" &&
        !program.sdgs.includes(Number(selectedSdg) as SdgNumber)
      ) {
        return false;
      }
      if (
        selectedLocation !== "all" &&
        !program.locations.includes(selectedLocation)
      ) {
        return false;
      }
      if (selectedStatus !== "all" && program.status !== selectedStatus) {
        return false;
      }
      return true;
    });
  }, [selectedTheme, selectedSdg, selectedLocation, selectedStatus]);

  return (
    <section
      aria-labelledby="programs-catalog-heading"
      className="na-section !pt-10 lg:!pt-14"
    >
      {/* 1. Breadcrumb & Editorial Header */}
      <Breadcrumb
        items={[
          { label: { id: "Beranda", en: "Home" }, href: "/" },
          { label: PROGRAMS_CATALOG_COPY.breadcrumbCurrent, href: "/programs" },
        ]}
      />

      <div className="mt-7 max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-forest-hover)]">
          {pickText(PROGRAMS_CATALOG_COPY.eyebrow, language)}
        </p>
        <h1
          id="programs-catalog-heading"
          className="na-campaign-heading mt-4 text-[clamp(2.75rem,6vw,5rem)] text-[var(--color-forest)]"
        >
          {pickText(PROGRAMS_CATALOG_COPY.title, language)}
        </h1>
        <p className="mt-4 max-w-[680px] text-base leading-[1.7] text-[var(--color-text-body)] sm:text-lg">
          {pickText(PROGRAMS_CATALOG_COPY.intro, language)}
        </p>
      </div>

      {/* 2. Accessible Client-Side Interactive Filter Panel */}
      <div className="mt-8 rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] pb-4">
          <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.08em] text-[var(--color-forest)]">
            <Filter aria-hidden="true" className="h-4 w-4 text-[var(--color-ocean)]" />
            <h2>{pickText(PROGRAMS_CATALOG_COPY.filterHeading, language)}</h2>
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
                    {filteredPrograms.length}
                  </strong>{" "}
                  dari {PROGRAMS_DATA.length} program
                </>
              ) : (
                <>
                  Showing{" "}
                  <strong className="font-bold text-[var(--color-forest)]">
                    {filteredPrograms.length}
                  </strong>{" "}
                  of {PROGRAMS_DATA.length} programs
                </>
              )}
            </p>

            <button
              type="button"
              onClick={resetFilters}
              disabled={!hasActiveFilters}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-cream)] px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-forest)] transition-colors hover:border-[var(--color-forest)] hover:bg-[var(--color-forest)] hover:text-[var(--color-surface-cream)] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{pickText(PROGRAMS_CATALOG_COPY.labels.reset, language)}</span>
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {/* Theme Select */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="filter-theme"
              className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-forest)]"
            >
              {pickText(PROGRAMS_CATALOG_COPY.labels.theme, language)}
            </label>
            <select
              id="filter-theme"
              name="theme"
              value={selectedTheme}
              onChange={(e) =>
                setSelectedTheme(e.target.value as "all" | ProgramThemeKey)
              }
              className="na-select"
            >
              {PROGRAM_FILTERS_META.themes.map((item) => (
                <option key={item.key} value={item.key}>
                  {pickText(item.label, language)}
                </option>
              ))}
            </select>
          </div>

          {/* SDGs Select */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="filter-sdg"
              className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-forest)]"
            >
              {pickText(PROGRAMS_CATALOG_COPY.labels.sdg, language)}
            </label>
            <select
              id="filter-sdg"
              name="sdg"
              value={selectedSdg}
              onChange={(e) => setSelectedSdg(e.target.value)}
              className="na-select"
            >
              {PROGRAM_FILTERS_META.sdgs.map((item) => (
                <option key={item.key} value={item.key}>
                  {pickText(item.label, language)}
                </option>
              ))}
            </select>
          </div>

          {/* Location Select */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="filter-location"
              className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-forest)]"
            >
              {pickText(PROGRAMS_CATALOG_COPY.labels.location, language)}
            </label>
            <select
              id="filter-location"
              name="location"
              value={selectedLocation}
              onChange={(e) =>
                setSelectedLocation(
                  e.target.value as "all" | ProgramLocationKey
                )
              }
              className="na-select"
            >
              {PROGRAM_FILTERS_META.locations.map((item) => (
                <option key={item.key} value={item.key}>
                  {pickText(item.label, language)}
                </option>
              ))}
            </select>
          </div>

          {/* Status Select */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="filter-status"
              className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-forest)]"
            >
              {pickText(PROGRAMS_CATALOG_COPY.labels.status, language)}
            </label>
            <select
              id="filter-status"
              name="status"
              value={selectedStatus}
              onChange={(e) =>
                setSelectedStatus(e.target.value as "all" | ProgramStatusKey)
              }
              className="na-select"
            >
              {PROGRAM_FILTERS_META.statuses.map((item) => (
                <option key={item.key} value={item.key}>
                  {pickText(item.label, language)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 3. Program Cards Grid OR 4. Friendly Empty State */}
      {filteredPrograms.length === 0 ? (
        <div
          role="status"
          className="mt-10 flex flex-col items-center rounded-[2px] border border-dashed border-[var(--color-forest)]/30 bg-[var(--color-surface-white)] px-6 py-14 text-center"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-[2px] bg-[var(--color-surface-sand)] text-[var(--color-forest)]">
            <SearchX aria-hidden="true" className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-xl font-semibold text-[var(--color-forest)]">
            {pickText(PROGRAMS_CATALOG_COPY.emptyState.title, language)}
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
            {pickText(PROGRAMS_CATALOG_COPY.emptyState.description, language)}
          </p>
          <div className="mt-6">
            <Button type="button" variant="primary" onClick={resetFilters}>
              {pickText(PROGRAMS_CATALOG_COPY.labels.resetAll, language)}
            </Button>
          </div>
        </div>
      ) : (
        <ul
          role="list"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
        >
          {filteredPrograms.map((program) => (
            <li
              key={program.id}
              className="group flex flex-col overflow-hidden rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] transition-colors duration-250 hover:border-[var(--color-forest)]/55"
            >
              {/* 3:2 Image with official SDG border-b-2 & status/draft badges */}
              <div
                className="relative aspect-[3/2] w-full overflow-hidden border-b-2 bg-[var(--color-surface-sand)]"
                style={{ borderBottomColor: program.accentSdgColor }}
              >
                <img
                  src={program.heroImage}
                  alt={pickText(program.heroImageAlt, language)}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-[2px] border px-2.5 py-0.5 text-[11px] font-semibold shadow-xs ${
                      STATUS_BADGE_CLASS[program.status]
                    }`}
                  >
                    {pickText(program.statusLabel, language)}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                {/* Administrative Region & Implementation Period */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-[var(--color-text-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-[var(--color-forest-hover)]"
                    />
                    <span>{pickText(program.regionLabel, language)}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 na-tabular">
                    <Calendar
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-[var(--color-forest-hover)]"
                    />
                    <span>{pickText(program.period, language)}</span>
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-semibold leading-snug text-[var(--color-forest)] sm:text-2xl">
                  <Link
                    href={`/programs/${program.slug}`}
                    className="underline-offset-4 transition-colors hover:text-[var(--color-ocean)] hover:underline"
                  >
                    {pickText(program.title, language)}
                  </Link>
                </h3>

                <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-[var(--color-text-body)]">
                  {pickText(program.shortDescription, language)}
                </p>

                {/* Related SDG Badges */}
                <div
                  aria-label={
                    language === "id" ? "SDG terkait" : "Related SDGs"
                  }
                  className="mt-5 flex flex-wrap items-center gap-1.5"
                >
                  {program.sdgs.map((sdgNum) => (
                    <SdgBadge key={sdgNum} sdgNumber={sdgNum} />
                  ))}
                </div>

                {/* Detail Link */}
                <div className="mt-5 border-t border-[var(--color-border-subtle)] pt-4">
                  <Link
                    href={`/programs/${program.slug}`}
                    className="inline-flex min-h-[36px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-ocean)] underline-offset-4 transition-colors hover:text-[var(--color-forest)] hover:underline"
                  >
                    <span>
                      {pickText(PROGRAMS_CATALOG_COPY.labels.viewDetail, language)}
                    </span>
                    <span className="visually-hidden">
                      : {pickText(program.title, language)}
                    </span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
