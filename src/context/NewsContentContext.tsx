"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  ALL_NEWS_ARTICLES,
  type ArticleWorkflowStatus,
  type NewsArticle,
} from "@/data/newsData";

export type AuditActionType =
  | "Login"
  | "Gagal Login"
  | "Gagal Login (Rate Limited)"
  | "Logout"
  | "Tambah Kegiatan"
  | "Edit Kegiatan"
  | "Ubah Status"
  | "Arsip"
  | "Reset Data";

export interface AuditLogEntry {
  id: string;
  timestamp: string; // ISO string
  actorEmail: string;
  actorRole: string;
  action: AuditActionType;
  targetTitle: string;
  details?: string;
}

interface NewsContentContextValue {
  articles: NewsArticle[];
  publishedArticles: NewsArticle[];
  isHydrated: boolean;
  auditLogs: AuditLogEntry[];
  addArticle: (
    article: Omit<NewsArticle, "id">,
    actor: { email: string; roleLabel: string }
  ) => NewsArticle;
  updateArticle: (
    id: string,
    updates: Partial<NewsArticle>,
    actor: { email: string; roleLabel: string },
    actionOverride?: AuditActionType,
    details?: string
  ) => void;
  updateArticleStatus: (
    id: string,
    status: ArticleWorkflowStatus,
    actor: { email: string; roleLabel: string },
    revisionNote?: string
  ) => void;
  archiveArticle: (
    id: string,
    actor: { email: string; roleLabel: string }
  ) => void;
  resetToSeedData: (actor: { email: string; roleLabel: string }) => void;
  getArticleBySlug: (slug: string) => NewsArticle | undefined;
  getArticleById: (id: string) => NewsArticle | undefined;
  addAuditLog: (entry: Omit<AuditLogEntry, "id" | "timestamp">) => void;
}

const ARTICLES_STORAGE_KEY = "natural-aceh-news-articles-v1";
const AUDIT_STORAGE_KEY = "natural-aceh-admin-audit-v1";

const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: "audit-seed-1",
    timestamp: "2026-11-18T09:15:00.000Z",
    actorEmail: "admin@naturalaceh.org",
    actorRole: "Super Admin / Approver",
    action: "Ubah Status",
    targetTitle:
      "Pemantauan Partisipatif Sabuk Mangrove Semester II Bersama Gampong Pesisir Aceh Besar",
    details: "Status diperbarui ke Published setelah verifikasi Consent & Alt Text.",
  },
  {
    id: "audit-seed-2",
    timestamp: "2026-11-28T07:40:00.000Z",
    actorEmail: "editor@naturalaceh.org",
    actorRole: "Content Editor",
    action: "Tambah Kegiatan",
    targetTitle:
      "[Draft Internal] Catatan Awal Pemetaan Rantai Pasok Pasar Laut Aceh",
    details: "Disimpan sebagai Draft (Consent: Pending).",
  },
];

function todayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

const NewsContentContext = createContext<NewsContentContextValue | undefined>(
  undefined
);

export function NewsContentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [articles, setArticles] = useState<NewsArticle[]>(ALL_NEWS_ARTICLES);
  const [auditLogs, setAuditLogs] =
    useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const savedArticles = window.localStorage.getItem(ARTICLES_STORAGE_KEY);
      if (savedArticles) {
        const parsed = JSON.parse(savedArticles);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setArticles(parsed as NewsArticle[]);
        }
      }
      const savedLogs = window.localStorage.getItem(AUDIT_STORAGE_KEY);
      if (savedLogs) {
        const parsedLogs = JSON.parse(savedLogs);
        if (Array.isArray(parsedLogs)) {
          setAuditLogs(parsedLogs as AuditLogEntry[]);
        }
      }
    } catch {
      // Ignore storage parse/access errors
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Persist articles when updated post-hydration
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(
        ARTICLES_STORAGE_KEY,
        JSON.stringify(articles)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [articles, isHydrated]);

  // Persist audit logs when updated post-hydration
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(auditLogs));
    } catch {
      // Ignore storage quota errors
    }
  }, [auditLogs, isHydrated]);

  const addAuditLog = useCallback(
    (entry: Omit<AuditLogEntry, "id" | "timestamp">) => {
      const newEntry: AuditLogEntry = {
        ...entry,
        id: `audit-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        timestamp: new Date().toISOString(),
      };
      setAuditLogs((prev) => [newEntry, ...prev].slice(0, 120));
    },
    []
  );

  const addArticle = useCallback(
    (
      articleData: Omit<NewsArticle, "id">,
      actor: { email: string; roleLabel: string }
    ): NewsArticle => {
      const created: NewsArticle = {
        ...articleData,
        id: `art-${Date.now()}`,
      };
      setArticles((prev) => [created, ...prev]);
      addAuditLog({
        actorEmail: actor.email,
        actorRole: actor.roleLabel,
        action: "Tambah Kegiatan",
        targetTitle: created.title.id || created.title.en,
        details: `Status awal: ${created.status} | Consent: ${created.consentStatus}`,
      });
      return created;
    },
    [addAuditLog]
  );

  const updateArticle = useCallback(
    (
      id: string,
      updates: Partial<NewsArticle>,
      actor: { email: string; roleLabel: string },
      actionOverride?: AuditActionType,
      details?: string
    ) => {
      setArticles((prev) =>
        prev.map((item) => {
          if (item.id !== id) return item;
          const wasPublished = item.status === "published";
          const nextStatus = updates.status ?? item.status;
          const shouldStampUpdatedAt =
            wasPublished || nextStatus === "published";
          return {
            ...item,
            ...updates,
            updatedAt: shouldStampUpdatedAt ? todayIsoDate() : updates.updatedAt ?? item.updatedAt,
          };
        })
      );

      const existing = articles.find((a) => a.id === id);
      const targetTitle =
        updates.title?.id ||
        existing?.title.id ||
        updates.title?.en ||
        existing?.title.en ||
        id;

      addAuditLog({
        actorEmail: actor.email,
        actorRole: actor.roleLabel,
        action: actionOverride ?? "Edit Kegiatan",
        targetTitle,
        details:
          details ??
          (updates.status ? `Status: ${updates.status}` : "Konten diperbarui."),
      });
    },
    [articles, addAuditLog]
  );

  const updateArticleStatus = useCallback(
    (
      id: string,
      status: ArticleWorkflowStatus,
      actor: { email: string; roleLabel: string },
      revisionNote?: string
    ) => {
      updateArticle(
        id,
        {
          status,
          revisionNote: revisionNote !== undefined ? revisionNote : undefined,
        },
        actor,
        "Ubah Status",
        revisionNote
          ? `Status -> ${status} (Catatan revisi: ${revisionNote})`
          : `Status diperbarui ke ${status}`
      );
    },
    [updateArticle]
  );

  const archiveArticle = useCallback(
    (id: string, actor: { email: string; roleLabel: string }) => {
      updateArticle(
        id,
        { status: "archived" },
        actor,
        "Arsip",
        "Kegiatan diarsipkan dari halaman publik."
      );
    },
    [updateArticle]
  );

  const resetToSeedData = useCallback(
    (actor: { email: string; roleLabel: string }) => {
      setArticles(ALL_NEWS_ARTICLES);
      try {
        window.localStorage.setItem(
          ARTICLES_STORAGE_KEY,
          JSON.stringify(ALL_NEWS_ARTICLES)
        );
      } catch {
        // Ignore storage errors
      }
      addAuditLog({
        actorEmail: actor.email,
        actorRole: actor.roleLabel,
        action: "Reset Data",
        targetTitle: "Semua Kegiatan Terbaru",
        details: "Data dikembalikan ke daftar contoh awal (seed).",
      });
    },
    [addAuditLog]
  );

  const publishedArticles = useMemo(() => {
    return [...articles]
      .filter((a) => a.status === "published")
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  }, [articles]);

  const getArticleBySlug = useCallback(
    (slug: string) => articles.find((a) => a.slug === slug),
    [articles]
  );

  const getArticleById = useCallback(
    (id: string) => articles.find((a) => a.id === id),
    [articles]
  );

  const value = useMemo(
    () => ({
      articles,
      publishedArticles,
      isHydrated,
      auditLogs,
      addArticle,
      updateArticle,
      updateArticleStatus,
      archiveArticle,
      resetToSeedData,
      getArticleBySlug,
      getArticleById,
      addAuditLog,
    }),
    [
      articles,
      publishedArticles,
      isHydrated,
      auditLogs,
      addArticle,
      updateArticle,
      updateArticleStatus,
      archiveArticle,
      resetToSeedData,
      getArticleBySlug,
      getArticleById,
      addAuditLog,
    ]
  );

  return (
    <NewsContentContext.Provider value={value}>
      {children}
    </NewsContentContext.Provider>
  );
}

export function useNewsContent(): NewsContentContextValue {
  const ctx = useContext(NewsContentContext);
  if (!ctx) {
    throw new Error("useNewsContent must be used within a NewsContentProvider");
  }
  return ctx;
}
