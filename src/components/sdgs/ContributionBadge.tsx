"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export type ContributionType = "direct" | "indirect" | "strategic";

interface ContributionBadgeProps {
  type: ContributionType;
  size?: "sm" | "md";
  className?: string;
}

const BADGE_STYLES: Record<ContributionType, string> = {
  direct: "bg-[#E6F4EC] text-[#15803D] border-[#15803D]/25",
  indirect: "bg-[#E8F0FA] text-[#1D4E89] border-[#1D4E89]/25",
  strategic: "bg-[#F1F5F9] text-[#475569] border-[#475569]/25",
};

const BADGE_LABELS: Record<ContributionType, { id: string; en: string }> = {
  direct: { id: "Direct Contribution", en: "Direct Contribution" },
  indirect: { id: "Indirect Contribution", en: "Indirect Contribution" },
  strategic: { id: "Strategic Alignment", en: "Strategic Alignment" },
};

export function ContributionBadge({
  type,
  size = "sm",
  className = "",
}: ContributionBadgeProps) {
  const { language } = useLanguage();

  const sizeClass =
    size === "md" ? "px-2.5 py-1 text-xs" : "px-2 py-0.5 text-[11px]";

  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-[2px] border font-semibold leading-tight tracking-wide ${BADGE_STYLES[type]} ${sizeClass} ${className}`}
    >
      {BADGE_LABELS[type][language]}
    </span>
  );
}
