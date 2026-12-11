"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useNewsContent } from "@/context/NewsContentContext";
import {
  getCurrentSession,
  getRoleLabel,
  signInWithPassword,
  signOut,
  type AdminRole,
  type AdminUser,
  type AuthResult,
} from "@/lib/auth";

export type { AdminRole, AdminUser, AuthResult };

export interface LoginResponse extends AuthResult {
  lockedSeconds?: number;
}

interface AdminAuthContextValue {
  user: AdminUser | null;
  isAuthReady: boolean;
  failedAttempts: number;
  lockSecondsLeft: number;
  login: (email: string, password: string) => Promise<LoginResponse>;
  logout: () => Promise<void>;
}

const RATE_LIMIT_KEY = "natural-aceh-admin-ratelimit-v1";
const MAX_FAILED_ATTEMPTS = 5;
const LOCK_DURATION_MS = 30_000;

const AdminAuthContext = createContext<AdminAuthContextValue | undefined>(
  undefined
);

export function AdminAuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { addAuditLog } = useNewsContent();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState<number>(0);
  const [lockSecondsLeft, setLockSecondsLeft] = useState(0);

  // Hydrate simulated session & rate-limit state on client mount
  // TODO Phase 2: Replace with server-side Next.js Middleware & Supabase Auth session verification
  useEffect(() => {
    try {
      const activeUser = getCurrentSession();
      if (activeUser) {
        setUser(activeUser);
      }

      const rawLimit = window.localStorage.getItem(RATE_LIMIT_KEY);
      if (rawLimit) {
        const parsedLimit = JSON.parse(rawLimit) as {
          attempts: number;
          lockedUntil: number;
        };
        if (typeof parsedLimit.attempts === "number") {
          setFailedAttempts(parsedLimit.attempts);
        }
        if (
          typeof parsedLimit.lockedUntil === "number" &&
          parsedLimit.lockedUntil > Date.now()
        ) {
          setLockedUntil(parsedLimit.lockedUntil);
        }
      }
    } catch {
      // Ignore storage access errors
    } finally {
      setIsAuthReady(true);
    }
  }, []);

  // Countdown tick when rate limited
  useEffect(() => {
    const updateCountdown = () => {
      const remaining = Math.max(
        0,
        Math.ceil((lockedUntil - Date.now()) / 1000)
      );
      setLockSecondsLeft(remaining);
      if (remaining === 0 && lockedUntil > 0) {
        setLockedUntil(0);
        setFailedAttempts(0);
        try {
          window.localStorage.removeItem(RATE_LIMIT_KEY);
        } catch {
          // Ignore
        }
      }
    };

    updateCountdown();
    if (lockedUntil <= Date.now()) return;
    const interval = window.setInterval(updateCountdown, 500);
    return () => window.clearInterval(interval);
  }, [lockedUntil]);

  const login = useCallback(
    async (email: string, password: string): Promise<LoginResponse> => {
      const now = Date.now();
      if (lockedUntil > now) {
        const remaining = Math.ceil((lockedUntil - now) / 1000);
        return {
          user: null,
          lockedSeconds: remaining,
          error: `Terlalu banyak percobaan gagal. Coba kembali dalam ${remaining} detik.`,
        };
      }

      const normalizedEmail = email.trim().toLowerCase();
      const result = await signInWithPassword(email, password);

      if (!result.user) {
        const nextAttempts = failedAttempts + 1;
        setFailedAttempts(nextAttempts);

        if (nextAttempts >= MAX_FAILED_ATTEMPTS) {
          const until = Date.now() + LOCK_DURATION_MS;
          setLockedUntil(until);
          try {
            window.localStorage.setItem(
              RATE_LIMIT_KEY,
              JSON.stringify({ attempts: nextAttempts, lockedUntil: until })
            );
          } catch {
            // Ignore
          }
          addAuditLog({
            actorEmail: normalizedEmail || "(kosong)",
            actorRole: "Unauthenticated",
            action: "Gagal Login (Rate Limited)",
            targetTitle: "Portal Internal Login",
            details:
              "5 percobaan gagal berturut-turut. Akses diblokir sementara 30 detik.",
          });
          return {
            user: null,
            lockedSeconds: 30,
            error:
              "Gagal login 5 kali berturut-turut. Tombol login diblokir sementara selama 30 detik.",
          };
        }

        try {
          window.localStorage.setItem(
            RATE_LIMIT_KEY,
            JSON.stringify({ attempts: nextAttempts, lockedUntil: 0 })
          );
        } catch {
          // Ignore
        }
        addAuditLog({
          actorEmail: normalizedEmail || "(kosong)",
          actorRole: "Unauthenticated",
          action: "Gagal Login",
          targetTitle: "Portal Internal Login",
          details: `Percobaan gagal ke-${nextAttempts} dari ${MAX_FAILED_ATTEMPTS}.`,
        });
        return {
          user: null,
          error: `${result.error ?? "Email atau kata sandi tidak sesuai."} (Percobaan ${nextAttempts}/${MAX_FAILED_ATTEMPTS})`,
        };
      }

      // Login success
      const roleLabel = getRoleLabel(result.user.role);
      setUser(result.user);
      setFailedAttempts(0);
      setLockedUntil(0);
      try {
        window.localStorage.removeItem(RATE_LIMIT_KEY);
      } catch {
        // Ignore
      }
      addAuditLog({
        actorEmail: result.user.email,
        actorRole: roleLabel,
        action: "Login",
        targetTitle: "Portal Internal",
        details: `Masuk sebagai ${roleLabel}.`,
      });
      return { user: result.user, error: null };
    },
    [addAuditLog, failedAttempts, lockedUntil]
  );

  const logout = useCallback(async () => {
    if (user) {
      addAuditLog({
        actorEmail: user.email,
        actorRole: getRoleLabel(user.role),
        action: "Logout",
        targetTitle: "Portal Internal",
        details: "Pengguna keluar dari sesi admin.",
      });
    }
    setUser(null);
    await signOut();
  }, [addAuditLog, user]);

  const value = useMemo(
    () => ({
      user,
      isAuthReady,
      failedAttempts,
      lockSecondsLeft,
      login,
      logout,
    }),
    [user, isAuthReady, failedAttempts, lockSecondsLeft, login, logout]
  );

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error("useAdminAuth must be used within an AdminAuthProvider");
  }
  return ctx;
}
