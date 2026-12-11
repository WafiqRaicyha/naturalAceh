"use client";

import React from "react";
import { Info, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GET_INVOLVED_PAGE_DATA } from "@/data/engagementData";
import { pickText } from "@/data/mockData";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { SectionDivider } from "@/components/ui/SectionDivider";

const PATHWAY_STATUS_CLASS: Record<"open" | "closed" | "ongoing", string> = {
  open: "bg-[#E6F4EC] text-[#15803D] border-[#15803D]/25",
  closed: "bg-[#FEE2E2] text-[#B91C1C] border-[#B91C1C]/25",
  ongoing: "bg-[#E8F0FA] text-[#1D4E89] border-[#1D4E89]/25",
};

export function GetInvolvedContent() {
  const { language } = useLanguage();

  return (
    <>
      {/* 1. Header & Participation Intro */}
      <section
        aria-labelledby="get-involved-heading"
        className="na-section !pt-10 !pb-12 lg:!pt-14 lg:!pb-16"
      >
        <Breadcrumb
          items={[
            { label: { id: "Beranda", en: "Home" }, href: "/" },
            {
              label: GET_INVOLVED_PAGE_DATA.breadcrumbCurrent,
              href: "/get-involved",
            },
          ]}
        />

        <div className="mt-7 max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-forest-hover)]">
            {pickText(GET_INVOLVED_PAGE_DATA.eyebrow, language)}
          </p>
          <h1
            id="get-involved-heading"
            className="na-campaign-heading mt-4 text-[clamp(2.75rem,6vw,5rem)] text-[var(--color-forest)]"
          >
            {pickText(GET_INVOLVED_PAGE_DATA.title, language)}
          </h1>
          <p className="mt-5 max-w-[680px] text-base leading-[1.7] text-[var(--color-text-body)] sm:text-lg">
            {pickText(GET_INVOLVED_PAGE_DATA.intro, language)}
          </p>
        </div>
      </section>

      <SectionDivider variant="line" />

      {/* 2. Four Dynamic-Status Involvement Pathways (FR-ENG-03) */}
      <section aria-labelledby="pathways-heading" className="na-section">
        <h2
          id="pathways-heading"
          className="text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl xl:text-[40px]"
        >
          {pickText(GET_INVOLVED_PAGE_DATA.pathwaysHeading, language)}
        </h2>

        <ul
          role="list"
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
        >
          {GET_INVOLVED_PAGE_DATA.pathways.map((pathway) => {
            const isClosed = pathway.status === "closed";

            return (
              <li
                key={pathway.id}
                className="flex flex-col rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-xl font-semibold text-[var(--color-forest)]">
                    {pickText(pathway.title, language)}
                  </h3>
                  <span
                    className={`inline-flex shrink-0 items-center rounded-[2px] border px-2.5 py-0.5 text-xs font-semibold ${
                      PATHWAY_STATUS_CLASS[pathway.status]
                    }`}
                  >
                    {pickText(pathway.statusLabel, language)}
                  </span>
                </div>

                <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-text-body)]">
                  {pickText(pathway.description, language)}
                </p>

                <p className="mt-4 flex-1 border-t border-[var(--color-border-subtle)] pt-4 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {pickText(pathway.expectations, language)}
                </p>

                {pathway.disabledNote && (
                  <div
                    role="note"
                    className="mt-4 flex items-start gap-2 rounded-[2px] bg-[var(--color-surface-cream)] p-3 text-xs leading-relaxed text-[var(--color-text-body)]"
                  >
                    <Info
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-status-warning)]"
                    />
                    <span>{pickText(pathway.disabledNote, language)}</span>
                  </div>
                )}

                <div className="mt-6">
                  {isClosed || !pathway.href ? (
                    <Button type="button" variant="primary" size="sm" disabled>
                      {pickText(pathway.ctaLabel, language)}
                    </Button>
                  ) : pathway.status === "ongoing" ? (
                    <Button href={pathway.href} variant="secondary" size="sm">
                      {pickText(pathway.ctaLabel, language)}
                    </Button>
                  ) : (
                    <Button href={pathway.href} variant="primary" size="sm">
                      {pickText(pathway.ctaLabel, language)}
                    </Button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 3. Community Safeguarding & Code of Ethics */}
      <section
        aria-labelledby="safeguarding-heading"
        className="bg-[var(--color-surface-sand)]/55"
      >
        <div className="na-section">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
              {pickText(GET_INVOLVED_PAGE_DATA.safeguarding.eyebrow, language)}
            </p>
            <h2
              id="safeguarding-heading"
              className="mt-3 text-2xl font-bold leading-[1.15] text-[var(--color-forest)] sm:text-3xl"
            >
              {pickText(GET_INVOLVED_PAGE_DATA.safeguarding.heading, language)}
            </h2>
          </div>

          <ul
            role="list"
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {GET_INVOLVED_PAGE_DATA.safeguarding.rules.map((rule, idx) => (
              <li
                key={idx}
                className="rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-6"
              >
                <ShieldCheck
                  aria-hidden="true"
                  className="h-5 w-5 text-[var(--color-forest)]"
                />
                <h3 className="mt-3 text-base font-semibold text-[var(--color-forest)]">
                  {pickText(rule.title, language)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-body)]">
                  {pickText(rule.detail, language)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
