"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { useNewsContent } from "@/context/NewsContentContext";
import { getRoleLabel } from "@/lib/auth";
import {
  NEWS_CATEGORIES,
  type ArticleWorkflowStatus,
  type ConsentStatus,
  type NewsArticle,
  type NewsCategoryKey,
} from "@/data/newsData";
import { PROGRAMS_DATA, type SdgNumber } from "@/data/programsData";
import { ACTIVE_SDG_NUMBERS } from "@/data/sdgsData";
import { AdminShell } from "@/components/admin/AdminShell";

const PRESET_IMAGES = [
  { label: "Monitoring Mangrove", url: "/images/activity-news.svg" },
  { label: "Cerita Komunitas", url: "/images/activity-story.svg" },
  { label: "Forum & Event", url: "/images/activity-event.svg" },
  { label: "Mangrove Restoration", url: "/images/program-mangrove.svg" },
  { label: "Women for Wetlands", url: "/images/program-women-wetlands.svg" },
  { label: "Eco Oyster", url: "/images/program-eco-oyster.svg" },
  { label: "Seagrass Restoration", url: "/images/program-seagrass.svg" },
  { label: "Pasar Laut Aceh", url: "/images/program-pasar-laut.svg" },
  { label: "Solar Panel", url: "/images/program-solar-panel.svg" },
  { label: "Youth", url: "/images/program-youth.svg" },
  { label: "Disability", url: "/images/program-disability.svg" },
  { label: "Research", url: "/images/program-research.svg" },
  { label: "Training & Capacity", url: "/images/program-training.svg" },
];

function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

function todayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

interface ActivityEditorFormProps {
  mode: "create" | "edit";
  articleId?: string;
}

export function ActivityEditorForm({
  mode,
  articleId,
}: ActivityEditorFormProps) {
  const router = useRouter();
  const { user } = useAdminAuth();
  const { articles, getArticleById, addArticle, updateArticle, isHydrated } =
    useNewsContent();

  const existing =
    mode === "edit" && articleId ? getArticleById(articleId) : undefined;

  const isApprover = user?.role === "super_admin";

  const [langTab, setLangTab] = useState<"id" | "en">("id");
  const [slugTouched, setSlugTouched] = useState(mode === "edit");

  // Form fields
  const [titleId, setTitleId] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [slug, setSlug] = useState("");
  const [summaryId, setSummaryId] = useState("");
  const [summaryEn, setSummaryEn] = useState("");
  const [bodyId, setBodyId] = useState("");
  const [bodyEn, setBodyEn] = useState("");

  const [category, setCategory] = useState<NewsCategoryKey>("news");
  const [publishedAt, setPublishedAt] = useState(todayIso());
  const [eventDateId, setEventDateId] = useState("");
  const [eventDateEn, setEventDateEn] = useState("");
  const [locationId, setLocationId] = useState("Banda Aceh & Aceh Besar");
  const [locationEn, setLocationEn] = useState("Banda Aceh & Aceh Besar");
  const [authorId, setAuthorId] = useState("Tim Program Natural Aceh");
  const [authorEn, setAuthorEn] = useState("Natural Aceh Program Team");
  const [relatedPrograms, setRelatedPrograms] = useState<string[]>([
    "mangrove-restoration",
  ]);
  const [relatedSdgs, setRelatedSdgs] = useState<SdgNumber[]>([13, 14]);

  // Media & Consent (US-14)
  const [heroImage, setHeroImage] = useState("/images/activity-news.svg");
  const [altId, setAltId] = useState("");
  const [altEn, setAltEn] = useState("");
  const [captionId, setCaptionId] = useState("");
  const [captionEn, setCaptionEn] = useState("");
  const [creditId, setCreditId] = useState("Tim Dokumentasi Natural Aceh");
  const [creditEn, setCreditEn] = useState("Natural Aceh Documentation Team");
  const [consentStatus, setConsentStatus] = useState<ConsentStatus>("pending");
  const [revisionNote, setRevisionNote] = useState("");

  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [previewLang, setPreviewLang] = useState<"id" | "en">("id");
  const [initializedId, setInitializedId] = useState<string | null>(null);

  const previewDialogRef = useRef<HTMLDialogElement | null>(null);
  const errorBoxRef = useRef<HTMLDivElement | null>(null);

  // Populate form when editing an existing article
  useEffect(() => {
    if (mode === "edit" && existing && initializedId !== existing.id) {
      setTitleId(existing.title.id);
      setTitleEn(existing.title.en);
      setSlug(existing.slug);
      setSummaryId(existing.summary.id);
      setSummaryEn(existing.summary.en);
      setBodyId(existing.body.map((b) => b.id).join("\n\n"));
      setBodyEn(existing.body.map((b) => b.en).join("\n\n"));
      setCategory(existing.category);
      setPublishedAt(existing.publishedAt);
      setEventDateId(existing.eventDate?.id ?? "");
      setEventDateEn(existing.eventDate?.en ?? "");
      setLocationId(existing.location.id);
      setLocationEn(existing.location.en);
      setAuthorId(existing.author.id);
      setAuthorEn(existing.author.en);
      setRelatedPrograms(existing.relatedPrograms);
      setRelatedSdgs(existing.relatedSdgs);
      setHeroImage(existing.heroImage);
      setAltId(existing.altText.id);
      setAltEn(existing.altText.en);
      setCaptionId(existing.caption.id);
      setCaptionEn(existing.caption.en);
      setCreditId(existing.photoCredit.id);
      setCreditEn(existing.photoCredit.en);
      setConsentStatus(existing.consentStatus);
      setRevisionNote(existing.revisionNote ?? "");
      setInitializedId(existing.id);
    }
  }, [mode, existing, initializedId]);

  const handleTitleIdChange = (val: string) => {
    setTitleId(val);
    if (!slugTouched) {
      setSlug(slugify(val));
    }
  };

  const toggleProgram = (progSlug: string) => {
    setRelatedPrograms((prev) =>
      prev.includes(progSlug)
        ? prev.filter((s) => s !== progSlug)
        : [...prev, progSlug]
    );
  };

  const toggleSdg = (sdgNum: SdgNumber) => {
    setRelatedSdgs((prev) =>
      prev.includes(sdgNum)
        ? prev.filter((n) => n !== sdgNum)
        : [...prev, sdgNum]
    );
  };

  const buildArticlePayload = (
    targetStatus: ArticleWorkflowStatus,
    noteOverride?: string
  ): Omit<NewsArticle, "id"> => {
    const paragraphsId = bodyId
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);
    const paragraphsEn = bodyEn
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    const maxLen = Math.max(paragraphsId.length, paragraphsEn.length, 1);
    const body = Array.from({ length: maxLen }, (_, idx) => ({
      id: paragraphsId[idx] ?? paragraphsId[0] ?? summaryId.trim(),
      en: paragraphsEn[idx] ?? paragraphsEn[0] ?? summaryEn.trim() ?? paragraphsId[idx] ?? "",
    }));

    const wordCount = Math.max(
      1,
      Math.round(bodyId.trim().split(/\s+/).filter(Boolean).length / 180)
    );
    const estMin = Math.max(2, wordCount);

    return {
      slug: slug.trim() || slugify(titleId || titleEn || `kegiatan-${Date.now()}`),
      category,
      status: targetStatus,
      publishedAt: publishedAt || todayIso(),
      updatedAt: existing?.updatedAt,
      eventDate:
        category === "events" && (eventDateId.trim() || eventDateEn.trim())
          ? {
              id: eventDateId.trim() || eventDateEn.trim(),
              en: eventDateEn.trim() || eventDateId.trim(),
            }
          : undefined,
      location: {
        id: locationId.trim() || "Aceh, Indonesia",
        en: locationEn.trim() || locationId.trim() || "Aceh, Indonesia",
      },
      readTime: { id: `${estMin} mnt baca`, en: `${estMin} min read` },
      author: {
        id: authorId.trim() || "Tim Program Natural Aceh",
        en: authorEn.trim() || authorId.trim() || "Natural Aceh Program Team",
      },
      title: {
        id: titleId.trim(),
        en: titleEn.trim() || titleId.trim(),
      },
      summary: {
        id: summaryId.trim(),
        en: summaryEn.trim() || summaryId.trim(),
      },
      body,
      heroImage: heroImage.trim() || "/images/activity-news.svg",
      altText: {
        id: altId.trim(),
        en: altEn.trim() || altId.trim(),
      },
      caption: {
        id: captionId.trim(),
        en: captionEn.trim() || captionId.trim(),
      },
      photoCredit: {
        id: creditId.trim(),
        en: creditEn.trim() || creditId.trim(),
      },
      consentStatus,
      revisionNote: noteOverride !== undefined ? noteOverride : revisionNote.trim() || undefined,
      relatedPrograms,
      relatedSdgs,
    };
  };

  const handleSaveWorkflow = (
    targetStatus: ArticleWorkflowStatus,
    requireRevisionNote = false
  ) => {
    if (!user) return;

    // RBAC defense in depth: Editor cannot directly Approve, Publish, or Archive
    if (
      !isApprover &&
      (targetStatus === "approved" ||
        targetStatus === "published" ||
        targetStatus === "archived")
    ) {
      setValidationErrors([
        "Peran Content Editor hanya dapat menyimpan sebagai Draft atau mengirim ke In Review.",
      ]);
      return;
    }

    const errs: string[] = [];

    if (!titleId.trim()) {
      errs.push("Judul Bahasa Indonesia wajib diisi.");
    }
    if (!summaryId.trim()) {
      errs.push("Ringkasan Bahasa Indonesia wajib diisi.");
    }
    if (!bodyId.trim()) {
      errs.push("Isi konten Bahasa Indonesia wajib diisi.");
    }
    if (!slug.trim()) {
      errs.push("Slug URL wajib diisi.");
    } else {
      const duplicate = articles.find(
        (a) => a.slug === slug.trim() && a.id !== existing?.id
      );
      if (duplicate) {
        errs.push(`Slug "${slug.trim()}" sudah digunakan oleh kegiatan lain.`);
      }
    }

    if (requireRevisionNote && !revisionNote.trim()) {
      errs.push("Mohon isi Catatan Revisi sebelum mengembalikan ke editor.");
    }

    // Strict US-14 / WCAG Publish Gate
    if (targetStatus === "published") {
      if (!altId.trim()) {
        errs.push(
          "Publikasi ditolak: Alt Text gambar (Bahasa Indonesia) wajib diisi demi standar aksesibilitas WCAG 2.2 AA."
        );
      }
      if (!captionId.trim() || !creditId.trim()) {
        errs.push(
          "Publikasi ditolak: Caption dan Kredit Fotografer wajib diisi sebelum tayang."
        );
      }
      if (consentStatus !== "approved") {
        errs.push(
          "Publikasi ditolak (US-14): Status Izin Narasumber (Consent Status) wajib berstatus 'Disetujui / Approved' sebelum konten dapat dipublikasikan."
        );
      }
    } else if (targetStatus === "in-review" || targetStatus === "approved") {
      if (!altId.trim()) {
        errs.push("Alt Text gambar wajib diisi untuk kelengkapan standar aksesibilitas.");
      }
      if (!captionId.trim() || !creditId.trim()) {
        errs.push("Caption dan Kredit Fotografer wajib diisi.");
      }
    }

    if (errs.length > 0) {
      setValidationErrors(errs);
      window.setTimeout(() => errorBoxRef.current?.focus(), 40);
      return;
    }

    setValidationErrors([]);
    const payload = buildArticlePayload(
      targetStatus,
      requireRevisionNote ? revisionNote.trim() : ""
    );

    const actor = { email: user.email, roleLabel: getRoleLabel(user.role) };

    if (mode === "create") {
      addArticle(payload, actor);
    } else if (existing) {
      updateArticle(
        existing.id,
        payload,
        actor,
        targetStatus !== existing.status ? "Ubah Status" : "Edit Kegiatan",
        requireRevisionNote
          ? `Diminta revisi (Draft): ${revisionNote.trim()}`
          : `Status: ${targetStatus} | Consent: ${consentStatus}`
      );
    }

    router.push("/portal-internal-na");
  };

  const handleLangTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      setLangTab((prev) => (prev === "id" ? "en" : "id"));
    }
  };

  if (mode === "edit" && isHydrated && !existing) {
    return (
      <AdminShell>
        <div className="rounded-[2px] border border-[#E2E8F0] bg-[#FFFFFF] p-8">
          <h1 className="text-xl font-bold text-[#1B4332]">
            Kegiatan tidak ditemukan
          </h1>
          <p className="mt-2 text-sm text-[#64748B]">
            ID kegiatan tidak tersedia pada penyimpanan saat ini.
          </p>
          <div className="mt-5">
            <Link
              href="/portal-internal-na"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4E89] hover:underline"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              <span>Kembali ke Dashboard</span>
            </Link>
          </div>
        </div>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      {/* Breadcrumb Back Link & Title */}
      <div className="mb-6">
        <Link
          href="/portal-internal-na"
          className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1D4E89] underline-offset-4 hover:text-[#1B4332] hover:underline"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          <span>Kembali ke Dashboard Kegiatan</span>
        </Link>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#1B4332] sm:text-3xl">
              {mode === "create"
                ? "Tambah Kegiatan Terbaru"
                : "Edit Kegiatan Terbaru"}
            </h1>
            {existing && (
              <p className="mt-1 text-xs text-[#64748B]">
                Status saat ini: <strong className="uppercase">{existing.status}</strong>
                {existing.updatedAt && ` · Terakhir diperbarui: ${existing.updatedAt}`}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setPreviewLang(langTab);
              previewDialogRef.current?.showModal();
            }}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-[2px] border border-[#1B4332] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-[#FAF7F2]"
          >
            <Eye aria-hidden="true" className="h-4 w-4" />
            <span>Preview (ID / EN)</span>
          </button>
        </div>
      </div>

      {/* Validation Errors Summary Box */}
      {validationErrors.length > 0 && (
        <div
          ref={errorBoxRef}
          tabIndex={-1}
          role="alert"
          aria-live="assertive"
          className="mb-6 rounded-[2px] border border-[#B91C1C]/40 bg-[#FEF2F2] p-5 text-sm text-[#B91C1C] outline-none"
        >
          <div className="flex items-center gap-2 font-bold">
            <AlertCircle aria-hidden="true" className="h-5 w-5 shrink-0" />
            <span>Mohon perbaiki kendala berikut sebelum menyimpan:</span>
          </div>
          <ul role="list" className="mt-2.5 list-disc space-y-1 pl-6 text-xs sm:text-sm">
            {validationErrors.map((err, idx) => (
              <li key={idx}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left 8 Columns: Bilingual Content + Media & Consent */}
        <div className="space-y-6 xl:col-span-8">
          {/* Card 1: Bilingual Content Tabs */}
          <section className="rounded-[2px] border border-[#E2E8F0] bg-[#FFFFFF] p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-2">
              <h2 className="text-base font-bold text-[#1B4332]">
                Konten Editorial Dwibahasa
              </h2>
              <div
                role="tablist"
                aria-label="Bahasa konten kegiatan"
                onKeyDown={handleLangTabKeyDown}
                className="flex"
              >
                <button
                  type="button"
                  role="tab"
                  id="editor-tab-id"
                  aria-selected={langTab === "id"}
                  onClick={() => setLangTab("id")}
                  className="na-tab"
                >
                  Bahasa Indonesia (ID)
                </button>
                <button
                  type="button"
                  role="tab"
                  id="editor-tab-en"
                  aria-selected={langTab === "en"}
                  onClick={() => setLangTab("en")}
                  className="na-tab"
                >
                  English (EN)
                </button>
              </div>
            </div>

            {/* Indonesian Panel */}
            <div
              role="tabpanel"
              aria-labelledby="editor-tab-id"
              hidden={langTab !== "id"}
            >
              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="field-title-id"
                    className="mb-1.5 block text-sm font-semibold text-[#1B4332]"
                  >
                    Judul (Bahasa Indonesia) *
                  </label>
                  <input
                    id="field-title-id"
                    type="text"
                    required
                    value={titleId}
                    onChange={(e) => handleTitleIdChange(e.target.value)}
                    placeholder="Contoh: Penanaman Mangrove Bersama Gampong Pesisir..."
                    className="min-h-[44px] w-full rounded-[2px] border border-[#CBD5E1] bg-[#FFFFFF] px-3.5 py-2 text-base text-[#1B4332]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="field-slug"
                    className="mb-1.5 block text-sm font-semibold text-[#1B4332]"
                  >
                    Slug URL Publik *
                  </label>
                  <div className="flex items-center rounded-[2px] border border-[#CBD5E1] bg-[#F8FAFC]">
                    <span className="px-3 text-xs font-medium text-[#64748B]">
                      /news/
                    </span>
                    <input
                      id="field-slug"
                      type="text"
                      required
                      value={slug}
                      onChange={(e) => {
                        setSlugTouched(true);
                        setSlug(slugify(e.target.value));
                      }}
                      placeholder="penanaman-mangrove-pesisir"
                      className="min-h-[44px] w-full border-l border-[#CBD5E1] bg-[#FFFFFF] px-3 py-2 font-mono text-sm text-[#1B4332]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="field-summary-id"
                    className="mb-1.5 block text-sm font-semibold text-[#1B4332]"
                  >
                    Ringkasan Singkat (ID) *
                  </label>
                  <textarea
                    id="field-summary-id"
                    rows={3}
                    required
                    value={summaryId}
                    onChange={(e) => setSummaryId(e.target.value)}
                    placeholder="Ringkasan 2–3 kalimat yang tampil di kartu beranda dan halaman News & Stories..."
                    className="w-full resize-y rounded-[2px] border border-[#CBD5E1] bg-[#FFFFFF] px-3.5 py-2.5 text-sm leading-relaxed text-[#1B4332]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="field-body-id"
                    className="mb-1.5 block text-sm font-semibold text-[#1B4332]"
                  >
                    Isi Konten Lengkap (ID) *
                  </label>
                  <textarea
                    id="field-body-id"
                    rows={7}
                    required
                    value={bodyId}
                    onChange={(e) => setBodyId(e.target.value)}
                    placeholder="Pisahkan antar paragraf dengan baris kosong..."
                    className="w-full resize-y rounded-[2px] border border-[#CBD5E1] bg-[#FFFFFF] px-3.5 py-2.5 text-sm leading-relaxed text-[#1B4332]"
                  />
                </div>
              </div>
            </div>

            {/* English Panel */}
            <div
              role="tabpanel"
              aria-labelledby="editor-tab-en"
              hidden={langTab !== "en"}
            >
              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="field-title-en"
                    className="mb-1.5 block text-sm font-semibold text-[#1B4332]"
                  >
                    Title (English)
                  </label>
                  <input
                    id="field-title-en"
                    type="text"
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    placeholder="If left empty, Indonesian title is used as fallback"
                    className="min-h-[44px] w-full rounded-[2px] border border-[#CBD5E1] bg-[#FFFFFF] px-3.5 py-2 text-base text-[#1B4332]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="field-summary-en"
                    className="mb-1.5 block text-sm font-semibold text-[#1B4332]"
                  >
                    Summary (English)
                  </label>
                  <textarea
                    id="field-summary-en"
                    rows={3}
                    value={summaryEn}
                    onChange={(e) => setSummaryEn(e.target.value)}
                    placeholder="2–3 sentence English summary..."
                    className="w-full resize-y rounded-[2px] border border-[#CBD5E1] bg-[#FFFFFF] px-3.5 py-2.5 text-sm leading-relaxed text-[#1B4332]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="field-body-en"
                    className="mb-1.5 block text-sm font-semibold text-[#1B4332]"
                  >
                    Full Content (English)
                  </label>
                  <textarea
                    id="field-body-en"
                    rows={7}
                    value={bodyEn}
                    onChange={(e) => setBodyEn(e.target.value)}
                    placeholder="Separate paragraphs with a blank line..."
                    className="w-full resize-y rounded-[2px] border border-[#CBD5E1] bg-[#FFFFFF] px-3.5 py-2.5 text-sm leading-relaxed text-[#1B4332]"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Card 2: Media & Community Consent Validation (US-14) */}
          <section className="rounded-[2px] border border-[#E2E8F0] bg-[#FFFFFF] p-6">
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
              <ShieldCheck
                aria-hidden="true"
                className="h-5 w-5 text-[#1B4332]"
              />
              <h2 className="text-base font-bold text-[#1B4332]">
                Media & Validasi Persetujuan Komunitas (Consent — US-14)
              </h2>
            </div>

            <div className="mt-5 space-y-5">
              {/* Image URL + Preset Picker */}
              <div>
                <label
                  htmlFor="field-image-url"
                  className="mb-1.5 block text-sm font-semibold text-[#1B4332]"
                >
                  URL Gambar Utama
                </label>
                <input
                  id="field-image-url"
                  type="text"
                  value={heroImage}
                  onChange={(e) => setHeroImage(e.target.value)}
                  className="min-h-[42px] w-full rounded-[2px] border border-[#CBD5E1] bg-[#FFFFFF] px-3 py-2 font-mono text-xs text-[#1B4332]"
                />
                <p className="mt-2 text-xs font-medium text-[#64748B]">
                  Atau pilih preset visual lokal:
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {PRESET_IMAGES.map((preset) => (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() => setHeroImage(preset.url)}
                      aria-pressed={heroImage === preset.url}
                      className={`cursor-pointer overflow-hidden rounded-[2px] border p-1.5 text-left text-[11px] font-medium transition-colors ${
                        heroImage === preset.url
                          ? "border-[#1D4E89] bg-[#E8F0FA] text-[#1D4E89]"
                          : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#1B4332]"
                      }`}
                    >
                      <img
                        src={preset.url}
                        alt=""
                        className="aspect-[3/2] w-full rounded-[2px] object-cover"
                      />
                      <span className="mt-1 block truncate">{preset.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Mandatory Alt Text (WCAG 2.2 AA) */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="field-alt-id"
                    className="mb-1.5 block text-sm font-semibold text-[#1B4332]"
                  >
                    Alt Text Gambar (ID — Wajib WCAG) *
                  </label>
                  <input
                    id="field-alt-id"
                    type="text"
                    required
                    value={altId}
                    onChange={(e) => setAltId(e.target.value)}
                    placeholder="Deskripsikan isi visual secara objektif..."
                    className="min-h-[42px] w-full rounded-[2px] border border-[#CBD5E1] bg-[#FFFFFF] px-3 py-2 text-sm text-[#1B4332]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="field-alt-en"
                    className="mb-1.5 block text-sm font-semibold text-[#1B4332]"
                  >
                    Image Alt Text (EN)
                  </label>
                  <input
                    id="field-alt-en"
                    type="text"
                    value={altEn}
                    onChange={(e) => setAltEn(e.target.value)}
                    placeholder="Objective visual description..."
                    className="min-h-[42px] w-full rounded-[2px] border border-[#CBD5E1] bg-[#FFFFFF] px-3 py-2 text-sm text-[#1B4332]"
                  />
                </div>
              </div>

              {/* Mandatory Caption & Credit */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="field-caption-id"
                    className="mb-1.5 block text-sm font-semibold text-[#1B4332]"
                  >
                    Caption Foto (ID) *
                  </label>
                  <input
                    id="field-caption-id"
                    type="text"
                    required
                    value={captionId}
                    onChange={(e) => setCaptionId(e.target.value)}
                    placeholder="Konteks singkat foto kegiatan..."
                    className="min-h-[42px] w-full rounded-[2px] border border-[#CBD5E1] bg-[#FFFFFF] px-3 py-2 text-sm text-[#1B4332]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="field-credit-id"
                    className="mb-1.5 block text-sm font-semibold text-[#1B4332]"
                  >
                    Kredit Fotografer (ID) *
                  </label>
                  <input
                    id="field-credit-id"
                    type="text"
                    required
                    value={creditId}
                    onChange={(e) => setCreditId(e.target.value)}
                    className="min-h-[42px] w-full rounded-[2px] border border-[#CBD5E1] bg-[#FFFFFF] px-3 py-2 text-sm text-[#1B4332]"
                  />
                </div>
              </div>

              {/* Consent Status Dropdown */}
              <div className="rounded-[2px] border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <label
                  htmlFor="field-consent-status"
                  className="mb-1.5 block text-sm font-semibold text-[#1B4332]"
                >
                  Status Izin Narasumber (Consent Status) *
                </label>
                <select
                  id="field-consent-status"
                  value={consentStatus}
                  onChange={(e) =>
                    setConsentStatus(e.target.value as ConsentStatus)
                  }
                  className="na-select !min-h-[42px] !text-sm"
                >
                  <option value="approved">Disetujui / Approved</option>
                  <option value="pending">Menunggu Izin / Pending</option>
                  <option value="not-cleared">Belum Ada Izin / Not Cleared</option>
                </select>
                <p className="mt-2 text-xs text-[#64748B]">
                  Aturan ketat: Sistem hanya mengizinkan publikasi (
                  <strong>Published</strong>) jika Alt Text terisi dan status
                  consent adalah <strong>Disetujui / Approved</strong>.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Right 4 Columns: Metadata, Relations & RBAC Workflow Panel */}
        <div className="space-y-6 xl:col-span-4">
          {/* Workflow Actions Card (RBAC-aware) */}
          <section className="rounded-[2px] border border-[#1B4332]/25 bg-[#FFFFFF] p-6">
            <h2 className="text-base font-bold text-[#1B4332]">
              Alur Persetujuan ({user ? getRoleLabel(user.role) : ""})
            </h2>
            <p className="mt-1 text-xs text-[#64748B]">
              {isApprover
                ? "Anda memiliki akses penuh untuk menyetujui, meminta revisi, memublikasikan, atau mengarsipkan kegiatan."
                : "Sebagai Content Editor, Anda dapat menyimpan Draft atau mengirim konten ke tahap In Review untuk ditinjau Approver."}
            </p>

            {/* Approver Revision Note Field */}
            {isApprover && (
              <div className="mt-4">
                <label
                  htmlFor="field-revision-note"
                  className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                >
                  Catatan Revisi (jika meminta revisi)
                </label>
                <textarea
                  id="field-revision-note"
                  rows={2}
                  value={revisionNote}
                  onChange={(e) => setRevisionNote(e.target.value)}
                  placeholder="Contoh: Lengkapi Alt Text dan konfirmasi izin foto warga..."
                  className="w-full rounded-[2px] border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs text-[#1B4332]"
                />
              </div>
            )}

            <div className="mt-5 flex flex-col gap-2.5">
              {/* Available to both Editor & Approver */}
              <button
                type="button"
                onClick={() => handleSaveWorkflow("draft")}
                className="min-h-[42px] w-full cursor-pointer rounded-[2px] border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#1B4332] hover:border-[#1B4332] hover:bg-[#FFFFFF]"
              >
                Simpan Draft
              </button>

              {!isApprover && (
                <button
                  type="button"
                  onClick={() => handleSaveWorkflow("in-review")}
                  className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[2px] bg-[#1D4E89] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FAF7F2] hover:bg-[#1B4332]"
                >
                  <Send aria-hidden="true" className="h-4 w-4" />
                  <span>Kirim untuk Review (In Review)</span>
                </button>
              )}

              {/* Approver / Super Admin Only Controls */}
              {isApprover && (
                <>
                  <button
                    type="button"
                    onClick={() => handleSaveWorkflow("draft", true)}
                    className="min-h-[40px] w-full cursor-pointer rounded-[2px] border border-[#B45309]/40 bg-[#FEF3C7] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#B45309] hover:bg-[#FDE68A]"
                  >
                    Minta Revisi (Kembalikan ke Draft)
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSaveWorkflow("approved")}
                    className="min-h-[42px] w-full cursor-pointer rounded-[2px] border border-[#1D4E89] bg-[#E8F0FA] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#1D4E89] hover:bg-[#1D4E89] hover:text-[#FFFFFF]"
                  >
                    Setujui (Approved)
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSaveWorkflow("published")}
                    className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-[2px] bg-[#1D4E89] px-4 py-2.5 font-[family-name:var(--font-heading)] text-lg font-extrabold uppercase tracking-wider text-[#FAF7F2] transition-colors hover:bg-[#1B4332]"
                  >
                    <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                    <span>Publikasikan (Published)</span>
                  </button>

                  {mode === "edit" && (
                    <button
                      type="button"
                      onClick={() => handleSaveWorkflow("archived")}
                      className="min-h-[40px] w-full cursor-pointer rounded-[2px] border border-[#B91C1C]/35 bg-[#FEF2F2] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#B91C1C] hover:bg-[#B91C1C] hover:text-[#FFFFFF]"
                    >
                      Arsipkan (Archived)
                    </button>
                  )}
                </>
              )}
            </div>
          </section>

          {/* Metadata & Relations Card */}
          <section className="rounded-[2px] border border-[#E2E8F0] bg-[#FFFFFF] p-6 space-y-4">
            <h2 className="text-base font-bold text-[#1B4332]">
              Metadata & Relasi
            </h2>

            <div>
              <label
                htmlFor="field-category"
                className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#1B4332]"
              >
                Kategori *
              </label>
              <select
                id="field-category"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as NewsCategoryKey)
                }
                className="na-select !min-h-[42px] !text-sm"
              >
                {NEWS_CATEGORIES.filter((c) => c.key !== "all").map((c) => (
                  <option key={c.key} value={c.key}>
                    {c.label.en}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="field-date"
                className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#1B4332]"
              >
                Tanggal Publikasi / Kegiatan *
              </label>
              <input
                id="field-date"
                type="date"
                value={publishedAt}
                onChange={(e) => setPublishedAt(e.target.value)}
                className="min-h-[42px] w-full rounded-[2px] border border-[#CBD5E1] bg-[#FFFFFF] px-3 py-2 text-sm text-[#1B4332] na-tabular"
              />
            </div>

            {category === "events" && (
              <div>
                <label
                  htmlFor="field-event-date"
                  className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#1B4332]"
                >
                  Waktu & Jadwal Event (ID)
                </label>
                <input
                  id="field-event-date"
                  type="text"
                  value={eventDateId}
                  onChange={(e) => setEventDateId(e.target.value)}
                  placeholder="Contoh: 18 Januari 2027 · 08.30–12.30 WIB"
                  className="min-h-[42px] w-full rounded-[2px] border border-[#CBD5E1] bg-[#FFFFFF] px-3 py-2 text-sm text-[#1B4332]"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="field-location-id"
                className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#1B4332]"
              >
                Wilayah Administratif (Tanpa GPS Sensitif)
              </label>
              <input
                id="field-location-id"
                type="text"
                value={locationId}
                onChange={(e) => {
                  setLocationId(e.target.value);
                  setLocationEn(e.target.value);
                }}
                placeholder="Banda Aceh, Aceh Besar..."
                className="min-h-[42px] w-full rounded-[2px] border border-[#CBD5E1] bg-[#FFFFFF] px-3 py-2 text-sm text-[#1B4332]"
              />
            </div>

            <div>
              <label
                htmlFor="field-author-id"
                className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#1B4332]"
              >
                Penulis / Unit
              </label>
              <input
                id="field-author-id"
                type="text"
                value={authorId}
                onChange={(e) => {
                  setAuthorId(e.target.value);
                  setAuthorEn(e.target.value);
                }}
                className="min-h-[42px] w-full rounded-[2px] border border-[#CBD5E1] bg-[#FFFFFF] px-3 py-2 text-sm text-[#1B4332]"
              />
            </div>

            {/* Related Programs Multi-select */}
            <fieldset className="border-t border-[#E2E8F0] pt-4">
              <legend className="text-xs font-semibold uppercase tracking-wider text-[#1B4332]">
                Program Terkait
              </legend>
              <div className="mt-2.5 space-y-2">
                {PROGRAMS_DATA.map((prog) => (
                  <label
                    key={prog.slug}
                    className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#334155]"
                  >
                    <input
                      type="checkbox"
                      checked={relatedPrograms.includes(prog.slug)}
                      onChange={() => toggleProgram(prog.slug)}
                      className="h-4 w-4 rounded-[2px] accent-[#1B4332]"
                    />
                    <span>{prog.title.en}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Related SDGs Multi-select */}
            <fieldset className="border-t border-[#E2E8F0] pt-4">
              <legend className="text-xs font-semibold uppercase tracking-wider text-[#1B4332]">
                SDGs Terkait (Prioritas & Program)
              </legend>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {ACTIVE_SDG_NUMBERS.map((num) => (
                  <label
                    key={num}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border px-2.5 py-1 text-xs font-semibold na-tabular ${
                      relatedSdgs.includes(num)
                        ? "border-[#1B4332] bg-[#1B4332] text-[#FAF7F2]"
                        : "border-[#CBD5E1] bg-[#F8FAFC] text-[#475569]"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={relatedSdgs.includes(num)}
                      onChange={() => toggleSdg(num)}
                      className="sr-only"
                    />
                    <span>SDG {num}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </section>
        </div>
      </div>

      {/* Live Preview Modal (<dialog>) */}
      <dialog
        ref={previewDialogRef}
        aria-labelledby="editor-preview-title"
        onClick={(e) => {
          if (e.target === previewDialogRef.current) {
            previewDialogRef.current?.close();
          }
        }}
        className="m-auto w-[min(94vw,760px)] max-h-[88vh] overflow-y-auto rounded-[2px] border border-[#CBD5E1] bg-[#FAF7F2] p-0 text-[#334155] shadow-2xl backdrop:bg-[#1B4332]/55"
      >
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DFD7] bg-[#FFFFFF] px-6 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
              Pratinjau Artikel ({previewLang.toUpperCase()})
            </p>
            <h2
              id="editor-preview-title"
              className="text-base font-bold text-[#1B4332]"
            >
              {(previewLang === "id" ? titleId : titleEn || titleId) ||
                "(Belum ada judul)"}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-[2px] border border-[#E2DFD7] p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setPreviewLang("id")}
                aria-pressed={previewLang === "id"}
                className={`cursor-pointer rounded-[2px] px-2.5 py-1 ${
                  previewLang === "id"
                    ? "bg-[#1B4332] text-[#FAF7F2]"
                    : "text-[#64748B]"
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setPreviewLang("en")}
                aria-pressed={previewLang === "en"}
                className={`cursor-pointer rounded-[2px] px-2.5 py-1 ${
                  previewLang === "en"
                    ? "bg-[#1B4332] text-[#FAF7F2]"
                    : "text-[#64748B]"
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => previewDialogRef.current?.close()}
              aria-label="Tutup pratinjau"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[2px] border border-[#E2DFD7] text-[#1B4332] hover:bg-[#EFEAE1]"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-5 p-6">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-[2px] bg-[#EFEAE1]">
            <img
              src={heroImage || "/images/activity-news.svg"}
              alt={previewLang === "id" ? altId : altEn || altId}
              className="h-full w-full object-cover"
            />
          </div>
          <p className="text-xs text-[#64748B]">
            {(previewLang === "id" ? captionId : captionEn || captionId) ||
              "(Belum ada caption)"}{" "}
            —{" "}
            <strong>
              {(previewLang === "id" ? creditId : creditEn || creditId) ||
                "(Belum ada kredit)"}
            </strong>
          </p>

          <p className="text-base font-medium leading-relaxed text-[#1B4332]">
            {(previewLang === "id" ? summaryId : summaryEn || summaryId) ||
              "(Belum ada ringkasan)"}
          </p>

          <div className="max-w-[660px] space-y-4 text-[15px] leading-[1.65]">
            {((previewLang === "id" ? bodyId : bodyEn || bodyId) || "(Belum ada isi konten)")
              .split(/\n{2,}/)
              .map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
          </div>
        </div>
      </dialog>
    </AdminShell>
  );
}
