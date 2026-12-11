"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { useAdminAuth } from "@/context/AdminAuthContext";
import {
  DEMO_ADMIN_CREDENTIALS,
  getCurrentSession,
  getRoleLabel,
} from "@/lib/auth";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AdminLoginView() {
  const router = useRouter();
  const { user, isAuthReady, login, lockSecondsLeft, failedAttempts } =
    useAdminAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [logoError, setLogoError] = useState(false);

  const emailRef = useRef<HTMLInputElement | null>(null);
  const passwordRef = useRef<HTMLInputElement | null>(null);

  // Redirect automatically if already authenticated
  useEffect(() => {
    if (!isAuthReady) return;
    const activeSession = user ?? getCurrentSession();
    if (activeSession) {
      router.replace("/portal-internal-na");
    }
  }, [isAuthReady, user, router]);

  const validateEmailValue = (value: string): string | null => {
    const trimmed = value.trim();
    if (!trimmed) {
      return "Alamat email wajib diisi.";
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      return "Format alamat email belum valid (contoh: nama@naturalaceh.org).";
    }
    return null;
  };

  const validatePasswordValue = (value: string): string | null => {
    if (!value) {
      return "Kata sandi wajib diisi.";
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting || lockSecondsLeft > 0) return;

    const nextEmailError = validateEmailValue(email);
    const nextPasswordError = validatePasswordValue(password);
    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);

    if (nextEmailError || nextPasswordError) {
      setErrorMessage(
        nextEmailError ?? nextPasswordError ?? "Mohon periksa kolom input Anda."
      );
      if (nextEmailError) {
        emailRef.current?.focus();
      } else if (nextPasswordError) {
        passwordRef.current?.focus();
      }
      return;
    }

    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const result = await login(email, password);
      if (!result.user) {
        setErrorMessage(result.error ?? "Login gagal.");
        return;
      }

      router.replace("/portal-internal-na");
    } finally {
      setIsSubmitting(false);
    }
  };

  const fillDemo = (demoEmail: string, demoPassword: string) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setEmailError(null);
    setPasswordError(null);
    setErrorMessage(null);
  };

  const isFormDisabled = isSubmitting || lockSecondsLeft > 0;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 py-10">
      <div className="w-full max-w-md">
        <div className="w-full rounded-[2px] border border-[#E2DFD7] bg-white p-6 shadow-sm sm:p-8">
          {/* Card Header */}
          <div className="flex flex-col items-center text-center">
            {!logoError ? (
              <img
                src="/images/logo_natural_aceh.png"
                alt="Natural Aceh"
                className="h-14 w-auto object-contain"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="font-[family-name:var(--font-heading)] text-2xl font-extrabold uppercase text-[#1B4332]">
                Natural Aceh
              </span>
            )}

            <p className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#2D6A4F]">
              <Lock aria-hidden="true" className="h-3.5 w-3.5 text-[#1D4E89]" />
              <span>PORTAL INTERNAL</span>
            </p>

            <h1 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-extrabold uppercase leading-none tracking-tight text-[#1B4332] sm:text-4xl">
              Masuk ke Dashboard Admin
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
              Gunakan akun tim internal Natural Aceh untuk mengelola publikasi
              kegiatan dan alur persetujuan konten.
            </p>
          </div>

          {/* Rate Limit Alert */}
          {lockSecondsLeft > 0 && (
            <div
              role="alert"
              aria-live="polite"
              className="mt-6 flex items-start gap-2.5 rounded-[2px] border border-[#B91C1C]/35 bg-[#FEF2F2] px-4 py-3 text-xs leading-relaxed text-[#B91C1C] na-tabular"
            >
              <AlertCircle
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0"
              />
              <p>
                Akses login diblokir sementara setelah 5 kali percobaan gagal
                berturut-turut. Coba kembali dalam{" "}
                <strong>{lockSecondsLeft} detik</strong>.
              </p>
            </div>
          )}

          {/* Authentication / Validation Error Alert */}
          {errorMessage && lockSecondsLeft === 0 && (
            <div
              role="alert"
              aria-live="polite"
              className="mt-6 flex items-start gap-2.5 rounded-[2px] border border-[#B91C1C]/35 bg-[#FEF2F2] px-4 py-3 text-xs leading-relaxed text-[#B91C1C]"
            >
              <AlertCircle
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0"
              />
              <p>{errorMessage}</p>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="admin-email"
                className="text-sm font-semibold text-[#1B4332]"
              >
                Email
              </label>
              <input
                ref={emailRef}
                id="admin-email"
                name="email"
                type="email"
                required
                autoComplete="username"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                value={email}
                onChange={(e) => {
                  const next = e.target.value;
                  setEmail(next);
                  if (emailError && !validateEmailValue(next)) {
                    setEmailError(null);
                  }
                }}
                onBlur={() => {
                  if (email.trim()) {
                    setEmailError(validateEmailValue(email));
                  }
                }}
                aria-invalid={emailError ? "true" : "false"}
                aria-describedby={emailError ? "admin-email-error" : undefined}
                disabled={isFormDisabled}
                placeholder="nama@naturalaceh.org"
                className={`min-h-[48px] w-full rounded-[2px] border bg-white px-3.5 py-2.5 text-base text-[#1B4332] placeholder:text-[#94A3B8] disabled:cursor-not-allowed disabled:bg-[#F1F5F9] ${
                  emailError ? "border-[#B91C1C]" : "border-[#E2DFD7]"
                }`}
              />
              {emailError && (
                <p
                  id="admin-email-error"
                  className="text-xs font-medium text-[#B91C1C]"
                >
                  {emailError}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="admin-password"
                className="text-sm font-semibold text-[#1B4332]"
              >
                Password
              </label>
              <div className="relative">
                <input
                  ref={passwordRef}
                  id="admin-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  enterKeyHint="done"
                  value={password}
                  onChange={(e) => {
                    const next = e.target.value;
                    setPassword(next);
                    if (passwordError && !validatePasswordValue(next)) {
                      setPasswordError(null);
                    }
                  }}
                  aria-invalid={passwordError ? "true" : "false"}
                  aria-describedby={
                    passwordError ? "admin-password-error" : undefined
                  }
                  disabled={isFormDisabled}
                  placeholder="Masukkan kata sandi"
                  className={`min-h-[48px] w-full rounded-[2px] border bg-white py-2.5 pr-12 pl-3.5 text-base text-[#1B4332] placeholder:text-[#94A3B8] disabled:cursor-not-allowed disabled:bg-[#F1F5F9] ${
                    passwordError ? "border-[#B91C1C]" : "border-[#E2DFD7]"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-pressed={showPassword}
                  aria-label={
                    showPassword
                      ? "Sembunyikan kata sandi"
                      : "Tampilkan kata sandi"
                  }
                  disabled={isFormDisabled}
                  className="absolute top-1/2 right-1.5 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[2px] text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#1B4332] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {showPassword ? (
                    <EyeOff aria-hidden="true" className="h-4 w-4" />
                  ) : (
                    <Eye aria-hidden="true" className="h-4 w-4" />
                  )}
                </button>
              </div>
              {passwordError && (
                <p
                  id="admin-password-error"
                  className="text-xs font-medium text-[#B91C1C]"
                >
                  {passwordError}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isFormDisabled}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[2px] bg-[#1D4E89] px-6 py-3 font-[family-name:var(--font-heading)] text-lg font-extrabold uppercase tracking-[0.04em] text-[#FAF7F2] transition-colors duration-300 ease-out hover:bg-[#1B4332] disabled:cursor-not-allowed disabled:opacity-55"
            >
              {isSubmitting && (
                <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
              )}
              <span>
                {isSubmitting
                  ? "Memverifikasi..."
                  : lockSecondsLeft > 0
                    ? `Terkunci (${lockSecondsLeft}d)`
                    : "Masuk ke Dashboard"}
              </span>
            </button>

            {failedAttempts > 0 && lockSecondsLeft === 0 && (
              <p className="text-center text-xs text-[#64748B] na-tabular">
                Sisa percobaan sebelum blokir sementara:{" "}
                <strong>{Math.max(0, 5 - failedAttempts)}</strong>
              </p>
            )}
          </form>
        </div>

        {/* Security Notice & Back to Public Site Link */}
        <div className="mt-5 text-center text-xs text-[#64748B]">
          <p>Akses terbatas hanya untuk tim internal Natural Aceh.</p>
          <p className="mt-2.5">
            <Link
              href="/"
              className="inline-flex min-h-[32px] items-center rounded-[2px] px-1.5 font-semibold text-[#1D4E89] underline-offset-4 hover:text-[#1B4332] hover:underline"
            >
              ← Kembali ke Website Utama
            </Link>
          </p>
        </div>

        {/* Local Demo Credentials (Collapsible for clean prototype testing) */}
        <details className="mt-5 rounded-[2px] border border-[#E2DFD7] bg-white text-xs text-[#475569]">
          <summary className="flex min-h-[42px] cursor-pointer list-none items-center gap-2 px-4 py-2.5 font-semibold text-[#1B4332] hover:bg-[#F8FAFC]">
            <ShieldCheck aria-hidden="true" className="h-4 w-4 text-[#1D4E89]" />
            <span>Akun Demo Pengujian Lokal (Mock)</span>
          </summary>
          <ul role="list" className="space-y-2 border-t border-[#E2DFD7] p-4">
            {DEMO_ADMIN_CREDENTIALS.map((acc) => (
              <li
                key={acc.email}
                className="flex flex-wrap items-center justify-between gap-2 rounded-[2px] bg-[#F8FAFC] px-3 py-2"
              >
                <div>
                  <p className="font-semibold text-[#1B4332]">
                    {getRoleLabel(acc.user.role)}
                  </p>
                  <p className="font-mono text-[11px] text-[#64748B]">
                    {acc.email} / {acc.password}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => fillDemo(acc.email, acc.password)}
                  disabled={isFormDisabled}
                  className="min-h-[32px] cursor-pointer rounded-[2px] border border-[#E2DFD7] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1D4E89] hover:border-[#1D4E89] hover:bg-[#E8F0FA] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Isi Otomatis
                </button>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </div>
  );
}
