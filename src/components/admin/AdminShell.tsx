"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ExternalLink, LogOut, Shield } from "lucide-react";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { getCurrentSession, getRoleLabel } from "@/lib/auth";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, isAuthReady, logout } = useAdminAuth();
  const [logoError, setLogoError] = useState(false);

  const activeUser = user ?? (isAuthReady ? getCurrentSession() : null);

  // TODO Phase 2: Replace with server-side Next.js Middleware & Supabase Auth session verification
  useEffect(() => {
    if (isAuthReady && !activeUser) {
      router.replace("/portal-internal-na/login");
    }
  }, [isAuthReady, activeUser, router]);

  if (!isAuthReady || !activeUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-4">
        <p className="text-sm font-medium text-[#64748B]">
          Memverifikasi sesi Portal Internal...
        </p>
      </div>
    );
  }

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#334155]">
      <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-[#FFFFFF]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/portal-internal-na"
              className="inline-flex items-center gap-2.5 rounded-[2px] text-[#1B4332] no-underline"
            >
              {!logoError ? (
                <img
                  src="/images/logo_natural_aceh.png"
                  alt="Natural Aceh"
                  className="h-10 w-auto object-contain"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span className="font-[family-name:var(--font-heading)] text-xl font-extrabold uppercase text-[#1B4332]">
                  Natural Aceh
                </span>
              )}
              <div className="border-l border-[#E2E8F0] pl-3">
                <p className="text-sm font-bold leading-tight text-[#1B4332]">
                  Portal Internal
                </p>
                <p className="text-[11px] font-medium text-[#64748B]">
                  Manajemen Konten Kegiatan
                </p>
              </div>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {/* Active RBAC Role Badge */}
            <div className="inline-flex items-center gap-2 rounded-[2px] border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs">
              <Shield
                aria-hidden="true"
                className={`h-3.5 w-3.5 ${
                  activeUser.role === "super_admin"
                    ? "text-[#15803D]"
                    : "text-[#1D4E89]"
                }`}
              />
              <div>
                <span className="font-semibold text-[#1B4332]">
                  {getRoleLabel(activeUser.role)}
                </span>
                <span className="hidden text-[#64748B] sm:inline">
                  {" "}
                  · {activeUser.email}
                </span>
              </div>
            </div>

            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[2px] border border-[#CBD5E1] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#1B4332] transition-colors hover:border-[#1B4332] hover:bg-[#F8FAFC]"
            >
              <span>Lihat Website Publik</span>
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-[2px] border border-[#B91C1C]/30 bg-[#FEF2F2] px-3 py-1.5 text-xs font-semibold text-[#B91C1C] transition-colors hover:bg-[#B91C1C] hover:text-[#FFFFFF]"
            >
              <LogOut aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Keluar (Logout)</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1360px] px-4 py-7 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
