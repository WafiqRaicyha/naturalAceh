"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import HeroBackgroundVideo from "@/components/HeroBackgroundVideo";
import { HERO_DATA, pickText } from "@/data/mockData";
import { Button } from "@/components/ui/Button";
import { SectionDivider } from "@/components/ui/SectionDivider";

export function HeroSection() {
  const { language } = useLanguage();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-64px)] w-full flex-col justify-between overflow-hidden bg-[var(--color-forest)] [clip-path:inset(0)] lg:min-h-[calc(100svh-80px)]"
    >
      {/* Muted full-bleed YouTube background video with thumbnail fallback and contrast overlay */}
      <HeroBackgroundVideo videoId="T5nupVYYQ5o" />

      {/* Hero Editorial Copy (centered symmetric container below sticky Top Navbar) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-4 pt-16 pb-24 md:px-8 lg:px-16 lg:pt-24 lg:pb-28">
        <div className="na-animate-fade-up max-w-[760px]">
          <p className="inline-flex items-center gap-2 border-l-2 border-[var(--color-surface-cream)]/80 pl-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-surface-cream)]/95">
            {HERO_DATA.eyebrow}
          </p>

          <h1
            id="hero-heading"
            className="na-campaign-heading mt-5 text-[clamp(3rem,7vw,6.5rem)] text-[var(--color-surface-cream)]"
          >
            {HERO_DATA.headline}
          </h1>

          <p className="mt-5 text-xl font-semibold leading-snug tracking-tight text-[var(--color-surface-cream)] sm:text-2xl">
            {pickText(HERO_DATA.subheadline, language)}
          </p>

          <p className="mt-3 max-w-[640px] text-base leading-relaxed text-[var(--color-surface-cream)]/90 sm:text-[17px]">
            {pickText(HERO_DATA.description, language)}
          </p>

          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <Button
              href={HERO_DATA.primaryCta.href}
              variant="primary"
            >
              {pickText(HERO_DATA.primaryCta.label, language)}
            </Button>

            <Button
              href={HERO_DATA.secondaryCta.href}
              variant="secondary"
              surface="dark"
            >
              {pickText(HERO_DATA.secondaryCta.label, language)}
            </Button>
          </div>
        </div>
      </div>

      {/* Organic Bottom Wave Transition into Cream Surface (#FAF7F2) */}
      <div className="relative z-10 -mb-px">
        <SectionDivider variant="organic-wave" />
      </div>
    </section>
  );
}
