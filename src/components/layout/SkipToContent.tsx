"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_META, pickText } from "@/data/mockData";

export function SkipToContent() {
  const { language } = useLanguage();

  return (
    <a
      href="#main-content"
      className="visually-hidden fixed top-4 left-4 z-[100] rounded-[2px] bg-[var(--color-ocean)] px-4 py-3 text-sm font-semibold text-[var(--color-surface-cream)] shadow-md"
    >
      {pickText(SITE_META.skipToContent, language)}
    </a>
  );
}
