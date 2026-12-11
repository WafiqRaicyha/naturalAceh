"use client";

import React from "react";
import Link from "next/link";
import { AlertCircle, ArrowUpRight, Info } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { UnSdgGoal } from "@/data/sdgsData";
import {
  PROGRAMS_DATA,
  type ProgramDetail,
  type ProgramSdgContribution,
} from "@/data/programsData";
import { pickText } from "@/data/mockData";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ContributionBadge } from "@/components/sdgs/ContributionBadge";
import { Button } from "@/components/ui/Button";
import { SectionDivider } from "@/components/ui/SectionDivider";

interface TargetGroupEntry {
  targetCode: string;
  targetTitle: ProgramSdgContribution["targetTitle"];
  items: Array<{
    program: ProgramDetail;
    contribution: ProgramSdgContribution;
  }>;
}

export function SdgDetailView({ goal }: { goal: UnSdgGoal }) {
  const { language } = useLanguage();

  // Group linked program contributions by specific SDG Target code (e.g. Target 14.2, Target 14.7)
  const targetGroupsMap = new Map<string, TargetGroupEntry>();

  PROGRAMS_DATA.forEach((program) => {
    program.sdgContributions.forEach((contribution) => {
      if (contribution.sdgNumber !== goal.number) return;
      const existing = targetGroupsMap.get(contribution.targetCode);
      if (existing) {
        existing.items.push({ program, contribution });
      } else {
        targetGroupsMap.set(contribution.targetCode, {
          targetCode: contribution.targetCode,
          targetTitle: contribution.targetTitle,
          items: [{ program, contribution }],
        });
      }
    });
  });

  const targetGroups = Array.from(targetGroupsMap.values());

  return (
    <article>
      {/* 1. SDG Hero */}
      <section
        aria-labelledby="sdg-detail-heading"
        className="na-section !pt-10 !pb-12 lg:!pt-14 lg:!pb-16"
      >
        <Breadcrumb
          items={[
            { label: { id: "Beranda", en: "Home" }, href: "/" },
            { label: { id: "Dampak SDGs", en: "SDGs Impact" }, href: "/sdgs" },
            {
              label: {
                id: `SDG ${goal.number}`,
                en: `SDG ${goal.number}`,
              },
              href: `/sdgs/${goal.number}`,
            },
          ]}
        />

        <div className="mt-7 flex flex-col gap-6 sm:flex-row sm:items-start">
          <div
            className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-[2px] font-[family-name:var(--font-heading)] leading-none shadow-xs na-tabular"
            style={{ backgroundColor: goal.color, color: goal.textColor }}
          >
            <span className="text-xs font-bold uppercase tracking-wider opacity-90">
              SDG
            </span>
            <span className="text-4xl font-extrabold">{goal.number}</span>
          </div>

          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-[2px] bg-[var(--color-surface-sand)] px-2.5 py-1 text-xs font-semibold text-[var(--color-forest)]">
              {goal.isPriority
                ? language === "id"
                  ? "SDG Prioritas"
                  : "Priority SDG"
                : language === "id"
                  ? "SDG Terhubung Program"
                  : "Program-Linked SDG"}
            </span>

            <h1
              id="sdg-detail-heading"
              className="na-campaign-heading mt-4 text-[clamp(2.5rem,5.5vw,4.5rem)] text-[var(--color-forest)]"
            >
              SDG {goal.number}: {pickText(goal.title, language)}
            </h1>

            {goal.priorityDescription && (
              <p className="mt-4 max-w-[660px] text-base leading-[1.7] text-[var(--color-text-body)] sm:text-lg">
                {pickText(goal.priorityDescription, language)}
              </p>
            )}
          </div>
        </div>
      </section>

      <SectionDivider variant="line" />

      {/* 2. Target-Grouped Contributing Programs */}
      <section aria-labelledby="targets-list-heading" className="na-section">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
            {language === "id"
              ? "TARGET SPESIFIK & KONTRIBUSI PROGRAM"
              : "SPECIFIC TARGETS & PROGRAM CONTRIBUTIONS"}
          </p>
          <h2
            id="targets-list-heading"
            className="mt-3 text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl"
          >
            {language === "id"
              ? `Pemetaan Target SDG ${goal.number}`
              : `SDG ${goal.number} Target Mapping`}
          </h2>
        </div>

        <div className="mt-8 space-y-10">
          {targetGroups.map((group) => (
            <div
              key={group.targetCode}
              className="overflow-hidden rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)]"
            >
              <div
                className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-cream)] px-6 py-4"
                style={{ borderLeft: `4px solid ${goal.color}` }}
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-forest)] na-tabular">
                  SDG {goal.number} — {group.targetCode}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-[var(--color-forest)]">
                  {pickText(group.targetTitle, language)}
                </h3>
              </div>

              <ul
                role="list"
                className="divide-y divide-[var(--color-border-subtle)]"
              >
                {group.items.map(({ program, contribution }) => (
                  <li key={program.id} className="p-6">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <Link
                          href={`/programs/${program.slug}`}
                          className="inline-flex items-center gap-1.5 text-xl font-semibold text-[var(--color-forest)] underline-offset-4 hover:text-[var(--color-ocean)] hover:underline"
                        >
                          <span>{pickText(program.title, language)}</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0"
                          />
                        </Link>
                        <p className="mt-1 text-xs font-medium text-[var(--color-text-muted)]">
                          {pickText(program.regionLabel, language)} ·{" "}
                          {pickText(program.period, language)}
                        </p>
                      </div>

                      <ContributionBadge
                        type={contribution.contributionType}
                        size="md"
                        className="self-start"
                      />
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
                      <div className="lg:col-span-7">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-forest)]">
                          {language === "id"
                            ? "Alasan Kontribusi (Rationale)"
                            : "Contribution Rationale"}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-body)] sm:text-[15px]">
                          {pickText(contribution.rationale, language)}
                        </p>
                      </div>

                      <div className="space-y-3 rounded-[2px] bg-[var(--color-surface-cream)] p-4 text-sm lg:col-span-5">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-forest)]">
                            {language === "id"
                              ? "Bukti Pendukung (Evidence)"
                              : "Supporting Evidence"}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-body)] sm:text-sm">
                            {pickText(contribution.evidence, language)}
                          </p>
                        </div>
                        <div className="border-t border-[var(--color-border-subtle)] pt-2.5">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                            {language === "id"
                              ? "Peninjau (Reviewer)"
                              : "Reviewer"}
                          </p>
                          <p className="mt-0.5 text-xs font-semibold text-[var(--color-forest)]">
                            {pickText(contribution.reviewer, language)}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Linked Program Indicators */}
                    <div className="mt-6 border-t border-[var(--color-border-subtle)] pt-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                        {language === "id"
                          ? "Indikator Program Terkait"
                          : "Linked Program Indicators"}
                      </p>
                      <ul
                        role="list"
                        className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3"
                      >
                        {program.indicators.map((ind) => (
                          <li
                            key={ind.id}
                            className="rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-cream)]/60 p-3.5 text-xs"
                          >
                            <p className="font-semibold text-[var(--color-forest)]">
                              {pickText(ind.label, language)}
                            </p>
                            <div className="mt-2">
                              {ind.value ? (
                                <p className="na-impact-number text-2xl text-[var(--color-forest)]">
                                  {pickText(ind.value, language)}{" "}
                                  {ind.unit && (
                                    <span className="font-[family-name:var(--font-body)] text-[11px] font-semibold uppercase text-[var(--color-text-muted)]">
                                      {pickText(ind.unit, language)}
                                    </span>
                                  )}
                                </p>
                              ) : (
                                <p className="inline-flex items-center gap-1.5 font-semibold text-[var(--color-ocean)]">
                                  <AlertCircle
                                    aria-hidden="true"
                                    className="h-3.5 w-3.5 shrink-0"
                                  />
                                  <span>
                                    {language === "id"
                                      ? "Data belum tersedia"
                                      : "Data not yet available"}
                                  </span>
                                </p>
                              )}
                            </div>
                            <p className="mt-2 text-[11px] text-[var(--color-text-muted)] na-tabular">
                              {pickText(ind.period, language)} ·{" "}
                              {pickText(ind.source, language)}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Limitations & Navigation Footer */}
        <div
          role="note"
          className="mt-8 flex items-start gap-2.5 rounded-[2px] border border-[var(--color-status-warning)]/30 bg-[var(--color-surface-white)] px-4 py-3.5 text-sm text-[var(--color-text-body)]"
        >
          <Info
            aria-hidden="true"
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-status-warning)]"
          />
          <p>
            {language === "id"
              ? "Pemetaan ini menggambarkan kontribusi lokal program Natural Aceh pada target SDG terkait dan bukan klaim pencapaian target global secara keseluruhan."
              : "This mapping documents localized contributions of Natural Aceh programs to relevant targets and does not claim attainment of the global SDG target."}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/sdgs" variant="secondary">
            {language === "id" ? "Kembali ke SDGs Impact" : "Back to SDGs Impact"}
          </Button>
          <Button href="/reports" variant="primary">
            {language === "id"
              ? "Lihat Impact & Reports"
              : "View Impact & Reports"}
          </Button>
        </div>
      </section>
    </article>
  );
}
