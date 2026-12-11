"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { SDG_MAP, pickText } from "@/data/mockData";
import type { SdgNumber } from "@/data/programsData";

interface SdgBadgeProps {
  sdgNumber: SdgNumber;
  showName?: boolean;
  size?: "sm" | "md";
}

export function SdgBadge({
  sdgNumber,
  showName = false,
  size = "sm",
}: SdgBadgeProps) {
  const { language } = useLanguage();
  const sdg = SDG_MAP[sdgNumber];
  const label = pickText(sdg.shortName, language);

  const sizeClasses =
    size === "md"
      ? "px-2.5 py-1 text-xs gap-1.5"
      : "px-2 py-0.5 text-[11px] gap-1";

  return (
    <span
      className={`inline-flex items-center rounded-[2px] font-semibold tracking-wide leading-tight na-tabular ${sizeClasses}`}
      style={{
        backgroundColor: sdg.color,
        color: sdg.textColor,
      }}
      title={`SDG ${sdg.number}: ${pickText(sdg.title, language)}`}
    >
      <span className="font-bold">SDG {sdg.number}</span>
      {showName && (
        <span className="font-medium opacity-95">· {label}</span>
      )}
    </span>
  );
}
