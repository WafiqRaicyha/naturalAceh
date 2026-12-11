"use client";

import React from "react";
import { CheckCircle2, Info } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PARTNERSHIPS_PAGE_DATA } from "@/data/engagementData";
import { pickText } from "@/data/mockData";
import type { CollaboratorLogo } from "@/lib/collaborators";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { SectionDivider } from "@/components/ui/SectionDivider";

interface CollaboratorsContentProps {
  logos: CollaboratorLogo[];
}

export function CollaboratorsContent({ logos }: CollaboratorsContentProps) {
  const { language } = useLanguage();

  return (
    <>
      {/* 1. Header & Collaboration Intro */}
      <section
        aria-labelledby="collaborators-page-heading"
        className="na-section !pt-10 !pb-12 lg:!pt-14 lg:!pb-16"
      >
        <Breadcrumb
          items={[
            { label: { id: "Beranda", en: "Home" }, href: "/" },
            {
              label: PARTNERSHIPS_PAGE_DATA.breadcrumbCurrent,
              href: "/kolaborator",
            },
          ]}
        />

        <div className="mt-7 max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-forest-hover)]">
            {pickText(PARTNERSHIPS_PAGE_DATA.eyebrow, language)}
          </p>
          <h1
            id="collaborators-page-heading"
            className="na-campaign-heading mt-4 text-[clamp(2.75rem,6vw,5rem)] text-[var(--color-forest)]"
          >
            {pickText(PARTNERSHIPS_PAGE_DATA.title, language)}
          </h1>
          <p className="mt-5 max-w-[680px] text-base leading-[1.7] text-[var(--color-text-body)] sm:text-lg">
            {pickText(PARTNERSHIPS_PAGE_DATA.intro, language)}
          </p>
        </div>
      </section>

      <SectionDivider variant="line" />

      {/* 2. Collaborator Logos Grid (Loaded automatically from public/images/kolaborator) */}
      <section
        aria-labelledby="collaborators-grid-heading"
        className="bg-[var(--color-surface-sand)]/55"
      >
        <div className="na-section">
          <div className="max-w-3xl">
            <h2
              id="collaborators-grid-heading"
              className="text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl xl:text-[40px]"
            >
              {pickText(PARTNERSHIPS_PAGE_DATA.partnersStripHeading, language)}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-text-body)]">
              {pickText(PARTNERSHIPS_PAGE_DATA.partnersStripSubtitle, language)}
            </p>
          </div>

          {logos.length > 0 ? (
            <ul
              role="list"
              className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-5"
            >
              {logos.map((logo) => (
                <li
                  key={logo.filename}
                  className="flex h-28 items-center justify-center rounded-[2px] border border-[#E2DFD7] bg-white p-5 transition-[border-color,box-shadow] duration-200 ease-out hover:border-[#1B4332] hover:shadow-[0_6px_18px_rgba(27,67,50,0.08)] motion-reduce:transition-none sm:h-32"
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    loading="lazy"
                    decoding="async"
                    className="max-h-16 max-w-full w-auto object-contain"
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div
              role="status"
              className="mt-8 rounded-[2px] border border-[#E2DFD7] bg-white px-6 py-10 text-center text-sm text-[var(--color-text-muted)]"
            >
              {pickText(PARTNERSHIPS_PAGE_DATA.emptyLogosNote, language)}
            </div>
          )}

          <div
            role="note"
            className="mt-6 flex items-start gap-2.5 rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] px-4 py-3 text-sm text-[var(--color-text-body)]"
          >
            <Info
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-forest)]"
            />
            <p>{pickText(PARTNERSHIPS_PAGE_DATA.partnersStripNote, language)}</p>
          </div>
        </div>
      </section>

      <SectionDivider variant="line" />

      {/* 3. Four Structured Collaboration Models */}
      <section aria-labelledby="collaboration-models-heading" className="na-section">
        <h2
          id="collaboration-models-heading"
          className="text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl xl:text-[40px]"
        >
          {pickText(PARTNERSHIPS_PAGE_DATA.modelsHeading, language)}
        </h2>

        <ul
          role="list"
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
        >
          {PARTNERSHIPS_PAGE_DATA.models.map((model) => (
            <li
              key={model.id}
              className="flex flex-col rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-6 sm:p-7"
            >
              <span className="inline-flex self-start rounded-[2px] bg-[var(--color-surface-sand)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-forest)]">
                {pickText(model.audienceTag, language)}
              </span>

              <h3 className="mt-4 text-xl font-semibold leading-snug text-[var(--color-forest)]">
                {pickText(model.title, language)}
              </h3>

              <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--color-text-body)]">
                {pickText(model.description, language)}
              </p>

              <ul
                role="list"
                className="mt-5 flex-1 space-y-2.5 border-t border-[var(--color-border-subtle)] pt-4 text-sm text-[var(--color-text-body)]"
              >
                {model.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-forest-hover)]"
                    />
                    <span>{pickText(benefit, language)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-2">
                <Button
                  href={`/contact?category=${model.contactCategory}`}
                  variant="primary"
                  size="sm"
                >
                  {pickText(model.ctaLabel, language)}
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Collaboration CTA Banner -> /contact */}
      <section aria-labelledby="collaboration-banner-heading" className="na-section !pt-0">
        <div className="relative overflow-hidden rounded-[2px] border border-[var(--color-forest)]/25 bg-[var(--color-surface-white)] p-7 sm:p-10">
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 h-full w-1.5 bg-[var(--color-forest)]"
          />
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
                {pickText(PARTNERSHIPS_PAGE_DATA.ctaBanner.eyebrow, language)}
              </p>
              <h2
                id="collaboration-banner-heading"
                className="mt-3 text-2xl font-bold leading-[1.15] text-[var(--color-forest)] sm:text-3xl"
              >
                {pickText(PARTNERSHIPS_PAGE_DATA.ctaBanner.heading, language)}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-text-body)]">
                {pickText(
                  PARTNERSHIPS_PAGE_DATA.ctaBanner.description,
                  language
                )}
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap lg:col-span-5 lg:justify-end">
              <Button href="/contact?category=partnership" variant="primary">
                {pickText(
                  PARTNERSHIPS_PAGE_DATA.ctaBanner.primaryCta,
                  language
                )}
              </Button>
              <Button href="/reports" variant="secondary">
                {pickText(
                  PARTNERSHIPS_PAGE_DATA.ctaBanner.secondaryCta,
                  language
                )}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
