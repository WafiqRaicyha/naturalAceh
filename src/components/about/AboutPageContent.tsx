"use client";

import React from "react";
import { CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ABOUT_PAGE_DATA } from "@/data/aboutData";
import { pickText } from "@/data/mockData";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { FaqAccordion } from "@/components/about/FaqAccordion";

export function AboutPageContent() {
  const { language } = useLanguage();

  return (
    <>
      {/* 1. Editorial Header & Breadcrumb */}
      <section
        aria-labelledby="about-page-heading"
        className="na-section !pt-10 !pb-12 lg:!pt-14 lg:!pb-16"
      >
        <Breadcrumb
          items={[
            { label: { id: "Beranda", en: "Home" }, href: "/" },
            { label: ABOUT_PAGE_DATA.breadcrumbCurrent, href: "/about" },
          ]}
        />

        <div className="mt-7 max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-forest-hover)]">
            {pickText(ABOUT_PAGE_DATA.eyebrow, language)}
          </p>
          <h1
            id="about-page-heading"
            className="na-campaign-heading mt-4 text-[clamp(2.75rem,6vw,5rem)] text-[var(--color-forest)]"
          >
            {pickText(ABOUT_PAGE_DATA.title, language)}
          </h1>
          <p className="mt-5 max-w-[680px] text-base leading-[1.7] text-[var(--color-text-body)] sm:text-lg">
            {pickText(ABOUT_PAGE_DATA.mandate, language)}
          </p>
        </div>
      </section>

      <SectionDivider variant="line" />

      {/* 2. Vision, Mission, Values & 4 Pillars */}
      <section aria-labelledby="vision-mission-heading" className="na-section">
        <h2
          id="vision-mission-heading"
          className="text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl xl:text-[40px]"
        >
          {pickText(ABOUT_PAGE_DATA.visionMissionHeading, language)}
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Vision Highlight Card */}
          <div className="rounded-[2px] border border-[var(--color-forest)]/20 bg-[var(--color-forest)] p-7 text-[var(--color-surface-cream)] lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-surface-cream)]/80">
              {pickText(ABOUT_PAGE_DATA.visionLabel, language)}
            </p>
            <p className="mt-4 text-xl font-semibold leading-snug sm:text-2xl">
              {pickText(ABOUT_PAGE_DATA.visionText, language)}
            </p>
          </div>

          {/* Mission List */}
          <div className="rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-7 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-forest-hover)]">
              {pickText(ABOUT_PAGE_DATA.missionLabel, language)}
            </p>
            <ul role="list" className="mt-4 space-y-4">
              {ABOUT_PAGE_DATA.missions.map((mission, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-forest-hover)]"
                  />
                  <span className="text-[15px] leading-relaxed text-[var(--color-text-body)] sm:text-base">
                    {pickText(mission, language)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Core Values */}
        <div className="mt-10">
          <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
            {pickText(ABOUT_PAGE_DATA.valuesLabel, language)}
          </h3>
          <ul
            role="list"
            className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >
            {ABOUT_PAGE_DATA.values.map((val, idx) => (
              <li
                key={idx}
                className="rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-5"
              >
                <p className="font-semibold text-[var(--color-forest)]">
                  {pickText(val.title, language)}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-body)]">
                  {pickText(val.detail, language)}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* 4 Work Approach Pillars */}
        <div className="mt-14">
          <h3 className="text-xl font-bold text-[var(--color-forest)] sm:text-2xl">
            {pickText(ABOUT_PAGE_DATA.approachHeading, language)}
          </h3>
          <ul
            role="list"
            className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {ABOUT_PAGE_DATA.approachPillars.map((pillar) => (
              <li
                key={pillar.number}
                className="flex flex-col rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-ocean)]">
                    {pickText(pillar.tag, language)}
                  </span>
                  <span className="na-impact-number text-2xl text-[var(--color-forest-hover)]/70">
                    {pillar.number}
                  </span>
                </div>
                <h4 className="mt-3 text-lg font-semibold text-[var(--color-forest)]">
                  {pickText(pillar.title, language)}
                </h4>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-text-body)]">
                  {pickText(pillar.description, language)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SectionDivider variant="line" />

      {/* 3. Brief History Timeline & Administrative Geographic Scope */}
      <section aria-labelledby="history-geo-heading" className="na-section">
        <h2
          id="history-geo-heading"
          className="text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl xl:text-[40px]"
        >
          {pickText(ABOUT_PAGE_DATA.historyHeading, language)}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-10 xl:grid-cols-12">
          {/* Timeline */}
          <div className="xl:col-span-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-forest-hover)]">
              {pickText(ABOUT_PAGE_DATA.timelineLabel, language)}
            </h3>
            <ol className="mt-5 space-y-6 border-l-2 border-[var(--color-forest)]/25 pl-6">
              {ABOUT_PAGE_DATA.timeline.map((item) => (
                <li key={item.year} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[31px] h-3 w-3 rounded-[2px] bg-[var(--color-forest)]"
                  />
                  <span className="na-impact-number text-2xl text-[var(--color-ocean)]">
                    {item.year}
                  </span>
                  <h4 className="mt-1 text-base font-semibold text-[var(--color-forest)] sm:text-lg">
                    {pickText(item.title, language)}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-body)] sm:text-[15px]">
                    {pickText(item.description, language)}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Administrative Geographic Scope (No sensitive GPS coordinates) */}
          <div className="xl:col-span-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-forest-hover)]">
              {pickText(ABOUT_PAGE_DATA.geographyLabel, language)}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
              {pickText(ABOUT_PAGE_DATA.geographyDisclaimer, language)}
            </p>

            <ul role="list" className="mt-5 space-y-4">
              {ABOUT_PAGE_DATA.regions.map((region) => (
                <li
                  key={region.id}
                  className="rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-5"
                >
                  <div className="flex items-center gap-2">
                    <MapPin
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[var(--color-ocean)]"
                    />
                    <h4 className="font-semibold text-[var(--color-forest)]">
                      {pickText(region.name, language)}
                    </h4>
                  </div>
                  <p className="mt-2 text-sm font-medium text-[var(--color-forest-hover)]">
                    {pickText(region.focus, language)}
                  </p>
                  <p className="mt-1 text-sm text-[var(--color-text-body)]">
                    {pickText(region.note, language)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Team & Governance */}
      <section
        aria-labelledby="team-governance-heading"
        className="bg-[var(--color-surface-sand)]/55"
      >
        <div className="na-section">
          <div className="max-w-3xl">
            <h2
              id="team-governance-heading"
              className="text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl xl:text-[40px]"
            >
              {pickText(ABOUT_PAGE_DATA.teamHeading, language)}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-text-body)]">
              {pickText(ABOUT_PAGE_DATA.teamIntro, language)}
            </p>
          </div>

          {/* Sample Team Grid (Approved Placeholder Portraits) */}
          <ul
            role="list"
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4"
          >
            {ABOUT_PAGE_DATA.teamMembers.map((member) => (
              <li
                key={member.id}
                className="flex flex-col overflow-hidden rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)]"
              >
                <div className="relative aspect-[10/11] w-full overflow-hidden bg-[var(--color-surface-sand)]">
                  <img
                    src={member.photo}
                    alt={pickText(member.photoAlt, language)}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute right-2.5 bottom-2.5 rounded-[2px] bg-[#E6F4EC]/95 px-2 py-0.5 text-[11px] font-semibold text-[var(--color-status-success)]">
                    {pickText(member.consentStatus, language)}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-semibold text-[var(--color-forest)]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[var(--color-ocean)]">
                    {pickText(member.role, language)}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-body)]">
                    {pickText(member.bio, language)}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          {/* Governance & Policies Block */}
          <div className="mt-14 rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <ShieldCheck
                aria-hidden="true"
                className="mt-1 h-6 w-6 shrink-0 text-[var(--color-forest)]"
              />
              <div>
                <h3 className="text-xl font-bold text-[var(--color-forest)]">
                  {pickText(ABOUT_PAGE_DATA.governanceHeading, language)}
                </h3>
              </div>
            </div>

            <ul
              role="list"
              className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3"
            >
              {ABOUT_PAGE_DATA.policies.map((policy) => (
                <li
                  key={policy.id}
                  className="flex flex-col rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-cream)] p-5"
                >
                  <h4 className="text-base font-semibold text-[var(--color-forest)]">
                    {pickText(policy.title, language)}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-body)]">
                    {pickText(policy.summary, language)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Accessible FAQ Accordion */}
      <section aria-labelledby="faq-heading" className="na-section">
        <div className="max-w-3xl">
          <h2
            id="faq-heading"
            className="text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl xl:text-[40px]"
          >
            {pickText(ABOUT_PAGE_DATA.faqHeading, language)}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-text-body)]">
            {pickText(ABOUT_PAGE_DATA.faqSubtitle, language)}
          </p>
        </div>

        <div className="mt-8">
          <FaqAccordion items={ABOUT_PAGE_DATA.faqs} />
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/programs" variant="primary">
            {language === "id" ? "Jelajahi Program Kami" : "Explore Our Programs"}
          </Button>
          <Button href="/contact" variant="secondary">
            {language === "id" ? "Hubungi Tim Kami" : "Contact Our Team"}
          </Button>
        </div>
      </section>
    </>
  );
}
