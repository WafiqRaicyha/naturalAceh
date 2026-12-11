"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Archive,
  ClipboardList,
  Edit3,
  Eye,
  FileText,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  X,
} from "lucide-react";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { useNewsContent } from "@/context/NewsContentContext";
import { getRoleLabel } from "@/lib/auth";
import {
  NEWS_CATEGORIES,
  formatArticleDate,
  getNewsCategoryMeta,
  type ArticleWorkflowStatus,
  type ConsentStatus,
  type NewsArticle,
  type NewsCategoryKey,
} from "@/data/newsData";
import { AdminShell } from "@/components/admin/AdminShell";
import { Button } from "@/components/ui/Button";

const WORKFLOW_BADGE: Record<
  ArticleWorkflowStatus,
  { label: string; className: string }
> = {
  published: {
    label: "Published",
    className: "bg-[#E6F4EC] text-[#15803D] border-[#15803D]/25",
  },
  approved: {
    label: "Approved",
    className: "bg-[#E8F0FA] text-[#1D4E89] border-[#1D4E89]/25",
  },
  "in-review": {
    label: "In Review",
    className: "bg-[#FEF3C7] text-[#B45309] border-[#B45309]/25",
  },
  draft: {
    label: "Draft",
    className: "bg-[#F1F5F9] text-[#475569] border-[#475569]/25",
  },
  archived: {
    label: "Archived",
    className: "bg-[#FEE2E2] text-[#B91C1C] border-[#B91C1C]/25",
  },
};

const CONSENT_BADGE: Record<
  ConsentStatus,
  { label: string; className: string }
> = {
  approved: {
    label: "Disetujui",
    className: "bg-[#E6F4EC] text-[#15803D]",
  },
  pending: {
    label: "Menunggu Izin",
    className: "bg-[#FEF3C7] text-[#B45309]",
  },
  "not-cleared": {
    label: "Belum Ada Izin",
    className: "bg-[#FEE2E2] text-[#B91C1C]",
  },
};

function formatAuditTimestamp(iso: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function AdminDashboardView() {
  const { user } = useAdminAuth();
  const { articles, auditLogs, archiveArticle, resetToSeedData } =
    useNewsContent();

  const [activeTab, setActiveTab] = useState<"activities" | "audit">(
    "activities"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | ArticleWorkflowStatus
  >("all");
  const [categoryFilter, setCategoryFilter] = useState<
    "all" | NewsCategoryKey
  >("all");
  const [previewArticle, setPreviewArticle] = useState<NewsArticle | null>(
    null
  );
  const [previewLang, setPreviewLang] = useState<"id" | "en">("id");
  const [statusToast, setStatusToast] = useState<string | null>(null);

  const previewDialogRef = useRef<HTMLDialogElement | null>(null);
  const resetDialogRef = useRef<HTMLDialogElement | null>(null);

  const isApprover = user?.role === "super_admin";

  const stats = useMemo(() => {
    return {
      published: articles.filter((a) => a.status === "published").length,
      inReview: articles.filter((a) => a.status === "in-review").length,
      draft: articles.filter((a) => a.status === "draft").length,
      archived: articles.filter((a) => a.status === "archived").length,
    };
  }, [articles]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((art) => {
      if (statusFilter !== "all" && art.status !== statusFilter) return false;
      if (categoryFilter !== "all" && art.category !== categoryFilter) {
        return false;
      }
      if (q) {
        const hay = `${art.title.id} ${art.title.en} ${art.slug}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [articles, searchQuery, statusFilter, categoryFilter]);

  const openPreview = (article: NewsArticle) => {
    setPreviewArticle(article);
    setPreviewLang("id");
    previewDialogRef.current?.showModal();
  };

  const handleArchive = (article: NewsArticle) => {
    if (!user || !isApprover) return;
    archiveArticle(article.id, {
      email: user.email,
      roleLabel: getRoleLabel(user.role),
    });
    setStatusToast(`"${article.title.id}" telah diarsipkan.`);
  };

  const handleConfirmReset = () => {
    if (!user) return;
    resetToSeedData({
      email: user.email,
      roleLabel: getRoleLabel(user.role),
    });
    resetDialogRef.current?.close();
    setStatusToast("Data kegiatan berhasil dikembalikan ke data awal.");
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!isApprover) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveTab((prev) => (prev === "activities" ? "audit" : "activities"));
    }
  };

  return (
    <AdminShell>
      {/* Top Title & Action Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1B4332] sm:text-3xl">
            Dashboard Kegiatan Terbaru
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Kelola berita lapangan, cerita perubahan, jadwal kegiatan, serta
            verifikasi persetujuan media (consent).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => resetDialogRef.current?.showModal()}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-[2px] border border-[#CBD5E1] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-[#475569] transition-colors hover:border-[#1B4332] hover:text-[#1B4332]"
          >
            <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Reset ke Data Awal</span>
          </button>

          <Button href="/portal-internal-na/kegiatan/baru" variant="primary" size="sm">
            <Plus aria-hidden="true" className="h-4 w-4" />
            <span>Tambah Kegiatan Terbaru</span>
          </Button>
        </div>
      </div>

      {/* Live Status Toast */}
      {statusToast && (
        <div
          role="status"
          aria-live="polite"
          className="mt-5 flex items-center justify-between gap-3 rounded-[2px] border border-[#15803D]/30 bg-[#E6F4EC] px-4 py-3 text-sm font-medium text-[#15803D]"
        >
          <span>{statusToast}</span>
          <button
            type="button"
            onClick={() => setStatusToast(null)}
            aria-label="Tutup notifikasi"
            className="cursor-pointer rounded-[2px] p-1 hover:bg-[#15803D]/10"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Accessible Dashboard Tablist */}
      <div
        role="tablist"
        aria-label="Navigasi modul dashboard"
        onKeyDown={handleTabKeyDown}
        className="mt-6 flex overflow-x-auto border-b border-[#E2E8F0]"
      >
        <button
          type="button"
          role="tab"
          id="tab-activities"
          aria-selected={activeTab === "activities"}
          onClick={() => setActiveTab("activities")}
          className="na-tab"
        >
          <FileText aria-hidden="true" className="h-4 w-4" />
          <span>Daftar Kegiatan ({articles.length})</span>
        </button>

        {isApprover ? (
          <button
            type="button"
            role="tab"
            id="tab-audit"
            aria-selected={activeTab === "audit"}
            onClick={() => setActiveTab("audit")}
            className="na-tab"
          >
            <ClipboardList aria-hidden="true" className="h-4 w-4" />
            <span>Audit Log ({auditLogs.length})</span>
          </button>
        ) : (
          <div className="ml-auto flex items-center gap-1.5 px-3 text-xs text-[#64748B]">
            <ShieldAlert aria-hidden="true" className="h-3.5 w-3.5 text-[#B45309]" />
            <span>Audit Log hanya dapat diakses oleh Super Admin / Approver</span>
          </div>
        )}
      </div>

      {/* TAB PANEL 1: Activities Overview & CRUD Table */}
      <div
        role="tabpanel"
        aria-labelledby="tab-activities"
        hidden={activeTab !== "activities"}
      >
        <div className="pt-6">
          {/* 4 Summary Stat Cards */}
          <ul
            role="list"
            className="grid grid-cols-2 gap-4 lg:grid-cols-4"
          >
            <li className="rounded-[2px] border border-[#E2E8F0] bg-[#FFFFFF] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Published
              </p>
              <p className="na-impact-number mt-2 text-4xl text-[#15803D]">
                {stats.published}
              </p>
            </li>
            <li className="rounded-[2px] border border-[#E2E8F0] bg-[#FFFFFF] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                In Review
              </p>
              <p className="na-impact-number mt-2 text-4xl text-[#B45309]">
                {stats.inReview}
              </p>
            </li>
            <li className="rounded-[2px] border border-[#E2E8F0] bg-[#FFFFFF] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Draft
              </p>
              <p className="na-impact-number mt-2 text-4xl text-[#475569]">
                {stats.draft}
              </p>
            </li>
            <li className="rounded-[2px] border border-[#E2E8F0] bg-[#FFFFFF] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Archived
              </p>
              <p className="na-impact-number mt-2 text-4xl text-[#B91C1C]">
                {stats.archived}
              </p>
            </li>
          </ul>

          {/* Search & Filters */}
          <div className="mt-6 grid grid-cols-1 gap-4 rounded-[2px] border border-[#E2E8F0] bg-[#FFFFFF] p-4 sm:grid-cols-12">
            <div className="sm:col-span-6">
              <label
                htmlFor="admin-search"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1B4332]"
              >
                Cari Judul atau Slug
              </label>
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                />
                <input
                  id="admin-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Ketik judul kegiatan..."
                  className="min-h-[42px] w-full rounded-[2px] border border-[#CBD5E1] bg-[#FFFFFF] py-2 pr-3 pl-9 text-sm text-[#1B4332]"
                />
              </div>
            </div>

            <div className="sm:col-span-3">
              <label
                htmlFor="admin-status-filter"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1B4332]"
              >
                Status Workflow
              </label>
              <select
                id="admin-status-filter"
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(
                    e.target.value as "all" | ArticleWorkflowStatus
                  )
                }
                className="na-select !min-h-[42px] !text-sm"
              >
                <option value="all">Semua Status</option>
                <option value="published">Published</option>
                <option value="approved">Approved</option>
                <option value="in-review">In Review</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div className="sm:col-span-3">
              <label
                htmlFor="admin-cat-filter"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1B4332]"
              >
                Kategori
              </label>
              <select
                id="admin-cat-filter"
                value={categoryFilter}
                onChange={(e) =>
                  setCategoryFilter(e.target.value as "all" | NewsCategoryKey)
                }
                className="na-select !min-h-[42px] !text-sm"
              >
                {NEWS_CATEGORIES.map((c) => (
                  <option key={c.key} value={c.key}>
                    {c.label.id}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Activities CRUD Table */}
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="admin-table-caption"
            className="mt-6 overflow-x-auto rounded-[2px] border border-[#E2E8F0] bg-[#FFFFFF]"
          >
            <table className="w-full min-w-[920px] border-collapse text-left text-sm na-tabular">
              <caption
                id="admin-table-caption"
                className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Menampilkan {filteredArticles.length} dari {articles.length}{" "}
                kegiatan
              </caption>
              <thead className="bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-[#475569]">
                <tr>
                  <th scope="col" className="border-b border-[#E2E8F0] px-4 py-3">
                    Judul (ID / EN)
                  </th>
                  <th scope="col" className="border-b border-[#E2E8F0] px-4 py-3">
                    Kategori
                  </th>
                  <th scope="col" className="border-b border-[#E2E8F0] px-4 py-3">
                    Tanggal
                  </th>
                  <th scope="col" className="border-b border-[#E2E8F0] px-4 py-3">
                    Status
                  </th>
                  <th scope="col" className="border-b border-[#E2E8F0] px-4 py-3">
                    Izin Media (Consent)
                  </th>
                  <th scope="col" className="border-b border-[#E2E8F0] px-4 py-3">
                    Diperbarui
                  </th>
                  <th scope="col" className="border-b border-[#E2E8F0] px-4 py-3 text-right">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filteredArticles.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-10 text-center text-sm text-[#64748B]"
                    >
                      Tidak ada kegiatan yang sesuai dengan filter saat ini.
                    </td>
                  </tr>
                ) : (
                  filteredArticles.map((art) => {
                    const cat = getNewsCategoryMeta(art.category);
                    const wf = WORKFLOW_BADGE[art.status];
                    const consent = CONSENT_BADGE[art.consentStatus];

                    return (
                      <tr key={art.id} className="hover:bg-[#F8FAFC]">
                        <th
                          scope="row"
                          className="max-w-[300px] px-4 py-3.5 align-top font-semibold text-[#1B4332]"
                        >
                          <p className="line-clamp-2">{art.title.id}</p>
                          <p className="mt-0.5 line-clamp-1 text-xs font-normal text-[#64748B]">
                            EN: {art.title.en}
                          </p>
                          {art.revisionNote && (
                            <p className="mt-1.5 rounded-[2px] bg-[#FEF3C7] px-2 py-1 text-[11px] font-medium text-[#B45309]">
                              Revisi: {art.revisionNote}
                            </p>
                          )}
                        </th>
                        <td className="px-4 py-3.5 align-top">
                          <span
                            className="inline-block border-b-2 pb-0.5 text-xs font-semibold text-[#1B4332]"
                            style={{ borderBottomColor: cat.accentColor }}
                          >
                            {cat.label.en}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 align-top text-xs text-[#475569]">
                          {formatArticleDate(art.publishedAt, "id")}
                        </td>
                        <td className="px-4 py-3.5 align-top">
                          <span
                            className={`inline-flex rounded-[2px] border px-2 py-0.5 text-[11px] font-semibold ${wf.className}`}
                          >
                            {wf.label}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 align-top">
                          <span
                            className={`inline-flex rounded-[2px] px-2 py-0.5 text-[11px] font-semibold ${consent.className}`}
                          >
                            {consent.label}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 align-top text-xs text-[#64748B]">
                          {art.updatedAt
                            ? formatArticleDate(art.updatedAt, "id")
                            : "—"}
                        </td>
                        <td className="px-4 py-3.5 align-top text-right">
                          <div className="inline-flex items-center justify-end gap-1.5">
                            <Link
                              href={`/portal-internal-na/kegiatan/${art.id}/edit`}
                              className="inline-flex min-h-[32px] items-center gap-1 rounded-[2px] border border-[#CBD5E1] bg-[#FFFFFF] px-2.5 py-1 text-xs font-semibold text-[#1D4E89] hover:border-[#1D4E89] hover:bg-[#E8F0FA]"
                            >
                              <Edit3 aria-hidden="true" className="h-3.5 w-3.5" />
                              <span>Edit</span>
                            </Link>

                            <button
                              type="button"
                              onClick={() => openPreview(art)}
                              className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-[2px] border border-[#CBD5E1] bg-[#FFFFFF] px-2.5 py-1 text-xs font-semibold text-[#1B4332] hover:border-[#1B4332] hover:bg-[#F1F5F9]"
                            >
                              <Eye aria-hidden="true" className="h-3.5 w-3.5" />
                              <span>Preview</span>
                            </button>

                            {isApprover && art.status !== "archived" && (
                              <button
                                type="button"
                                onClick={() => handleArchive(art)}
                                className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-[2px] border border-[#B91C1C]/30 bg-[#FEF2F2] px-2.5 py-1 text-xs font-semibold text-[#B91C1C] hover:bg-[#B91C1C] hover:text-[#FFFFFF]"
                              >
                                <Archive aria-hidden="true" className="h-3.5 w-3.5" />
                                <span>Arsipkan</span>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* TAB PANEL 2: Audit Log (Super Admin / Approver only) */}
      {isApprover && (
        <div
          role="tabpanel"
          aria-labelledby="tab-audit"
          hidden={activeTab !== "audit"}
        >
          <div className="pt-6">
            <div
              tabIndex={0}
              role="region"
              aria-labelledby="audit-table-caption"
              className="overflow-x-auto rounded-[2px] border border-[#E2E8F0] bg-[#FFFFFF]"
            >
              <table className="w-full min-w-[780px] border-collapse text-left text-sm na-tabular">
                <caption
                  id="audit-table-caption"
                  className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#475569]"
                >
                  Log Aktivitas Kronologis Portal Internal (US-15 — Simulasi)
                </caption>
                <thead className="bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  <tr>
                    <th scope="col" className="border-b border-[#E2E8F0] px-4 py-3">
                      Waktu
                    </th>
                    <th scope="col" className="border-b border-[#E2E8F0] px-4 py-3">
                      Pengguna & Peran
                    </th>
                    <th scope="col" className="border-b border-[#E2E8F0] px-4 py-3">
                      Jenis Aksi
                    </th>
                    <th scope="col" className="border-b border-[#E2E8F0] px-4 py-3">
                      Objek & Keterangan
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {auditLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-[#F8FAFC]">
                      <td className="whitespace-nowrap px-4 py-3 align-top text-xs text-[#64748B]">
                        {formatAuditTimestamp(log.timestamp)}
                      </td>
                      <td className="px-4 py-3 align-top text-xs">
                        <p className="font-semibold text-[#1B4332]">
                          {log.actorEmail}
                        </p>
                        <p className="text-[#64748B]">{log.actorRole}</p>
                      </td>
                      <td className="px-4 py-3 align-top">
                        <span
                          className={`inline-flex rounded-[2px] px-2 py-0.5 text-[11px] font-semibold ${
                            log.action.includes("Gagal")
                              ? "bg-[#FEE2E2] text-[#B91C1C]"
                              : log.action === "Login"
                                ? "bg-[#E6F4EC] text-[#15803D]"
                                : "bg-[#E8F0FA] text-[#1D4E89]"
                          }`}
                        >
                          {log.action}
                        </span>
                      </td>
                      <td className="px-4 py-3 align-top text-xs">
                        <p className="font-semibold text-[#1B4332]">
                          {log.targetTitle}
                        </p>
                        {log.details && (
                          <p className="mt-0.5 text-[#64748B]">{log.details}</p>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Preview Article Modal (<dialog>) */}
      <dialog
        ref={previewDialogRef}
        aria-labelledby="preview-dialog-heading"
        onClick={(e) => {
          if (e.target === previewDialogRef.current) {
            previewDialogRef.current?.close();
          }
        }}
        className="m-auto w-[min(94vw,760px)] max-h-[88vh] overflow-y-auto rounded-[2px] border border-[#CBD5E1] bg-[#FAF7F2] p-0 text-[#334155] shadow-2xl backdrop:bg-[#1B4332]/55"
      >
        {previewArticle && (
          <>
            <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DFD7] bg-[#FFFFFF] px-6 py-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Simulasi Pratinjau Publik ({previewArticle.status})
                </p>
                <h2
                  id="preview-dialog-heading"
                  className="text-base font-bold text-[#1B4332]"
                >
                  {previewArticle.title[previewLang]}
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
                  src={previewArticle.heroImage}
                  alt={previewArticle.altText[previewLang]}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="text-xs text-[#64748B]">
                {previewArticle.caption[previewLang]} —{" "}
                <strong>{previewArticle.photoCredit[previewLang]}</strong>
              </p>

              <p className="text-base font-medium leading-relaxed text-[#1B4332]">
                {previewArticle.summary[previewLang]}
              </p>

              <div className="max-w-[660px] space-y-4 text-[15px] leading-[1.65]">
                {previewArticle.body.map((para, i) => (
                  <p key={i}>{para[previewLang]}</p>
                ))}
              </div>
            </div>
          </>
        )}
      </dialog>

      {/* Confirm Reset to Seed Data Modal */}
      <dialog
        ref={resetDialogRef}
        aria-labelledby="reset-dialog-title"
        onClick={(e) => {
          if (e.target === resetDialogRef.current) {
            resetDialogRef.current?.close();
          }
        }}
        className="m-auto w-[min(92vw,440px)] rounded-[2px] border border-[#CBD5E1] bg-[#FFFFFF] p-6 text-[#334155] shadow-2xl backdrop:bg-[#1B4332]/55"
      >
        <h2
          id="reset-dialog-title"
          className="text-lg font-bold text-[#1B4332]"
        >
          Reset Data Kegiatan ke Data Awal?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
          Seluruh perubahan lokal yang disimpan di peramban (localStorage) akan
          dikembalikan ke daftar contoh awal Natural Aceh.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => resetDialogRef.current?.close()}
            className="min-h-[40px] cursor-pointer rounded-[2px] border border-[#CBD5E1] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#475569] hover:bg-[#F8FAFC]"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleConfirmReset}
            className="min-h-[40px] cursor-pointer rounded-[2px] bg-[#B91C1C] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] hover:bg-[#991B1B]"
          >
            Ya, Reset Data
          </button>
        </div>
      </dialog>
    </AdminShell>
  );
}
