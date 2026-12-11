"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ABOUT_OVERVIEW_DATA, pickText } from "@/data/mockData";
import { Button } from "@/components/ui/Button";

export function AboutOverview() {
  const { language } = useLanguage();

  return (
    <section aria-labelledby="about-overview-heading" className="na-section">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
            {pickText(ABOUT_OVERVIEW_DATA.eyebrow, language)}
          </p>
          <h2
            id="about-overview-heading"
            className="mt-3 text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl xl:text-[40px]"
          >
            {pickText(ABOUT_OVERVIEW_DATA.heading, language)}
          </h2>
        </div>

        <div className="lg:col-span-7 lg:pt-6">
          <p className="text-base leading-[1.7] text-[var(--color-text-body)] sm:text-[17px] xl:text-[18px]">
            {pickText(ABOUT_OVERVIEW_DATA.leadPrefix, language)}
            <span className="na-editorial-highlight font-semibold text-[var(--color-forest)]">
              {pickText(ABOUT_OVERVIEW_DATA.leadHighlight, language)}
            </span>
            {pickText(ABOUT_OVERVIEW_DATA.leadSuffix, language)}
          </p>
        </div>
      </div>

      {/* 3 Core Conservation Pillars */}
      <ul
        role="list"
        className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
      >
        {ABOUT_OVERVIEW_DATA.pillars.map((pillar) => (
          <li
            key={pillar.number}
            className="flex flex-col rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-6 transition-colors duration-250 hover:border-[var(--color-forest)]/45"
          >
            <span className="na-impact-number text-3xl text-[var(--color-forest-hover)]/75">
              {pillar.number}
            </span>
            <h3 className="mt-4 text-lg font-semibold leading-snug text-[var(--color-forest)] sm:text-xl">
              {pickText(pillar.title, language)}
            </h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--color-text-body)]">
              {pickText(pillar.description, language)}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-10">
        <Button
          href={ABOUT_OVERVIEW_DATA.actionLink.href}
          variant="tertiary"
        >
          {pickText(ABOUT_OVERVIEW_DATA.actionLink.label, language)}
        </Button>
      </div>
    </section>
  );
}
