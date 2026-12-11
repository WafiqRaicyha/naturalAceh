"use client";

import React from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  FileText,
  MapPin,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type {
  ProgramDetail,
  ProgramStatusKey,
} from "@/data/programsData";
import { SDG_MAP, pickText } from "@/data/mockData";
import { Breadcrumb } from "@/components/Breadcrumb";
import { SdgBadge } from "@/components/ui/SdgBadge";
import { Button } from "@/components/ui/Button";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { ContributionBadge } from "@/components/sdgs/ContributionBadge";

const STATUS_BADGE_CLASS: Record<ProgramStatusKey, string> = {
  active: "bg-[#E6F4EC] text-[#15803D] border-[#15803D]/25",
  completed: "bg-[#E8F0FA] text-[#1D4E89] border-[#1D4E89]/25",
  planned: "bg-[#EFEAE1] text-[#1B4332] border-[#1B4332]/25",
};

export function ProgramDetailView({ program }: { program: ProgramDetail }) {
  const { language } = useLanguage();

  return (
    <article>
      {/* 1. Hero & Program Summary */}
      <section
        aria-labelledby="program-detail-heading"
        className="na-section !pt-10 !pb-12 lg:!pt-14 lg:!pb-16"
      >
        <Breadcrumb
          items={[
            { label: { id: "Beranda", en: "Home" }, href: "/" },
            { label: { id: "Program Kami", en: "Our Work" }, href: "/programs" },
            { label: program.title, href: `/programs/${program.slug}` },
          ]}
        />

        <div className="mt-7 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center rounded-[2px] border px-2.5 py-0.5 text-xs font-semibold ${
                STATUS_BADGE_CLASS[program.status]
              }`}
            >
              {pickText(program.statusLabel, language)}
            </span>
          </div>

          <h1
            id="program-detail-heading"
            className="na-campaign-heading mt-4 text-[clamp(2.75rem,6vw,5rem)] text-[var(--color-forest)]"
          >
            {pickText(program.title, language)}
          </h1>

          <p className="mt-4 max-w-[680px] text-base leading-[1.7] text-[var(--color-text-body)] sm:text-lg">
            {pickText(program.shortDescription, language)}
          </p>

          {/* Program Metadata Bar */}
          <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[var(--color-border-subtle)] py-4 sm:grid-cols-3">
            <div>
              <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-[var(--color-forest-hover)]" />
                <span>
                  {language === "id"
                    ? "Wilayah Administratif"
                    : "Administrative Region"}
                </span>
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[var(--color-forest)]">
                {pickText(program.regionLabel, language)}
              </dd>
            </div>

            <div>
              <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                <Calendar aria-hidden="true" className="h-3.5 w-3.5 text-[var(--color-forest-hover)]" />
                <span>
                  {language === "id"
                    ? "Periode Pelaksanaan"
                    : "Implementation Period"}
                </span>
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[var(--color-forest)] na-tabular">
                {pickText(program.period, language)}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                {language === "id" ? "SDGs Terkait" : "Related SDGs"}
              </dt>
              <dd className="mt-1.5 flex flex-wrap gap-1.5">
                {program.sdgs.map((sdgNum) => (
                  <SdgBadge key={sdgNum} sdgNumber={sdgNum} />
                ))}
              </dd>
            </div>
          </dl>
        </div>

        {/* Hero Visual Figure + Caption & Photo Credit */}
        <figure className="mt-8 overflow-hidden rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)]">
          <div
            className="aspect-[16/9] w-full overflow-hidden border-b-2 bg-[var(--color-surface-sand)]"
            style={{ borderBottomColor: program.accentSdgColor }}
          >
            <img
              src={program.heroImage}
              alt={pickText(program.heroImageAlt, language)}
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="flex flex-col gap-1 px-5 py-3.5 text-sm text-[var(--color-text-muted)] sm:flex-row sm:items-center sm:justify-between">
            <span>{pickText(program.heroCaption, language)}</span>
            <span className="text-xs font-medium">
              {pickText(program.photoCredit, language)}
            </span>
          </figcaption>
        </figure>
      </section>

      <SectionDivider variant="line" />

      {/* 2. Context & Problem Statement (Optimal 660px Reading Width) */}
      <section aria-labelledby="context-heading" className="na-section">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
          {language === "id"
            ? "KONTEKS & PERMASALAHAN"
            : "CONTEXT & PROBLEM STATEMENT"}
        </p>
        <h2
          id="context-heading"
          className="mt-3 text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl"
        >
          {language === "id"
            ? "Konteks Lokal Aceh yang Dijawab Program Ini"
            : "Local Aceh Context Addressed by This Program"}
        </h2>

        <div className="mt-6 max-w-[660px] space-y-5 text-base leading-[1.75] text-[var(--color-text-body)] sm:text-[18px]">
          {program.contextParagraphs.map((para, idx) => (
            <p key={idx}>{pickText(para, language)}</p>
          ))}
        </div>
      </section>

      <SectionDivider variant="line" />

      {/* 3. Objectives, Target Groups & Key Activities */}
      <section aria-labelledby="approach-heading" className="na-section">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
          {language === "id"
            ? "RANCANGAN PROGRAM"
            : "PROGRAM DESIGN"}
        </p>
        <h2
          id="approach-heading"
          className="mt-3 text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl"
        >
          {language === "id"
            ? "Tujuan, Kelompok Sasaran & Aktivitas Utama"
            : "Objectives, Target Groups & Key Activities"}
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Objectives */}
          <div className="rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-6">
            <div className="flex items-center gap-2 text-[var(--color-forest)]">
              <Target aria-hidden="true" className="h-5 w-5 text-[var(--color-ocean)]" />
              <h3 className="text-lg font-semibold">
                {language === "id" ? "Tujuan Program" : "Program Objectives"}
              </h3>
            </div>
            <ul role="list" className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--color-text-body)] sm:text-[15px]">
              {program.objectives.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-forest-hover)]"
                  />
                  <span>{pickText(item, language)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Target Groups */}
          <div className="rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-6">
            <div className="flex items-center gap-2 text-[var(--color-forest)]">
              <Users aria-hidden="true" className="h-5 w-5 text-[var(--color-ocean)]" />
              <h3 className="text-lg font-semibold">
                {language === "id" ? "Kelompok Sasaran" : "Target Groups"}
              </h3>
            </div>
            <ul role="list" className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--color-text-body)] sm:text-[15px]">
              {program.targetGroups.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-forest-hover)]"
                  />
                  <span>{pickText(item, language)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Activities */}
          <div className="rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-6">
            <div className="flex items-center gap-2 text-[var(--color-forest)]">
              <ShieldCheck aria-hidden="true" className="h-5 w-5 text-[var(--color-ocean)]" />
              <h3 className="text-lg font-semibold">
                {language === "id" ? "Aktivitas Utama" : "Key Field Activities"}
              </h3>
            </div>
            <ul role="list" className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--color-text-body)] sm:text-[15px]">
              {program.keyActivities.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-forest-hover)]"
                  />
                  <span>{pickText(item, language)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Outputs & Outcomes (Evidence Before Claims) */}
      <section
        aria-labelledby="outputs-heading"
        className="bg-[var(--color-surface-sand)]/55"
      >
        <div className="na-section">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
              {language === "id"
                ? "OUTPUTS & OUTCOMES • EVIDENCE BEFORE CLAIMS"
                : "OUTPUTS & OUTCOMES • EVIDENCE BEFORE CLAIMS"}
            </p>
            <h2
              id="outputs-heading"
              className="mt-3 text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl"
            >
              {language === "id"
                ? "Indikator Hasil Program & Metadata Verifikasi"
                : "Program Result Indicators & Verification Metadata"}
            </h2>
          </div>

          <ul
            role="list"
            className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3"
          >
            {program.indicators.map((kpi) => {
              const isAvailable = kpi.value !== null;

              return (
                <li
                  key={kpi.id}
                  className="flex flex-col rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-base font-semibold leading-snug text-[var(--color-forest)]">
                      {pickText(kpi.label, language)}
                    </h3>
                    {Boolean(pickText(kpi.verificationLabel, language).trim()) && (
                      <span className="inline-flex shrink-0 items-center rounded-[2px] bg-[#E8F0FA] px-2 py-0.5 text-[11px] font-semibold text-[var(--color-ocean)]">
                        {pickText(kpi.verificationLabel, language)}
                      </span>
                    )}
                  </div>

                  {/* Giant KPI Figure OR Explicit "Data belum tersedia" (NEVER 0) */}
                  <div className="mt-5 flex min-h-[72px] items-baseline gap-2 border-b border-[var(--color-border-subtle)] pb-4">
                    {isAvailable && kpi.value ? (
                      <>
                        <span className="na-impact-number text-[3rem] text-[var(--color-forest)] sm:text-[3.5rem]">
                          {pickText(kpi.value, language)}
                        </span>
                        {kpi.unit && (
                          <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-text-muted)]">
                            {pickText(kpi.unit, language)}
                          </span>
                        )}
                      </>
                    ) : (
                      <div className="flex items-center gap-2 rounded-[2px] border border-dashed border-[var(--color-border-subtle)] bg-[var(--color-surface-cream)] px-3.5 py-2.5">
                        <AlertCircle
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-[var(--color-ocean)]"
                        />
                        <span className="text-sm font-semibold text-[var(--color-forest)]">
                          {language === "id"
                            ? "Data belum tersedia"
                            : "Data not yet available"}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Mandatory Metadata Block */}
                  <dl className="mt-4 space-y-2.5 text-sm">
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                        {language === "id" ? "Periode" : "Period"}
                      </dt>
                      <dd className="mt-0.5 font-medium text-[var(--color-text-body)] na-tabular">
                        {pickText(kpi.period, language)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                        {language === "id" ? "Sumber Data" : "Data Source"}
                      </dt>
                      <dd className="mt-0.5 font-medium text-[var(--color-text-body)]">
                        {pickText(kpi.source, language)}
                      </dd>
                    </div>
                  </dl>

                  {/* Native <details> Definition & Methodology */}
                  <div className="mt-auto border-t border-[var(--color-border-subtle)] pt-3">
                    <details className="na-methodology-details mt-2">
                      <summary className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-ocean)] hover:text-[var(--color-forest)]">
                        {language === "id"
                          ? "Lihat Definisi & Metodologi"
                          : "View Definition & Methodology"}
                      </summary>
                      <div className="mt-3 space-y-2.5 rounded-[2px] bg-[var(--color-surface-cream)] p-3.5 text-xs leading-relaxed text-[var(--color-text-body)] sm:text-sm">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-forest)]">
                            {language === "id"
                              ? "Definisi Indikator"
                              : "Indicator Definition"}
                          </p>
                          <p className="mt-1">
                            {pickText(kpi.definition, language)}
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-forest)]">
                            {language === "id"
                              ? "Metodologi"
                              : "Methodology"}
                          </p>
                          <p className="mt-1">
                            {pickText(kpi.methodology, language)}
                          </p>
                        </div>
                      </div>
                    </details>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 5. SDGs Contribution Mapping (Many-to-Many) */}
      <section aria-labelledby="sdg-mapping-heading" className="na-section">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
            {language === "id"
              ? "KONTRIBUSI SDGS • TARGET & BUKTI"
              : "SDGS CONTRIBUTION MAPPING • TARGETS & EVIDENCE"}
          </p>
          <h2
            id="sdg-mapping-heading"
            className="mt-3 text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl"
          >
            {language === "id"
              ? "Pemetaan Relasi Target SDGs Program"
              : "Program SDGs Target Relationship Mapping"}
          </h2>
        </div>

        <ul role="list" className="mt-8 space-y-5">
          {program.sdgContributions.map((contrib, idx) => {
            const sdg = SDG_MAP[contrib.sdgNumber];

            return (
              <li
                key={`${contrib.sdgNumber}-${contrib.targetCode}-${idx}`}
                className="overflow-hidden rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)]"
              >
                <div
                  aria-hidden="true"
                  className="h-1.5 w-full"
                  style={{ backgroundColor: sdg.color }}
                />

                <div className="p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div
                        className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-[2px] font-[family-name:var(--font-heading)] leading-none na-tabular"
                        style={{
                          backgroundColor: sdg.color,
                          color: sdg.textColor,
                        }}
                      >
                        <span className="text-[10px] font-bold uppercase opacity-90">
                          SDG
                        </span>
                        <span className="text-2xl font-extrabold">
                          {sdg.number}
                        </span>
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] na-tabular">
                          SDG {sdg.number} — {contrib.targetCode}
                        </p>
                        <h3 className="mt-1 text-lg font-semibold leading-snug text-[var(--color-forest)]">
                          {pickText(sdg.title, language)}:{" "}
                          <span className="font-normal text-[var(--color-text-body)]">
                            {pickText(contrib.targetTitle, language)}
                          </span>
                        </h3>
                      </div>
                    </div>

                    <ContributionBadge
                      type={contrib.contributionType}
                      size="md"
                      className="self-start"
                    />
                  </div>

                  {/* Rationale + Evidence & Reviewer */}
                  <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[var(--color-border-subtle)] pt-5 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-forest)]">
                        {language === "id"
                          ? "Alasan Kontribusi (Rationale)"
                          : "Contribution Rationale"}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-body)] sm:text-[15px]">
                        {pickText(contrib.rationale, language)}
                      </p>
                    </div>

                    <div className="space-y-3 rounded-[2px] bg-[var(--color-surface-cream)] p-4 text-sm lg:col-span-5">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-forest)]">
                          {language === "id"
                            ? "Bukti Pendukung (Evidence)"
                            : "Supporting Evidence"}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-body)] sm:text-sm">
                          {pickText(contrib.evidence, language)}
                        </p>
                      </div>
                      <div className="border-t border-[var(--color-border-subtle)] pt-2.5">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                          {language === "id"
                            ? "Peninjau (Reviewer)"
                            : "Reviewer"}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-[var(--color-forest)]">
                          {pickText(contrib.reviewer, language)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <SectionDivider variant="line" />

      {/* 6. Partners & Stakeholders */}
      <section aria-labelledby="partners-heading" className="na-section">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
            {language === "id"
              ? "MITRA & PEMANGKU KEPENTINGAN"
              : "PARTNERS & STAKEHOLDERS"}
          </p>
          <h2
            id="partners-heading"
            className="mt-3 text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl"
          >
            {language === "id"
              ? "Kolaborasi Program"
              : "Program Collaborators"}
          </h2>
          <p className="mt-2.5 text-sm text-[var(--color-text-muted)]">
            {language === "id"
              ? "Sesuai kebijakan privasi dan persetujuan Natural Aceh, hanya nama/logo mitra yang telah memberikan izin tertulis yang akan ditampilkan secara resmi."
              : "In accordance with Natural Aceh's consent policy, only partners who have granted explicit display authorization are officially listed."}
          </p>
        </div>

        <ul
          role="list"
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {program.partners.map((partner) => (
            <li
              key={partner.name}
              className="flex items-start gap-3.5 rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] bg-[var(--color-surface-sand)] text-[var(--color-forest)]">
                <Building2 aria-hidden="true" className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-[var(--color-forest)]">
                  {partner.name}
                </p>
                <p className="mt-0.5 text-sm text-[var(--color-text-body)]">
                  {pickText(partner.role, language)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <SectionDivider variant="line" />

      {/* 7. Related Stories & Publications + Collaboration CTA */}
      <section aria-labelledby="related-heading" className="na-section">
        <h2
          id="related-heading"
          className="text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl"
        >
          {language === "id"
            ? "Cerita & Publikasi Terkait"
            : "Related Stories & Publications"}
        </h2>

        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Related Stories */}
          <div className="rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
              {language === "id"
                ? "Berita & Cerita Komunitas"
                : "News & Community Stories"}
            </h3>
            <ul role="list" className="mt-4 divide-y divide-[var(--color-border-subtle)]">
              {program.relatedStories.map((story, idx) => (
                <li key={idx} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
                    <span className="font-semibold uppercase text-[var(--color-ocean)]">
                      {pickText(story.category, language)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <time>{pickText(story.date, language)}</time>
                  </div>
                  <Link
                    href={story.href}
                    className="mt-1.5 inline-flex items-start gap-2 font-semibold text-[var(--color-forest)] underline-offset-4 hover:text-[var(--color-ocean)] hover:underline"
                  >
                    <span>{pickText(story.title, language)}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Related Publications */}
          <div className="rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
              {language === "id"
                ? "Publikasi & Panduan"
                : "Publications & Guides"}
            </h3>
            <ul role="list" className="mt-4 divide-y divide-[var(--color-border-subtle)]">
              {program.relatedPublications.map((pub, idx) => (
                <li key={idx} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-text-muted)] na-tabular">
                    <span className="inline-flex items-center gap-1 font-semibold uppercase text-[var(--color-forest)]">
                      <FileText aria-hidden="true" className="h-3.5 w-3.5" />
                      {pickText(pub.type, language)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{pub.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{pub.fileMeta}</span>
                  </div>
                  <Link
                    href={pub.href}
                    className="mt-1.5 inline-flex items-start gap-2 font-semibold text-[var(--color-forest)] underline-offset-4 hover:text-[var(--color-ocean)] hover:underline"
                  >
                    <span>{pickText(pub.title, language)}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Partnership / Collaboration CTA to /contact */}
        <div className="mt-10 rounded-[2px] border border-[var(--color-forest)]/25 bg-[var(--color-surface-white)] p-7 sm:p-9">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
                {language === "id"
                  ? "KOLABORASI PROGRAM"
                  : "PROGRAM COLLABORATION"}
              </p>
              <h3 className="mt-2 text-2xl font-bold text-[var(--color-forest)]">
                {language === "id"
                  ? `Tertarik Bermitra untuk ${pickText(program.title, language)}?`
                  : `Interested in Partnering on ${pickText(program.title, language)}?`}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
                {language === "id"
                  ? "Diskusikan peluang dukungan pendanaan, kolaborasi riset lapangan, atau kemitraan CSR berbasis target SDGs terverifikasi bersama tim Natural Aceh."
                  : "Discuss funding support, field research collaboration, or verified SDGs-aligned CSR partnerships with the Natural Aceh team."}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button href="/contact" variant="primary">
                {language === "id"
                  ? "Diskusikan Kemitraan"
                  : "Discuss a Partnership"}
              </Button>
              <Button href="/programs" variant="secondary">
                {language === "id" ? "Semua Program" : "All Programs"}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
