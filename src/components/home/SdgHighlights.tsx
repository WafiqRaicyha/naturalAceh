"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  PRIORITY_SDGS,
  SDG_HIGHLIGHTS_DATA,
  pickText,
} from "@/data/mockData";
import { Button } from "@/components/ui/Button";
import { ContributionBadge } from "@/components/sdgs/ContributionBadge";

export function SdgHighlights() {
  const { language } = useLanguage();

  return (
    <section aria-labelledby="sdg-highlights-heading" className="na-section">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
            {pickText(SDG_HIGHLIGHTS_DATA.eyebrow, language)}
          </p>
          <h2
            id="sdg-highlights-heading"
            className="mt-3 text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl xl:text-[40px]"
          >
            {pickText(SDG_HIGHLIGHTS_DATA.heading, language)}
          </h2>
        </div>
      </div>

      {/* Explanatory Callout Note (Evidence & Target-level mapping) */}
      <div className="mt-6 flex items-start gap-3 rounded-[2px] border border-[var(--color-border-subtle)] border-l-4 border-l-[var(--color-forest)] bg-[var(--color-surface-white)] px-5 py-4">
        <ShieldCheck
          aria-hidden="true"
          className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-forest)]"
        />
        <p className="text-sm font-medium leading-relaxed text-[var(--color-forest)] sm:text-[15px]">
          {pickText(SDG_HIGHLIGHTS_DATA.explanatoryNote, language)}
        </p>
      </div>

      {/* 6 Priority SDGs Grid: 1 col mobile, 2 col tablet, 3 col desktop */}
      <ul
        role="list"
        className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
      >
        {PRIORITY_SDGS.map((sdg) => {
          return (
            <li
              key={sdg.number}
              className="flex flex-col overflow-hidden rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)]"
            >
              {/* Official SDG Accent Stripe */}
              <div
                aria-hidden="true"
                className="h-1.5 w-full"
                style={{ backgroundColor: sdg.color }}
              />

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  {/* Official SDG Square Badge */}
                  <div
                    className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-[2px] font-[family-name:var(--font-heading)] leading-none na-tabular"
                    style={{
                      backgroundColor: sdg.color,
                      color: sdg.textColor,
                    }}
                  >
                    <span className="text-[10px] font-bold tracking-wider uppercase opacity-90">
                      SDG
                    </span>
                    <span className="text-2xl font-extrabold">
                      {sdg.number}
                    </span>
                  </div>

                  {/* Target & Classification Tag */}
                  <div className="flex flex-col items-end gap-1.5 text-right">
                    <span className="text-xs font-semibold tracking-wide text-[var(--color-text-muted)] na-tabular">
                      {sdg.targetExample}
                    </span>
                    <ContributionBadge type={sdg.contributionType} />
                  </div>
                </div>

                <h3 className="mt-5 text-lg font-semibold leading-snug text-[var(--color-forest)]">
                  {pickText(sdg.title, language)}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--color-text-body)]">
                  {pickText(sdg.rationale, language)}
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-10">
        <Button
          href={SDG_HIGHLIGHTS_DATA.actionLink.href}
          variant="tertiary"
        >
          {pickText(SDG_HIGHLIGHTS_DATA.actionLink.label, language)}
        </Button>
      </div>
    </section>
  );
}
