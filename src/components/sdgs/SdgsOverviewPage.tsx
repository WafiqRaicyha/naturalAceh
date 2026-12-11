"use client";

import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  ALL_17_SDGS,
  SDGS_PAGE_COPY,
} from "@/data/sdgsData";
import { PROGRAMS_DATA, type SdgNumber } from "@/data/programsData";
import { pickText } from "@/data/mockData";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ContributionBadge } from "@/components/sdgs/ContributionBadge";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { Button } from "@/components/ui/Button";

export function SdgsOverviewPage() {
  const { language } = useLanguage();

  const priorityGoals = ALL_17_SDGS.filter((g) => g.isPriority);

  const countProgramsForSdg = (goalNum: number) =>
    PROGRAMS_DATA.filter((p) => p.sdgs.includes(goalNum as SdgNumber)).length;

  const countTargetsForSdg = (goalNum: number) => {
    const targets = new Set<string>();
    PROGRAMS_DATA.forEach((p) =>
      p.sdgContributions.forEach((c) => {
        if (c.sdgNumber === goalNum) targets.add(c.targetCode);
      })
    );
    return targets.size;
  };

  return (
    <>
      {/* 1. Header & Substantive Intro */}
      <section
        aria-labelledby="sdgs-page-heading"
        className="na-section !pt-10 !pb-12 lg:!pt-14 lg:!pb-16"
      >
        <Breadcrumb
          items={[
            { label: { id: "Beranda", en: "Home" }, href: "/" },
            { label: SDGS_PAGE_COPY.breadcrumbCurrent, href: "/sdgs" },
          ]}
        />

        <div className="mt-7 max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-forest-hover)]">
            {pickText(SDGS_PAGE_COPY.eyebrow, language)}
          </p>
          <h1
            id="sdgs-page-heading"
            className="na-campaign-heading mt-4 text-[clamp(2.75rem,6vw,5rem)] text-[var(--color-forest)]"
          >
            {pickText(SDGS_PAGE_COPY.title, language)}
          </h1>
          <p className="mt-5 max-w-[680px] text-base leading-[1.7] text-[var(--color-text-body)] sm:text-lg">
            {pickText(SDGS_PAGE_COPY.intro, language)}
          </p>

          <div className="mt-6">
            <a
              href="#methodology"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-[2px] border border-[var(--color-forest)]/30 bg-[var(--color-surface-white)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest)] transition-colors hover:border-[var(--color-ocean)] hover:text-[var(--color-ocean)]"
            >
              <span>
                {pickText(SDGS_PAGE_COPY.methodologyJumpLabel, language)}
              </span>
              <ArrowDown aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <SectionDivider variant="line" />

      {/* 2A. 6 Priority SDGs Highlighted */}
      <section aria-labelledby="priority-sdgs-heading" className="na-section">
        <div className="max-w-3xl">
          <h2
            id="priority-sdgs-heading"
            className="text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl xl:text-[40px]"
          >
            {pickText(SDGS_PAGE_COPY.prioritySectionHeading, language)}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-text-body)]">
            {pickText(SDGS_PAGE_COPY.prioritySectionNote, language)}
          </p>
        </div>

        <ul
          role="list"
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
        >
          {priorityGoals.map((sdg) => {
            const programCount = countProgramsForSdg(sdg.number);
            const targetCount = countTargetsForSdg(sdg.number);

            return (
              <li
                key={sdg.number}
                className="group flex flex-col overflow-hidden rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] transition-colors duration-250 hover:border-[var(--color-forest)]/55"
              >
                <div
                  aria-hidden="true"
                  className="h-2 w-full"
                  style={{ backgroundColor: sdg.color }}
                />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-[2px] font-[family-name:var(--font-heading)] leading-none na-tabular"
                      style={{
                        backgroundColor: sdg.color,
                        color: sdg.textColor,
                      }}
                    >
                      <span className="text-[10px] font-bold uppercase opacity-90">
                        SDG
                      </span>
                      <span className="text-3xl font-extrabold">
                        {sdg.number}
                      </span>
                    </div>

                    <div className="flex flex-col items-end gap-1 text-right text-xs na-tabular">
                      <span className="rounded-[2px] bg-[var(--color-surface-sand)] px-2 py-0.5 font-semibold text-[var(--color-forest)]">
                        {programCount}{" "}
                        {language === "id" ? "Program Terkait" : "Related Programs"}
                      </span>
                      <span className="text-[var(--color-text-muted)]">
                        {targetCount}{" "}
                        {language === "id" ? "Target Dipetakan" : "Mapped Targets"}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold leading-snug text-[var(--color-forest)]">
                    <Link
                      href={`/sdgs/${sdg.number}`}
                      className="underline-offset-4 hover:text-[var(--color-ocean)] hover:underline"
                    >
                      SDG {sdg.number}: {pickText(sdg.title, language)}
                    </Link>
                  </h3>

                  {sdg.priorityDescription && (
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--color-text-body)]">
                      {pickText(sdg.priorityDescription, language)}
                    </p>
                  )}

                  <div className="mt-5 border-t border-[var(--color-border-subtle)] pt-4">
                    <Link
                      href={`/sdgs/${sdg.number}`}
                      className="inline-flex min-h-[36px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-ocean)] underline-offset-4 transition-colors hover:text-[var(--color-forest)] hover:underline"
                    >
                      <span>
                        {language === "id"
                          ? `Lihat Target & Bukti SDG ${sdg.number}`
                          : `View SDG ${sdg.number} Targets & Evidence`}
                      </span>
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <SectionDivider variant="line" />

      {/* 2B. Complete 17 SDGs Grid (Transparent Priority vs Non-Priority Scope) */}
      <section aria-labelledby="all-17-sdgs-heading" className="na-section">
        <div className="max-w-3xl">
          <h2
            id="all-17-sdgs-heading"
            className="text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl"
          >
            {pickText(SDGS_PAGE_COPY.all17Heading, language)}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-text-body)]">
            {pickText(SDGS_PAGE_COPY.all17Subtitle, language)}
          </p>
        </div>

        <ul
          role="list"
          className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6"
        >
          {ALL_17_SDGS.map((sdg) => {
            if (sdg.isPriority || sdg.isActive) {
              return (
                <li key={sdg.number}>
                  <Link
                    href={`/sdgs/${sdg.number}`}
                    className="group flex h-full flex-col justify-between rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-3.5 transition-colors hover:border-[var(--color-forest)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4E89]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] font-[family-name:var(--font-heading)] text-lg font-extrabold na-tabular"
                          style={{
                            backgroundColor: sdg.color,
                            color: sdg.textColor,
                          }}
                        >
                          {sdg.number}
                        </span>
                        <span
                          className={`text-right text-[10px] font-semibold uppercase tracking-wider ${
                            sdg.isPriority
                              ? "text-[var(--color-status-success)]"
                              : "text-[var(--color-ocean)]"
                          }`}
                        >
                          {sdg.isPriority
                            ? pickText(SDGS_PAGE_COPY.priorityActiveBadge, language)
                            : pickText(SDGS_PAGE_COPY.programLinkedBadge, language)}
                        </span>
                      </div>
                      <p className="mt-2.5 text-xs font-semibold leading-snug text-[var(--color-forest)] group-hover:text-[var(--color-ocean)]">
                        {pickText(sdg.title, language)}
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--color-ocean)]">
                      <span>{language === "id" ? "Detail" : "Details"}</span>
                      <ArrowRight aria-hidden="true" className="h-3 w-3" />
                    </span>
                  </Link>
                </li>
              );
            }

            return (
              <li
                key={sdg.number}
                className="flex h-full flex-col justify-between rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-sand)]/55 p-3.5 opacity-80"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] font-[family-name:var(--font-heading)] text-lg font-extrabold opacity-55 na-tabular"
                      style={{
                        backgroundColor: sdg.color,
                        color: sdg.textColor,
                      }}
                    >
                      {sdg.number}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs font-semibold leading-snug text-[var(--color-text-body)]">
                    {pickText(sdg.title, language)}
                  </p>
                </div>
                <p className="mt-3 text-[11px] leading-tight text-[var(--color-text-muted)]">
                  {pickText(SDGS_PAGE_COPY.notPriorityLabel, language)}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      <SectionDivider variant="line" />

      {/* 3. Contribution Classification Explanation Cards */}
      <section aria-labelledby="classification-heading" className="na-section">
        <div className="max-w-3xl">
          <h2
            id="classification-heading"
            className="text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl"
          >
            {pickText(SDGS_PAGE_COPY.classificationHeading, language)}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-text-body)]">
            {pickText(SDGS_PAGE_COPY.classificationSubtitle, language)}
          </p>
        </div>

        <ul
          role="list"
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {SDGS_PAGE_COPY.classifications.map((item) => (
            <li
              key={item.type}
              className="flex flex-col rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-6"
            >
              <ContributionBadge type={item.type} size="md" className="self-start" />
              <h3 className="mt-4 text-lg font-semibold text-[var(--color-forest)]">
                {pickText(item.title, language)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-body)]">
                {pickText(item.summary, language)}
              </p>
              <p className="mt-3 border-t border-[var(--color-border-subtle)] pt-3 text-xs leading-relaxed text-[var(--color-text-muted)]">
                {pickText(item.criteria, language)}
              </p>
              <p className="mt-2 text-xs font-medium leading-relaxed text-[var(--color-forest-hover)]">
                {pickText(item.example, language)}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Methodology & Limitations (#methodology) */}
      <section
        id="methodology"
        aria-labelledby="methodology-heading"
        className="scroll-mt-20 bg-[var(--color-surface-sand)]/55"
      >
        <div className="na-section">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
              {pickText(SDGS_PAGE_COPY.methodology.eyebrow, language)}
            </p>
            <h2
              id="methodology-heading"
              className="mt-3 text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl"
            >
              {pickText(SDGS_PAGE_COPY.methodology.heading, language)}
            </h2>
          </div>

          {/* 4-Step Theory of Change Flow: Activity -> Output -> Outcome -> SDG Target */}
          <ol className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {SDGS_PAGE_COPY.methodology.steps.map((s) => (
              <li
                key={s.step}
                className="flex flex-col rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-5"
              >
                <span className="na-impact-number text-2xl text-[var(--color-ocean)]">
                  {s.step}
                </span>
                <h3 className="mt-2 text-base font-bold text-[var(--color-forest)]">
                  {pickText(s.label, language)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-body)]">
                  {pickText(s.detail, language)}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="flex items-start gap-3 rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-5">
              <ShieldCheck
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-forest)]"
              />
              <p className="text-sm leading-relaxed text-[var(--color-text-body)]">
                {pickText(SDGS_PAGE_COPY.methodology.verificationNote, language)}
              </p>
            </div>

            <div className="flex items-start gap-3 rounded-[2px] border border-[var(--color-status-warning)]/35 bg-[var(--color-surface-white)] p-5">
              <AlertTriangle
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-status-warning)]"
              />
              <p className="text-sm leading-relaxed text-[var(--color-text-body)]">
                {pickText(
                  SDGS_PAGE_COPY.methodology.limitationDisclaimer,
                  language
                )}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/reports" variant="primary">
              {language === "id"
                ? "Buka Impact & Reports"
                : "Open Impact & Reports"}
            </Button>
            <Button href="/programs" variant="secondary">
              {language === "id" ? "Lihat Semua Program" : "Explore All Programs"}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
