"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { Download, Eye, FileText, Scale, User, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { PublicationItem } from "@/data/publicationsData";
import { pickText } from "@/data/mockData";
import { SdgBadge } from "@/components/ui/SdgBadge";

interface PublicationCardProps {
  publication: PublicationItem;
}

export function PublicationCard({ publication }: PublicationCardProps) {
  const { language } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [downloaded, setDownloaded] = useState(false);

  const title = pickText(publication.title, language);
  const summary = pickText(publication.summary, language);
  const categoryLabel = pickText(publication.categoryLabel, language);
  const author = pickText(publication.author, language);
  const programTitle = pickText(publication.relatedProgramTitle, language);
  const previewExcerpt = pickText(publication.previewExcerpt, language);

  const openPreview = () => {
    setDownloaded(false);
    dialogRef.current?.showModal();
  };

  const closePreview = () => {
    dialogRef.current?.close();
  };

  const handleSimulatedDownload = () => {
    const content = [
      `NATURAL ACEH — DOCUMENT BRIEF`,
      `==============================`,
      `Title: ${title}`,
      `Category: ${categoryLabel}`,
      `Year: ${publication.year} | Language: ${publication.docLanguage}`,
      `Format: ${publication.format} (${publication.fileSize})`,
      `Author: ${author}`,
      `License: ${publication.license}`,
      `Related Program: ${programTitle}`,
      ``,
      `Summary:`,
      summary,
      ``,
      `Preview Note:`,
      previewExcerpt,
      ``,
      `Note: Full verified PDF files will be connected in the backend/CMS release.`,
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${publication.id}-brief.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setDownloaded(true);
  };

  return (
    <article className="flex flex-col rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-6 transition-colors duration-250 hover:border-[var(--color-forest)]/50">
      {/* Top Meta: Category, Year, Doc Language, File Format/Size */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-subtle)] pb-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-[2px] bg-[var(--color-surface-sand)] px-2.5 py-0.5 font-semibold uppercase tracking-[0.06em] text-[var(--color-forest)]">
            {categoryLabel}
          </span>
          <span className="font-semibold text-[var(--color-text-muted)] na-tabular">
            {publication.year}
          </span>
          <span className="inline-flex items-center rounded-[2px] border border-[var(--color-border-subtle)] px-1.5 py-0.5 text-[11px] font-bold text-[var(--color-ocean)]">
            {publication.docLanguage}
          </span>
        </div>

        <span className="inline-flex items-center gap-1 font-medium text-[var(--color-text-muted)] na-tabular">
          <FileText aria-hidden="true" className="h-3.5 w-3.5" />
          <span>
            {publication.format} • {publication.fileSize}
          </span>
        </span>
      </div>

      {/* Title & Summary */}
      <h3 className="mt-4 text-lg font-semibold leading-snug text-[var(--color-forest)]">
        {title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-text-body)]">
        {summary}
      </p>

      {/* Author & License */}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[var(--color-text-muted)]">
        <span className="inline-flex items-center gap-1.5">
          <User aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          <span>{author}</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Scale aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          <span>{publication.license}</span>
        </span>
      </div>

      {/* Related Program & SDGs */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border-subtle)] pt-3.5">
        <Link
          href={`/programs/${publication.relatedProgramSlug}`}
          className="text-xs font-semibold text-[var(--color-ocean)] underline-offset-4 hover:text-[var(--color-forest)] hover:underline"
        >
          {language === "id" ? "Program: " : "Program: "}
          {programTitle}
        </Link>

        <div className="flex flex-wrap items-center gap-1">
          {publication.sdgNumbers.map((sdgNum) => (
            <SdgBadge key={sdgNum} sdgNumber={sdgNum} />
          ))}
        </div>
      </div>

      {/* Accessible Download / Preview Action */}
      <div className="mt-4 flex flex-wrap items-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={openPreview}
          aria-label={
            language === "id"
              ? `Pratinjau dan unduh ${title}`
              : `Preview and download ${title}`
          }
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-[2px] bg-[var(--color-ocean)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-surface-cream)] transition-colors duration-250 hover:bg-[var(--color-forest)]"
        >
          <Eye aria-hidden="true" className="h-4 w-4" />
          <span>
            {language === "id" ? "Pratinjau & Unduh" : "Preview & Download"}
          </span>
        </button>
      </div>

      {/* Native <dialog> Document Preview & Simulated Download */}
      <dialog
        ref={dialogRef}
        aria-labelledby={`pub-dialog-title-${publication.id}`}
        onClick={(e) => {
          if (e.target === dialogRef.current) closePreview();
        }}
        className="m-auto w-[min(92vw,580px)] rounded-[2px] border border-[var(--color-forest)]/25 bg-[var(--color-surface-cream)] p-0 text-[var(--color-text-body)] shadow-2xl backdrop:bg-[#1B4332]/55"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] px-6 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
              {categoryLabel} • {publication.year} • {publication.docLanguage}
            </p>
            <h4
              id={`pub-dialog-title-${publication.id}`}
              className="mt-1 text-lg font-bold leading-snug text-[var(--color-forest)]"
            >
              {title}
            </h4>
          </div>

          <button
            type="button"
            onClick={closePreview}
            aria-label={language === "id" ? "Tutup pratinjau" : "Close preview"}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-cream)] text-[var(--color-forest)] hover:bg-[var(--color-surface-sand)]"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 px-6 py-5 text-sm">
          <p className="leading-relaxed">{summary}</p>
          <div className="rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-forest)]">
              {language === "id" ? "Cuplikan Isi Dokumen" : "Document Excerpt"}
            </p>
            <p className="mt-1.5 leading-relaxed text-[var(--color-text-body)]">
              {previewExcerpt}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <dt className="font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                {language === "id" ? "Penulis / Sumber" : "Author / Source"}
              </dt>
              <dd className="mt-0.5 font-medium text-[var(--color-forest)]">
                {author}
              </dd>
            </div>
            <div>
              <dt className="font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                {language === "id" ? "Format & Lisensi" : "Format & License"}
              </dt>
              <dd className="mt-0.5 font-medium text-[var(--color-forest)] na-tabular">
                {publication.format} • {publication.fileSize} ({publication.license})
              </dd>
            </div>
          </dl>

          <p className="text-xs text-[var(--color-status-warning)]">
            {language === "id"
              ? "Simulasi prototipe v1: Tombol di bawah mengunduh ringkasan dokumen (.txt). Berkas PDF penuh akan terhubung pada fase CMS/backend."
              : "Prototype v1 simulation: The button below downloads a structured document brief (.txt). Full PDFs will connect in the CMS/backend phase."}
          </p>

          {downloaded && (
            <p
              role="status"
              className="rounded-[2px] bg-[#E6F4EC] px-3 py-2 text-xs font-semibold text-[#15803D]"
            >
              {language === "id"
                ? "Ringkasan dokumen berhasil diunduh."
                : "Document brief downloaded."}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] px-6 py-4">
          <button
            type="button"
            onClick={closePreview}
            className="min-h-[40px] cursor-pointer rounded-[2px] border border-[var(--color-border-subtle)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-forest)] hover:bg-[var(--color-surface-sand)]"
          >
            {language === "id" ? "Tutup" : "Close"}
          </button>
          <button
            type="button"
            onClick={handleSimulatedDownload}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-[2px] bg-[var(--color-ocean)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-surface-cream)] transition-colors hover:bg-[var(--color-forest)]"
          >
            <Download aria-hidden="true" className="h-4 w-4" />
            <span>
              {language === "id"
                ? "Unduh Ringkasan (.TXT)"
                : "Download Brief (.TXT)"}
            </span>
          </button>
        </div>
      </dialog>
    </article>
  );
}
