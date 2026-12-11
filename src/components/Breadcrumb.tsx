"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import type { LocalizedText } from "@/data/mockData";
import { pickText } from "@/data/mockData";

export interface BreadcrumbItem {
  label: LocalizedText;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className = "" }: BreadcrumbProps) {
  const { language } = useLanguage();
  const pathname = usePathname();

  return (
    <nav
      aria-label={language === "id" ? "Jejak halaman" : "Breadcrumbs"}
      className={`na-breadcrumb ${className}`}
    >
      <ol className="text-xs font-medium text-[var(--color-text-muted)] sm:text-sm">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const text = pickText(item.label, language);
          const resolvedHref = item.href ?? pathname;

          return (
            <li key={`${text}-${index}`}>
              <Link
                href={resolvedHref}
                aria-current={isLast ? "page" : undefined}
                className={
                  isLast
                    ? "inline-flex min-h-[24px] items-center rounded-[2px] font-semibold text-[var(--color-forest)] no-underline hover:underline underline-offset-4"
                    : "inline-flex min-h-[24px] items-center rounded-[2px] text-[var(--color-text-muted)] underline-offset-4 transition-colors hover:text-[var(--color-ocean)] hover:underline"
                }
              >
                {text}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
