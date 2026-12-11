"use client";

import React from "react";
import { AlertCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { IMPACT_SNAPSHOT_DATA, pickText } from "@/data/mockData";
import { Button } from "@/components/ui/Button";

export function ImpactSnapshot() {
  const { language } = useLanguage();

  return (
    <section
      aria-labelledby="impact-snapshot-heading"
      className="bg-[var(--color-surface-sand)]/55"
    >
      <div className="na-section">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
            {pickText(IMPACT_SNAPSHOT_DATA.eyebrow, language)}
          </p>
          <h2
            id="impact-snapshot-heading"
            className="mt-3 text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl xl:text-[40px]"
          >
            {pickText(IMPACT_SNAPSHOT_DATA.heading, language)}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-text-body)] sm:text-[17px]">
            {pickText(IMPACT_SNAPSHOT_DATA.subtitle, language)}
          </p>
        </div>

        {/* 4 Evidence-Based KPI Cards */}
        <ul
          role="list"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {IMPACT_SNAPSHOT_DATA.kpis.map((kpi) => {
            const isAvailable = kpi.value !== null;

            return (
              <li
                key={kpi.id}
                className="flex flex-col rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-6"
              >
                {/* KPI Label & Verification Status */}
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-base font-semibold leading-snug text-[var(--color-forest)] sm:text-lg">
                    {pickText(kpi.label, language)}
                  </h3>
                  {kpi.verificationStatus === "collecting" && (
                    <span className="inline-flex shrink-0 items-center rounded-[2px] bg-[#E8F0FA] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--color-ocean)]">
                      {pickText(kpi.verificationLabel, language)}
                    </span>
                  )}
                </div>

                {/* Giant KPI Figure OR Explicit "Data belum tersedia" (NEVER 0) */}
                <div className="mt-5 flex min-h-[76px] items-baseline gap-2.5 border-b border-[var(--color-border-subtle)] pb-5">
                  {isAvailable ? (
                    <>
                      <span className="na-impact-number text-[3rem] text-[var(--color-forest)] sm:text-[3.75rem] xl:text-[4.5rem]">
                        {kpi.value ? pickText(kpi.value, language) : ""}
                      </span>
                      {kpi.unit && (
                        <span className="text-sm font-semibold uppercase tracking-[0.06em] text-[var(--color-text-muted)]">
                          {pickText(kpi.unit, language)}
                        </span>
                      )}
                    </>
                  ) : (
                    <div className="flex items-center gap-2.5 rounded-[2px] border border-dashed border-[var(--color-border-subtle)] bg-[var(--color-surface-cream)] px-4 py-3 text-[var(--color-text-muted)]">
                      <AlertCircle
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0 text-[var(--color-ocean)]"
                      />
                      <span className="text-base font-semibold text-[var(--color-forest)]">
                        {kpi.unavailableText
                          ? pickText(kpi.unavailableText, language)
                          : language === "id"
                            ? "Data belum tersedia"
                            : "Data not yet available"}
                      </span>
                    </div>
                  )}
                </div>

                {/* Mandatory Metadata Block */}
                <dl className="mt-4 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                      {pickText(IMPACT_SNAPSHOT_DATA.labels.period, language)}
                    </dt>
                    <dd className="mt-0.5 font-medium text-[var(--color-text-body)] na-tabular">
                      {pickText(kpi.period, language)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                      {pickText(IMPACT_SNAPSHOT_DATA.labels.source, language)}
                    </dt>
                    <dd className="mt-0.5 font-medium text-[var(--color-text-body)]">
                      {pickText(kpi.source, language)}
                    </dd>
                  </div>
                </dl>

                {/* Native <details> Expandable Definition & Methodology (No heading inside <summary>) */}
                <div className="mt-5 border-t border-[var(--color-border-subtle)] pt-3">
                  <details className="na-methodology-details">
                    <summary className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-ocean)] hover:text-[var(--color-forest)]">
                      {pickText(
                        IMPACT_SNAPSHOT_DATA.labels.toggleMethodology,
                        language
                      )}
                    </summary>
                    <div className="mt-3 space-y-3 rounded-[2px] bg-[var(--color-surface-cream)] p-4 text-sm leading-relaxed text-[var(--color-text-body)]">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-forest)]">
                          {pickText(
                            IMPACT_SNAPSHOT_DATA.labels.definitionHeading,
                            language
                          )}
                        </p>
                        <p className="mt-1">
                          {pickText(kpi.definition, language)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-forest)]">
                          {pickText(
                            IMPACT_SNAPSHOT_DATA.labels.methodologyHeading,
                            language
                          )}
                        </p>
                        <p className="mt-1">
                          {pickText(kpi.methodology, language)}
                        </p>
                      </div>
                    </div>
                  </details>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-10">
          <Button
            href={IMPACT_SNAPSHOT_DATA.actionLink.href}
            variant="tertiary"
          >
            {pickText(IMPACT_SNAPSHOT_DATA.actionLink.label, language)}
          </Button>
        </div>
      </div>
    </section>
  );
}
