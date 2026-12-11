"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PARTNERSHIP_CTA_DATA, pickText } from "@/data/mockData";
import { Button } from "@/components/ui/Button";

export function PartnershipCta() {
  const { language } = useLanguage();

  return (
    <section aria-labelledby="partnership-cta-heading" className="na-section !pt-6">
      <div className="relative overflow-hidden rounded-[2px] border border-[var(--color-forest)]/25 bg-[var(--color-surface-white)] p-7 sm:p-10 lg:p-12">
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 h-full w-1.5 bg-[var(--color-forest)]"
        />

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
              {pickText(PARTNERSHIP_CTA_DATA.eyebrow, language)}
            </p>
            <h2
              id="partnership-cta-heading"
              className="mt-3 text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl"
            >
              {pickText(PARTNERSHIP_CTA_DATA.heading, language)}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-text-body)]">
              {pickText(PARTNERSHIP_CTA_DATA.description, language)}
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap lg:col-span-5 lg:justify-end">
            <Button
              href={PARTNERSHIP_CTA_DATA.primaryCta.href}
              variant="primary"
            >
              {pickText(PARTNERSHIP_CTA_DATA.primaryCta.label, language)}
            </Button>
            <Button
              href={PARTNERSHIP_CTA_DATA.secondaryCta.href}
              variant="secondary"
            >
              {pickText(PARTNERSHIP_CTA_DATA.secondaryCta.label, language)}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
