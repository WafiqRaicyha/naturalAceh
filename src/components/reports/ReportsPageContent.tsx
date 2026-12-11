"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Filter,
  LayoutGrid,
  RotateCcw,
  SearchX,
  ShieldCheck,
  Table as TableIcon,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  IMPACT_FRAMEWORK_COPY,
  IMPACT_REPORT_INDICATORS,
} from "@/data/sdgsData";
import {
  PROGRAMS_DATA,
  PROGRAM_FILTERS_META,
  type SdgNumber,
} from "@/data/programsData";
import { PUBLIC_PUBLICATIONS } from "@/data/publicationsData";
import { pickText } from "@/data/mockData";
import { Breadcrumb } from "@/components/Breadcrumb";
import { SdgBadge } from "@/components/ui/SdgBadge";
import { PublicationCard } from "@/components/publications/PublicationCard";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { Button } from "@/components/ui/Button";

export function ReportsPageContent() {
  const { language } = useLanguage();

  // Indicator filter states
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const [selectedProgram, setSelectedProgram] = useState<string>("all");
  const [selectedSdg, setSelectedSdg] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");

  // Institutional reports year filter
  const [reportYear, setReportYear] = useState<string>("all");

  const hasIndicatorFilters =
    selectedYear !== "all" ||
    selectedProgram !== "all" ||
    selectedSdg !== "all";

  const resetIndicatorFilters = () => {
    setSelectedYear("all");
    setSelectedProgram("all");
    setSelectedSdg("all");
  };

  const filteredIndicators = useMemo(() => {
    return IMPACT_REPORT_INDICATORS.filter((ind) => {
      if (selectedYear !== "all" && ind.year !== selectedYear) return false;
      if (selectedProgram !== "all" && ind.programSlug !== selectedProgram) {
        return false;
      }
      if (
        selectedSdg !== "all" &&
        !ind.sdgNumbers.includes(Number(selectedSdg) as SdgNumber)
      ) {
        return false;
      }
      return true;
    });
  }, [selectedYear, selectedProgram, selectedSdg]);

  const institutionalReports = useMemo(() => {
    return PUBLIC_PUBLICATIONS.filter((doc) => {
      if (!doc.isInstitutionalReport) return false;
      if (reportYear !== "all" && doc.year !== reportYear) return false;
      return true;
    });
  }, [reportYear]);

  const unavailableLabel =
    language === "id" ? "Data belum tersedia" : "Data not yet available";

  const tableColLabels =
    language === "id"
      ? {
          col2: '"Program"',
          col3: '"Baseline"',
          col4: '"Target"',
          col5: '"Actual"',
          col6: '"Periode & Sumber"',
          col7: '"Pembaruan"',
          col8: '"Status"',
        }
      : {
          col2: '"Program"',
          col3: '"Baseline"',
          col4: '"Target"',
          col5: '"Actual"',
          col6: '"Period & Source"',
          col7: '"Updated"',
          col8: '"Status"',
        };

  return (
    <>
      {/* 1. Header & Data Disclaimer */}
      <section
        aria-labelledby="reports-page-heading"
        className="na-section !pt-10 !pb-12 lg:!pt-14 lg:!pb-14"
      >
        <Breadcrumb
          items={[
            { label: { id: "Beranda", en: "Home" }, href: "/" },
            {
              label: { id: "Dampak & Laporan", en: "Impact & Reports" },
              href: "/reports",
            },
          ]}
        />

        <div className="mt-7 max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-forest-hover)]">
            {language === "id"
              ? "IMPACT & REPORTS • EVIDENCE BEFORE CLAIMS"
              : "IMPACT & REPORTS • EVIDENCE BEFORE CLAIMS"}
          </p>
          <h1
            id="reports-page-heading"
            className="na-campaign-heading mt-4 text-[clamp(2.75rem,6vw,5rem)] text-[var(--color-forest)]"
          >
            {language === "id"
              ? "TRANSPARANSI INDIKATOR DAMPAK & LAPORAN PUBLIK."
              : "TRANSPARENT IMPACT INDICATORS & PUBLIC REPORTS."}
          </h1>
          <p className="mt-4 max-w-[680px] text-base leading-[1.7] text-[var(--color-text-body)] sm:text-lg">
            {language === "id"
              ? "Seluruh capaian disajikan beserta definisi operasional, nilai baseline, target, realisasi (actual), sumber data, tanggal pembaruan, dan status verifikasi. Indikator yang belum memiliki data terverifikasi tidak pernah ditampilkan sebagai angka 0."
              : "Every metric is published alongside its operational definition, baseline, target, actual value, data source, update timestamp, and verification status. Unverified indicators are never displayed as 0."}
          </p>
        </div>
      </section>

      <SectionDivider variant="line" />

      {/* 2. Impact Indicators Overview (Filterable + Card/Table Toggle) */}
      <section aria-labelledby="indicators-overview-heading" className="na-section">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id="indicators-overview-heading"
              className="text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl"
            >
              {language === "id"
                ? "Ringkasan Indikator Dampak"
                : "Impact Indicators Overview"}
            </h2>
            <p
              aria-live="polite"
              aria-atomic="true"
              className="mt-2 text-sm font-medium text-[var(--color-text-muted)] na-tabular"
            >
              {language === "id" ? (
                <>
                  Menampilkan{" "}
                  <strong className="font-bold text-[var(--color-forest)]">
                    {filteredIndicators.length}
                  </strong>{" "}
                  dari {IMPACT_REPORT_INDICATORS.length} indikator
                </>
              ) : (
                <>
                  Showing{" "}
                  <strong className="font-bold text-[var(--color-forest)]">
                    {filteredIndicators.length}
                  </strong>{" "}
                  of {IMPACT_REPORT_INDICATORS.length} indicators
                </>
              )}
            </p>
          </div>

          {/* Accessible [ Card View | Table View ] Toggle */}
          <div
            role="group"
            aria-label={
              language === "id"
                ? "Pilih mode tampilan indikator"
                : "Select indicator display view"
            }
            className="inline-flex self-start rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode("cards")}
              aria-pressed={viewMode === "cards"}
              className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-[2px] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                viewMode === "cards"
                  ? "bg-[var(--color-forest)] text-[var(--color-surface-cream)]"
                  : "text-[var(--color-text-body)] hover:text-[var(--color-forest)]"
              }`}
            >
              <LayoutGrid aria-hidden="true" className="h-4 w-4" />
              <span>
                {language === "id" ? "Tampilan Kartu" : "Card View"}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              aria-pressed={viewMode === "table"}
              className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-[2px] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                viewMode === "table"
                  ? "bg-[var(--color-forest)] text-[var(--color-surface-cream)]"
                  : "text-[var(--color-text-body)] hover:text-[var(--color-forest)]"
              }`}
            >
              <TableIcon aria-hidden="true" className="h-4 w-4" />
              <span>
                {language === "id" ? "Tampilan Tabel" : "Table View"}
              </span>
            </button>
          </div>
        </div>

        {/* Indicator Filter Bar */}
        <div className="mt-6 rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest)]">
              <Filter aria-hidden="true" className="h-4 w-4 text-[var(--color-ocean)]" />
              <span>
                {language === "id" ? "Saring Indikator" : "Filter Indicators"}
              </span>
            </div>

            <button
              type="button"
              onClick={resetIndicatorFilters}
              disabled={!hasIndicatorFilters}
              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-cream)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--color-forest)] transition-colors hover:border-[var(--color-forest)] hover:bg-[var(--color-forest)] hover:text-[var(--color-surface-cream)] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{language === "id" ? "Reset Filter" : "Reset Filters"}</span>
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="report-filter-year"
                className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-forest)]"
              >
                {language === "id" ? "Tahun / Periode" : "Year / Period"}
              </label>
              <select
                id="report-filter-year"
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
                htmlFor="report-filter-program"
                className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-forest)]"
              >
                {language === "id" ? "Program" : "Program"}
              </label>
              <select
                id="report-filter-program"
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
                htmlFor="report-filter-sdg"
                className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-forest)]"
              >
                {language === "id" ? "SDG Terkait" : "Related SDG"}
              </label>
              <select
                id="report-filter-sdg"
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
          </div>
        </div>

        {/* Indicator Results: Empty State OR Card View OR Table View */}
        {filteredIndicators.length === 0 ? (
          <div
            role="status"
            className="mt-8 flex flex-col items-center rounded-[2px] border border-dashed border-[var(--color-forest)]/30 bg-[var(--color-surface-white)] px-6 py-12 text-center"
          >
            <SearchX
              aria-hidden="true"
              className="h-8 w-8 text-[var(--color-text-muted)]"
            />
            <h3 className="mt-3 text-lg font-semibold text-[var(--color-forest)]">
              {language === "id"
                ? "Tidak ada indikator yang cocok dengan filter ini"
                : "No indicators match this filter combination"}
            </h3>
            <div className="mt-5">
              <Button
                type="button"
                variant="primary"
                onClick={resetIndicatorFilters}
              >
                {language === "id" ? "Reset Semua Filter" : "Reset All Filters"}
              </Button>
            </div>
          </div>
        ) : viewMode === "cards" ? (
          <ul
            role="list"
            className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2"
          >
            {filteredIndicators.map((ind) => (
              <li
                key={ind.id}
                className="flex flex-col rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <Link
                      href={`/programs/${ind.programSlug}`}
                      className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ocean)] underline-offset-4 hover:underline"
                    >
                      {pickText(ind.programTitle, language)}
                    </Link>
                    <h3 className="mt-1 text-lg font-semibold leading-snug text-[var(--color-forest)]">
                      {pickText(ind.label, language)}
                    </h3>
                  </div>

                  {ind.verificationStatus === "collecting" && (
                    <span className="inline-flex shrink-0 items-center rounded-[2px] bg-[#E8F0FA] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--color-ocean)]">
                      {pickText(ind.verificationLabel, language)}
                    </span>
                  )}
                </div>

                {/* Baseline / Target / Actual Metrics Grid */}
                <dl className="mt-5 grid grid-cols-3 gap-3 rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-cream)] p-4 na-tabular">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                      Baseline
                    </dt>
                    <dd className="mt-1 text-base font-bold text-[var(--color-forest)]">
                      {ind.baseline
                        ? pickText(ind.baseline, language)
                        : unavailableLabel}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                      Target
                    </dt>
                    <dd className="mt-1 text-base font-bold text-[var(--color-forest)]">
                      {ind.target
                        ? pickText(ind.target, language)
                        : unavailableLabel}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-ocean)]">
                      Actual
                    </dt>
                    <dd className="mt-1">
                      {ind.actual ? (
                        <span className="na-impact-number text-2xl text-[var(--color-forest)] sm:text-3xl">
                          {pickText(ind.actual, language)}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-ocean)]">
                          <AlertCircle
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0"
                          />
                          <span>{unavailableLabel}</span>
                        </span>
                      )}
                    </dd>
                  </div>
                </dl>

                {/* Clean Accessible Progress Bar */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-[var(--color-text-muted)] na-tabular">
                    <span>
                      {language === "id" ? "Satuan" : "Unit"}:{" "}
                      <strong className="font-semibold text-[var(--color-forest)]">
                        {pickText(ind.unit, language)}
                      </strong>
                    </span>
                    <span className="font-semibold text-[var(--color-forest)]">
                      {ind.progressPercent !== null
                        ? `${ind.progressPercent}%`
                        : unavailableLabel}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-[2px] bg-[var(--color-surface-sand)]">
                    {ind.progressPercent !== null && (
                      <div
                        role="progressbar"
                        aria-label={`${pickText(ind.label, language)} — ${ind.progressPercent}%`}
                        aria-valuenow={ind.progressPercent}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="h-full bg-[var(--color-forest)] transition-all duration-300"
                        style={{ width: `${ind.progressPercent}%` }}
                      />
                    )}
                  </div>
                </div>

                {/* Operational Definition & Metadata */}
                <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-body)]">
                  {pickText(ind.definition, language)}
                </p>

                <dl className="mt-4 grid grid-cols-1 gap-2 border-t border-[var(--color-border-subtle)] pt-4 text-xs sm:grid-cols-3">
                  <div>
                    <dt className="font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                      {language === "id" ? "Periode" : "Period"}
                    </dt>
                    <dd className="mt-0.5 font-medium text-[var(--color-forest)] na-tabular">
                      {pickText(ind.period, language)}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                      {language === "id" ? "Sumber Data" : "Data Source"}
                    </dt>
                    <dd className="mt-0.5 font-medium text-[var(--color-forest)]">
                      {pickText(ind.source, language)}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                      {language === "id" ? "Diperbarui" : "Updated"}
                    </dt>
                    <dd className="mt-0.5 font-medium text-[var(--color-forest)] na-tabular">
                      {pickText(ind.updatedAt, language)}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {ind.sdgNumbers.map((sdgNum) => (
                    <SdgBadge key={sdgNum} sdgNumber={sdgNum} />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          /* Accessible Responsive Table View (Sticky Headers + @container Stacked Cards) */
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="impact-table-caption"
            className="na-table-wrapper mt-8"
          >
            <table
              className="na-data-table text-left na-tabular"
              style={
                {
                  "--col-2": tableColLabels.col2,
                  "--col-3": tableColLabels.col3,
                  "--col-4": tableColLabels.col4,
                  "--col-5": tableColLabels.col5,
                  "--col-6": tableColLabels.col6,
                  "--col-7": tableColLabels.col7,
                  "--col-8": tableColLabels.col8,
                } as React.CSSProperties
              }
            >
              <caption
                id="impact-table-caption"
                className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-cream)] px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--color-forest)]"
              >
                {language === "id"
                  ? "Tabel Indikator Dampak Natural Aceh"
                  : "Natural Aceh Impact Indicators Table"}
              </caption>
              <thead>
                <tr className="text-xs font-semibold uppercase tracking-wider text-[var(--color-forest)]">
                  <th scope="col" className="border-b border-[var(--color-border-subtle)] px-4 py-3">
                    {language === "id" ? "Indikator & Definisi" : "Indicator & Definition"}
                  </th>
                  <th scope="col" className="border-b border-[var(--color-border-subtle)] px-4 py-3">
                    Program
                  </th>
                  <th scope="col" className="border-b border-[var(--color-border-subtle)] px-4 py-3">
                    Baseline
                  </th>
                  <th scope="col" className="border-b border-[var(--color-border-subtle)] px-4 py-3">
                    Target
                  </th>
                  <th scope="col" className="border-b border-[var(--color-border-subtle)] px-4 py-3">
                    Actual
                  </th>
                  <th scope="col" className="border-b border-[var(--color-border-subtle)] px-4 py-3">
                    {language === "id" ? "Periode & Sumber" : "Period & Source"}
                  </th>
                  <th scope="col" className="border-b border-[var(--color-border-subtle)] px-4 py-3">
                    {language === "id" ? "Pembaruan" : "Updated"}
                  </th>
                  <th scope="col" className="border-b border-[var(--color-border-subtle)] px-4 py-3">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border-subtle)]">
                {filteredIndicators.map((ind) => (
                  <tr key={ind.id} className="hover:bg-[var(--color-surface-cream)]/50">
                    <th
                      scope="row"
                      className="min-w-[220px] px-4 py-3.5 align-top font-semibold text-[var(--color-forest)]"
                    >
                      <p>{pickText(ind.label, language)}</p>
                      <p className="mt-1 text-xs font-normal text-[var(--color-text-muted)]">
                        {pickText(ind.definition, language)} (
                        {pickText(ind.unit, language)})
                      </p>
                    </th>
                    <td className="px-4 py-3.5 align-top">
                      <Link
                        href={`/programs/${ind.programSlug}`}
                        className="font-medium text-[var(--color-ocean)] underline-offset-4 hover:underline"
                      >
                        {pickText(ind.programTitle, language)}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 align-top font-medium">
                      {ind.baseline
                        ? pickText(ind.baseline, language)
                        : unavailableLabel}
                    </td>
                    <td className="px-4 py-3.5 align-top font-medium">
                      {ind.target
                        ? pickText(ind.target, language)
                        : unavailableLabel}
                    </td>
                    <td className="px-4 py-3.5 align-top font-bold text-[var(--color-forest)]">
                      {ind.actual
                        ? pickText(ind.actual, language)
                        : unavailableLabel}
                    </td>
                    <td className="min-w-[180px] px-4 py-3.5 align-top text-xs text-[var(--color-text-body)]">
                      <p className="font-semibold">{pickText(ind.period, language)}</p>
                      <p className="mt-0.5 text-[var(--color-text-muted)]">
                        {pickText(ind.source, language)}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 align-top text-xs">
                      {pickText(ind.updatedAt, language)}
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      {ind.verificationStatus === "collecting" ? (
                        <span className="inline-flex rounded-[2px] bg-[#E8F0FA] px-2 py-0.5 text-[11px] font-semibold text-[var(--color-ocean)]">
                          {pickText(ind.verificationLabel, language)}
                        </span>
                      ) : (
                        <span className="text-xs text-[var(--color-text-muted)]">
                          —
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* 3. Impact Measurement Framework */}
      <section
        id="methodology"
        aria-labelledby="impact-framework-heading"
        className="scroll-mt-20 bg-[var(--color-surface-sand)]/55"
      >
        <div className="na-section">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
              {pickText(IMPACT_FRAMEWORK_COPY.eyebrow, language)}
            </p>
            <h2
              id="impact-framework-heading"
              className="mt-3 text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl"
            >
              {pickText(IMPACT_FRAMEWORK_COPY.heading, language)}
            </h2>
          </div>

          <ol className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {IMPACT_FRAMEWORK_COPY.stages.map((stage) => (
              <li
                key={stage.number}
                className="rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-6"
              >
                <span className="na-impact-number text-3xl text-[var(--color-ocean)]">
                  {stage.number}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-[var(--color-forest)]">
                  {pickText(stage.title, language)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-body)]">
                  {pickText(stage.description, language)}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex items-start gap-3 rounded-[2px] border border-[var(--color-border-subtle)] border-l-4 border-l-[var(--color-forest)] bg-[var(--color-surface-white)] p-5">
            <ShieldCheck
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-forest)]"
            />
            <div>
              <h3 className="text-sm font-bold text-[var(--color-forest)]">
                {pickText(IMPACT_FRAMEWORK_COPY.doubleCountingTitle, language)}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-body)]">
                {pickText(IMPACT_FRAMEWORK_COPY.doubleCountingBody, language)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Annual & Project Reports */}
      <section aria-labelledby="annual-reports-heading" className="na-section">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
              {language === "id"
                ? "LAPORAN TAHUNAN & PROYEK"
                : "ANNUAL & PROJECT REPORTS"}
            </p>
            <h2
              id="annual-reports-heading"
              className="mt-2 text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl"
            >
              {language === "id"
                ? "Dokumen Pelaporan Publik Natural Aceh"
                : "Natural Aceh Public Reporting Archive"}
            </h2>
          </div>

          <div className="w-full sm:w-52">
            <label
              htmlFor="annual-report-year"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-forest)]"
            >
              {language === "id" ? "Filter Tahun Laporan" : "Filter Report Year"}
            </label>
            <select
              id="annual-report-year"
              name="reportYear"
              value={reportYear}
              onChange={(e) => setReportYear(e.target.value)}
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
        </div>

        <ul
          role="list"
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {institutionalReports.map((doc) => (
            <li key={doc.id} className="flex">
              <PublicationCard publication={doc} />
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Button href="/knowledge" variant="tertiary">
            {language === "id"
              ? "Jelajahi Seluruh Publikasi & Riset di Knowledge Hub"
              : "Explore All Publications & Research in Knowledge Hub"}
          </Button>
        </div>
      </section>
    </>
  );
}
