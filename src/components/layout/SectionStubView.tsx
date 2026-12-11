"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import type { LocalizedText } from "@/data/mockData";
import { pickText } from "@/data/mockData";
import { Button } from "@/components/ui/Button";

interface SectionStubViewProps {
  eyebrow: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
}

export function SectionStubView({
  eyebrow,
  title,
  description,
}: SectionStubViewProps) {
  const { language } = useLanguage();

  return (
    <section className="na-section min-h-[70vh] !pt-16 lg:!pt-24">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
          {pickText(eyebrow, language)}
        </p>
        <h1 className="na-campaign-heading mt-4 text-[2.75rem] text-[var(--color-forest)] sm:text-[4rem]">
          {pickText(title, language)}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[var(--color-text-body)] sm:text-lg">
          {pickText(description, language)}
        </p>

        <div className="mt-6 rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-5 text-sm text-[var(--color-text-muted)]">
          {language === "id"
            ? "Halaman ini sedang disiapkan untuk tahap implementasi berikutnya dalam arsitektur Website Transformation & SDGs Impact Platform Natural Aceh."
            : "This page is prepared for the upcoming implementation phase of the Natural Aceh Website Transformation & SDGs Impact Platform."}
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/" variant="primary">
            {language === "id" ? "Kembali ke Beranda" : "Back to Home"}
          </Button>
          <Button href="/contact" variant="secondary">
            {language === "id" ? "Hubungi Kami" : "Contact Us"}
          </Button>
        </div>
      </div>
    </section>
  );
}
