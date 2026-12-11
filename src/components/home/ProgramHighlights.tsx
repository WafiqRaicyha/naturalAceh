"use client";

import React from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PROGRAM_HIGHLIGHTS_DATA, pickText } from "@/data/mockData";
import { SdgBadge } from "@/components/ui/SdgBadge";
import { Button } from "@/components/ui/Button";

export function ProgramHighlights() {
  const { language } = useLanguage();

  return (
    <section aria-labelledby="programs-heading" className="na-section">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
          {pickText(PROGRAM_HIGHLIGHTS_DATA.eyebrow, language)}
        </p>
        <h2
          id="programs-heading"
          className="mt-3 text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl xl:text-[40px]"
        >
          {pickText(PROGRAM_HIGHLIGHTS_DATA.heading, language)}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[var(--color-text-body)] sm:text-[17px]">
          {pickText(PROGRAM_HIGHLIGHTS_DATA.subtitle, language)}
        </p>
      </div>

      {/* 4 Candidate Program Cards (3:2 media, Draft/Sample badge, Region, SDG badges) */}
      <ul
        role="list"
        className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
      >
        {PROGRAM_HIGHLIGHTS_DATA.programs.map((program) => (
          <li
            key={program.id}
            className="group flex flex-col overflow-hidden rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] transition-colors duration-250 hover:border-[var(--color-forest)]/50"
          >
            {/* 3:2 Image Frame with thin official SDG accent bottom line */}
            <div
              className="relative aspect-[3/2] w-full overflow-hidden border-b-2 bg-[var(--color-surface-sand)]"
              style={{ borderBottomColor: program.accentSdgColor }}
            >
              <img
                src={program.image}
                alt={pickText(program.imageAlt, language)}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-muted)]">
                <MapPin
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-[var(--color-forest-hover)]"
                />
                <span>{pickText(program.region, language)}</span>
              </div>

              <h3 className="mt-2.5 text-xl font-semibold leading-snug text-[var(--color-forest)] sm:text-2xl">
                <Link
                  href={`/programs/${program.slug}`}
                  className="underline-offset-4 transition-colors hover:text-[var(--color-ocean)] hover:underline"
                >
                  {pickText(program.title, language)}
                </Link>
              </h3>

              <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-[var(--color-text-body)]">
                {pickText(program.summary, language)}
              </p>

              {/* Related Official SDG Badges */}
              <div
                aria-label={
                  language === "id" ? "SDG terkait" : "Related SDGs"
                }
                className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-[var(--color-border-subtle)] pt-4"
              >
                {program.sdgs.map((sdgNum) => (
                  <SdgBadge key={sdgNum} sdgNumber={sdgNum} />
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-10">
        <Button
          href={PROGRAM_HIGHLIGHTS_DATA.viewAllLink.href}
          variant="tertiary"
        >
          {pickText(PROGRAM_HIGHLIGHTS_DATA.viewAllLink.label, language)}
        </Button>
      </div>
    </section>
  );
}
