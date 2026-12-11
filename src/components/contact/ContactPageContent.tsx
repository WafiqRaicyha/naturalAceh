"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  CONTACT_PAGE_DATA,
  type InquiryCategoryKey,
} from "@/data/engagementData";
import { pickText } from "@/data/mockData";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";

const VALID_INQUIRY_CATEGORIES: InquiryCategoryKey[] = [
  "partnership",
  "funding",
  "research",
  "media",
  "volunteer",
  "general",
];

interface FormValues {
  fullName: string;
  organization: string;
  email: string;
  category: InquiryCategoryKey | "";
  message: string;
  consent: boolean;
  honeypot: string;
}

type FieldErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COOLDOWN_SECONDS = 15;

export function ContactPageContent() {
  const { language } = useLanguage();
  const searchParams = useSearchParams();

  const [values, setValues] = useState<FormValues>({
    fullName: "",
    organization: "",
    email: "",
    category: "",
    message: "",
    consent: false,
    honeypot: "",
  });

  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [cooldownLeft, setCooldownLeft] = useState(0);

  const privacyDialogRef = useRef<HTMLDialogElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const categoryRef = useRef<HTMLSelectElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);
  const consentRef = useRef<HTMLInputElement | null>(null);
  const successRef = useRef<HTMLDivElement | null>(null);

  // Sync ?category=... query parameter into the Inquiry Category dropdown
  useEffect(() => {
    const paramCat = searchParams.get("category")?.toLowerCase();
    if (
      paramCat &&
      VALID_INQUIRY_CATEGORIES.includes(paramCat as InquiryCategoryKey)
    ) {
      setValues((prev) => ({
        ...prev,
        category: paramCat as InquiryCategoryKey,
      }));
      setErrors((prev) => {
        const next = { ...prev };
        delete next.category;
        return next;
      });
    }
  }, [searchParams]);

  // Client-side anti-spam cooldown countdown
  useEffect(() => {
    if (cooldownLeft <= 0) return;
    const timer = window.setInterval(() => {
      setCooldownLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldownLeft]);

  const validateField = (
    field: keyof FormValues,
    val: FormValues[keyof FormValues]
  ): string | undefined => {
    if (field === "fullName") {
      if (String(val).trim().length < 2) {
        return language === "id"
          ? "Mohon masukkan nama lengkap Anda (minimal 2 karakter)."
          : "Please enter your full name (at least 2 characters).";
      }
    }
    if (field === "email") {
      const str = String(val).trim();
      if (!str) {
        return language === "id"
          ? "Alamat email wajib diisi."
          : "Email address is required.";
      }
      if (!EMAIL_PATTERN.test(str)) {
        return language === "id"
          ? "Format alamat email belum valid (contoh: nama@organisasi.org)."
          : "Please enter a valid email address (e.g., name@organization.org).";
      }
    }
    if (field === "category") {
      if (!val) {
        return language === "id"
          ? "Silakan pilih kategori inquiry terlebih dahulu."
          : "Please choose an inquiry category.";
      }
    }
    if (field === "message") {
      const len = String(val).trim().length;
      if (len < 20) {
        return language === "id"
          ? `Pesan minimal 20 karakter (saat ini ${len} karakter).`
          : `Message must be at least 20 characters (currently ${len}).`;
      }
    }
    if (field === "consent") {
      if (!val) {
        return language === "id"
          ? "Anda wajib menyetujui penggunaan data untuk menindaklanjuti inquiry ini."
          : "You must consent to data processing to submit this inquiry.";
      }
    }
    return undefined;
  };

  // Re-translate displayed error messages when ID | EN switches
  useEffect(() => {
    setErrors((prev) => {
      const updated: FieldErrors = {};
      (Object.keys(prev) as Array<keyof FormValues>).forEach((k) => {
        const msg = validateField(k, values[k]);
        if (msg) updated[k] = msg;
      });
      return updated;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  const handleFieldChange = <K extends keyof FormValues>(
    field: K,
    nextVal: FormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextVal }));
    // Clear error immediately on input once resolved (non-intrusive per forms guidance)
    if (errors[field]) {
      const msg = validateField(field, nextVal);
      setErrors((prev) => {
        const next = { ...prev };
        if (msg) next[field] = msg;
        else delete next[field];
        return next;
      });
    }
  };

  const handleFieldBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const msg = validateField(field, values[field]);
    setErrors((prev) => {
      const next = { ...prev };
      if (msg) next[field] = msg;
      else delete next[field];
      return next;
    });
    if (msg) {
      setLiveAnnouncement(msg);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting || cooldownLeft > 0) return;

    // Anti-spam honeypot check (silently block bot fills)
    if (values.honeypot.trim() !== "") {
      return;
    }

    const fieldsToCheck: Array<keyof FormValues> = [
      "fullName",
      "email",
      "category",
      "message",
      "consent",
    ];

    const newErrors: FieldErrors = {};
    fieldsToCheck.forEach((field) => {
      const msg = validateField(field, values[field]);
      if (msg) newErrors[field] = msg;
    });

    setTouched({
      fullName: true,
      email: true,
      category: true,
      message: true,
      consent: true,
    });
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      // Focus the first invalid control so screen readers announce its error immediately
      if (newErrors.fullName) nameRef.current?.focus();
      else if (newErrors.email) emailRef.current?.focus();
      else if (newErrors.category) categoryRef.current?.focus();
      else if (newErrors.message) messageRef.current?.focus();
      else if (newErrors.consent) consentRef.current?.focus();

      setLiveAnnouncement(
        language === "id"
          ? "Formulir belum dapat dikirim. Mohon periksa kolom yang ditandai."
          : "Form could not be submitted. Please review the highlighted fields."
      );
      return;
    }

    setIsSubmitting(true);
    setLiveAnnouncement(
      language === "id" ? "Mengirim pesan inquiry..." : "Submitting inquiry..."
    );

    // 600ms simulated submission + client-side cooldown rate limit
    window.setTimeout(() => {
      const code = `NA-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      setIsSubmitting(false);
      setSubmittedRef(code);
      setCooldownLeft(COOLDOWN_SECONDS);
      setLiveAnnouncement(
        language === "id"
          ? `Inquiry berhasil dikirim dengan nomor referensi ${code}.`
          : `Inquiry submitted successfully with reference number ${code}.`
      );
      window.setTimeout(() => successRef.current?.focus(), 50);
    }, 600);
  };

  const resetForNewMessage = () => {
    setSubmittedRef(null);
    setValues((prev) => ({
      fullName: "",
      organization: "",
      email: "",
      category: prev.category,
      message: "",
      consent: false,
      honeypot: "",
    }));
    setTouched({});
    setErrors({});
  };

  return (
    <section
      aria-labelledby="contact-page-heading"
      className="na-section !pt-10 lg:!pt-14"
    >
      <Breadcrumb
        items={[
          { label: { id: "Beranda", en: "Home" }, href: "/" },
          { label: CONTACT_PAGE_DATA.breadcrumbCurrent, href: "/contact" },
        ]}
      />

      <div className="mt-7 max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-forest-hover)]">
          {pickText(CONTACT_PAGE_DATA.eyebrow, language)}
        </p>
        <h1
          id="contact-page-heading"
          className="na-campaign-heading mt-4 text-[clamp(2.75rem,6vw,5rem)] text-[var(--color-forest)]"
        >
          {pickText(CONTACT_PAGE_DATA.title, language)}
        </h1>
        <p className="mt-4 max-w-[680px] text-base leading-[1.7] text-[var(--color-text-body)] sm:text-lg">
          {pickText(CONTACT_PAGE_DATA.intro, language)}
        </p>
      </div>

      {/* Main 2-Column Layout: Official Info (Left) + Editorial Inquiry Form (Right) */}
      <div className="mt-10 grid grid-cols-1 gap-10 xl:grid-cols-12">
        {/* Left Column: Official Contact Information (Zero personal staff phone numbers) */}
        <div className="space-y-6 xl:col-span-5">
          <div className="rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-6 sm:p-7">
            <h2 className="text-xl font-bold text-[var(--color-forest)]">
              {pickText(CONTACT_PAGE_DATA.officeInfo.heading, language)}
            </h2>

            <dl className="mt-6 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-forest)]"
                />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    {pickText(
                      CONTACT_PAGE_DATA.officeInfo.addressLabel,
                      language
                    )}
                  </dt>
                  <dd className="mt-1 leading-relaxed text-[var(--color-text-body)]">
                    {pickText(
                      CONTACT_PAGE_DATA.officeInfo.addressValue,
                      language
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-forest)]"
                />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    {pickText(CONTACT_PAGE_DATA.officeInfo.emailLabel, language)}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${CONTACT_PAGE_DATA.officeInfo.emailValue}`}
                      className="font-semibold text-[var(--color-ocean)] underline-offset-4 hover:text-[var(--color-forest)] hover:underline"
                    >
                      {CONTACT_PAGE_DATA.officeInfo.emailValue}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-forest)]"
                />
                <div className="min-w-0 flex-1">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    {pickText(
                      CONTACT_PAGE_DATA.officeInfo.whatsappLabel,
                      language
                    )}
                  </dt>
                  <dd className="mt-1 space-y-2.5">
                    <p className="font-semibold text-[var(--color-forest)] na-tabular">
                      {CONTACT_PAGE_DATA.officeInfo.whatsappValue}
                    </p>
                    <a
                      href={CONTACT_PAGE_DATA.officeInfo.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={
                        language === "id"
                          ? `Hubungi via WhatsApp (${CONTACT_PAGE_DATA.officeInfo.whatsappValue})`
                          : `Chat via WhatsApp (${CONTACT_PAGE_DATA.officeInfo.whatsappValue})`
                      }
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-[2px] bg-[var(--color-ocean)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-surface-cream)] transition-colors hover:bg-[var(--color-forest)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4E89]"
                    >
                      <MessageCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
                      <span>
                        {pickText(
                          CONTACT_PAGE_DATA.officeInfo.whatsappCtaLabel,
                          language
                        )}
                      </span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-forest)]"
                />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    {pickText(CONTACT_PAGE_DATA.officeInfo.hoursLabel, language)}
                  </dt>
                  <dd className="mt-1 text-[var(--color-text-body)] na-tabular">
                    {pickText(CONTACT_PAGE_DATA.officeInfo.hoursValue, language)}
                  </dd>
                </div>
              </div>
            </dl>

            {/* Social Media Links */}
            <div className="mt-6 border-t border-[var(--color-border-subtle)] pt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                {language === "id" ? "Media Sosial Resmi" : "Official Social Channels"}
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5 text-xs font-semibold">
                {CONTACT_PAGE_DATA.officeInfo.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.ariaLabel}
                    className="inline-flex min-h-[40px] min-w-[40px] items-center gap-2 rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-cream)] px-3.5 py-2 text-[var(--color-forest)] transition-colors hover:border-[var(--color-forest)] hover:bg-[var(--color-forest)] hover:text-[var(--color-surface-cream)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4E89]"
                  >
                    <SocialIcon id={social.id} className="h-4 w-4 shrink-0" />
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Privacy Guarantee Callout */}
          <div
            role="note"
            className="flex items-start gap-3 rounded-[2px] border border-[var(--color-border-subtle)] border-l-4 border-l-[var(--color-forest)] bg-[var(--color-surface-white)] p-5 text-sm leading-relaxed text-[var(--color-text-body)]"
          >
            <ShieldCheck
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-forest)]"
            />
            <p>{pickText(CONTACT_PAGE_DATA.officeInfo.privacyNote, language)}</p>
          </div>
        </div>

        {/* Right Column: Editorial Underline Inquiry Form */}
        <div className="xl:col-span-7">
          {/* Centralized Polite Live Region for Screen Readers */}
          <div aria-live="polite" aria-atomic="true" className="visually-hidden">
            {liveAnnouncement}
          </div>

          <div className="rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-6 sm:p-8">
            {submittedRef ? (
              <div
                ref={successRef}
                tabIndex={-1}
                role="status"
                className="space-y-5 outline-none"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-[2px] bg-[#E6F4EC] text-[#15803D]">
                  <CheckCircle2 aria-hidden="true" className="h-6 w-6" />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#15803D]">
                    {language === "id"
                      ? "INQUIRY DITERIMA (SIMULASI PROTOTIPE)"
                      : "INQUIRY RECEIVED (PROTOTYPE SIMULATION)"}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-[var(--color-forest)]">
                    {language === "id"
                      ? "Terima kasih telah menghubungi Natural Aceh"
                      : "Thank you for contacting Natural Aceh"}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
                    {language === "id"
                      ? "Pesan Anda telah dicatat pada simulasi antarmuka versi 1. Simpan nomor referensi berikut untuk keperluan korespondensi lanjutan:"
                      : "Your message has been logged in this Version 1 interface simulation. Keep the reference number below for follow-up correspondence:"}
                  </p>
                </div>

                <div className="rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-cream)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    {language === "id"
                      ? "Nomor Referensi Inquiry"
                      : "Inquiry Reference Number"}
                  </p>
                  <p className="na-impact-number mt-1 text-3xl text-[var(--color-ocean)]">
                    {submittedRef}
                  </p>
                </div>

                {cooldownLeft > 0 && (
                  <p className="text-xs text-[var(--color-text-muted)] na-tabular">
                    {language === "id"
                      ? `Batas jeda anti-spam aktif: Anda dapat mengirim inquiry baru dalam ${cooldownLeft} detik.`
                      : `Anti-spam cooldown active: You can submit a new inquiry in ${cooldownLeft} seconds.`}
                  </p>
                )}

                <div className="pt-2">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={resetForNewMessage}
                  >
                    {language === "id"
                      ? "Kirim Pesan Baru"
                      : "Send Another Message"}
                  </Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-labelledby="inquiry-form-heading"
                className="space-y-6"
              >
                <div>
                  <h2
                    id="inquiry-form-heading"
                    className="text-xl font-bold text-[var(--color-forest)] sm:text-2xl"
                  >
                    {language === "id"
                      ? "Formulir Inquiry Resmi"
                      : "Official Inquiry Form"}
                  </h2>
                  <p className="mt-1.5 text-sm text-[var(--color-text-muted)]">
                    {language === "id"
                      ? "Kolom bertanda * wajib diisi."
                      : "Fields marked with * are required."}
                  </p>
                </div>

                {/* Anti-Spam Honeypot (hidden from keyboard & assistive tech) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden opacity-0"
                >
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.honeypot}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, honeypot: e.target.value }))
                    }
                  />
                </div>

                {/* Full Name */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-fullname"
                    className="text-[15px] font-semibold text-[var(--color-forest)]"
                  >
                    {language === "id" ? "Nama Lengkap" : "Full Name"}{" "}
                    <span aria-hidden="true" className="text-[var(--color-status-error)]">
                      *
                    </span>
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-fullname"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    value={values.fullName}
                    onChange={(e) => handleFieldChange("fullName", e.target.value)}
                    onBlur={() => handleFieldBlur("fullName")}
                    aria-invalid={errors.fullName ? "true" : "false"}
                    aria-describedby={
                      errors.fullName ? "error-fullname" : undefined
                    }
                    className={`min-h-[48px] w-full border-0 border-b bg-transparent px-1 py-2.5 text-base text-[var(--color-forest)] placeholder:text-[var(--color-text-muted)] ${
                      errors.fullName
                        ? "border-[var(--color-status-error)]"
                        : "border-[var(--color-forest)]"
                    }`}
                    placeholder={
                      language === "id"
                        ? "Masukkan nama lengkap Anda"
                        : "Enter your full name"
                    }
                  />
                  {errors.fullName && (
                    <p
                      id="error-fullname"
                      className="flex items-center gap-1.5 text-xs font-medium text-[var(--color-status-error)]"
                    >
                      <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Organization (Optional) */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-org"
                    className="text-[15px] font-semibold text-[var(--color-forest)]"
                  >
                    {language === "id"
                      ? "Organisasi / Institusi"
                      : "Organization / Institution"}{" "}
                    <span className="text-xs font-normal text-[var(--color-text-muted)]">
                      ({language === "id" ? "Opsional" : "Optional"})
                    </span>
                  </label>
                  <input
                    id="contact-org"
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    enterKeyHint="next"
                    value={values.organization}
                    onChange={(e) =>
                      handleFieldChange("organization", e.target.value)
                    }
                    aria-invalid="false"
                    className="min-h-[48px] w-full border-0 border-b border-[var(--color-forest)] bg-transparent px-1 py-2.5 text-base text-[var(--color-forest)] placeholder:text-[var(--color-text-muted)]"
                    placeholder={
                      language === "id"
                        ? "Nama lembaga, perusahaan, kampus, atau komunitas"
                        : "Organization, company, university, or community name"
                    }
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-[15px] font-semibold text-[var(--color-forest)]"
                  >
                    {language === "id" ? "Alamat Email" : "Email Address"}{" "}
                    <span aria-hidden="true" className="text-[var(--color-status-error)]">
                      *
                    </span>
                  </label>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    value={values.email}
                    onChange={(e) => handleFieldChange("email", e.target.value)}
                    onBlur={() => handleFieldBlur("email")}
                    aria-invalid={errors.email ? "true" : "false"}
                    aria-describedby={errors.email ? "error-email" : undefined}
                    className={`min-h-[48px] w-full border-0 border-b bg-transparent px-1 py-2.5 text-base text-[var(--color-forest)] placeholder:text-[var(--color-text-muted)] ${
                      errors.email
                        ? "border-[var(--color-status-error)]"
                        : "border-[var(--color-forest)]"
                    }`}
                    placeholder="nama@organisasi.org"
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      className="flex items-center gap-1.5 text-xs font-medium text-[var(--color-status-error)]"
                    >
                      <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Inquiry Category */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-category"
                    className="text-[15px] font-semibold text-[var(--color-forest)]"
                  >
                    {language === "id" ? "Kategori Inquiry" : "Inquiry Category"}{" "}
                    <span aria-hidden="true" className="text-[var(--color-status-error)]">
                      *
                    </span>
                  </label>
                  <select
                    ref={categoryRef}
                    id="contact-category"
                    name="category"
                    required
                    value={values.category}
                    onChange={(e) =>
                      handleFieldChange(
                        "category",
                        e.target.value as InquiryCategoryKey | ""
                      )
                    }
                    onBlur={() => handleFieldBlur("category")}
                    aria-invalid={errors.category ? "true" : "false"}
                    aria-describedby={
                      errors.category ? "error-category" : undefined
                    }
                    className={`min-h-[48px] w-full cursor-pointer border-0 border-b bg-transparent px-1 py-2.5 text-base text-[var(--color-forest)] ${
                      errors.category
                        ? "border-[var(--color-status-error)]"
                        : "border-[var(--color-forest)]"
                    }`}
                  >
                    <option value="">
                      {language === "id"
                        ? "— Pilih kategori inquiry —"
                        : "— Select an inquiry category —"}
                    </option>
                    {CONTACT_PAGE_DATA.categories.map((cat) => (
                      <option key={cat.key} value={cat.key}>
                        {pickText(cat.label, language)}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <p
                      id="error-category"
                      className="flex items-center gap-1.5 text-xs font-medium text-[var(--color-status-error)]"
                    >
                      <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.category}</span>
                    </p>
                  )}
                </div>

                {/* Message (Min 20 characters) */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <label
                      htmlFor="contact-message"
                      className="text-[15px] font-semibold text-[var(--color-forest)]"
                    >
                      {language === "id" ? "Pesan" : "Message"}{" "}
                      <span aria-hidden="true" className="text-[var(--color-status-error)]">
                        *
                      </span>
                    </label>
                    <span
                      id="hint-message"
                      className="text-xs text-[var(--color-text-muted)] na-tabular"
                    >
                      {language === "id"
                        ? `Min. 20 karakter (${values.message.trim().length})`
                        : `Min. 20 chars (${values.message.trim().length})`}
                    </span>
                  </div>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    required
                    minLength={20}
                    rows={4}
                    value={values.message}
                    onChange={(e) => handleFieldChange("message", e.target.value)}
                    onBlur={() => handleFieldBlur("message")}
                    aria-invalid={errors.message ? "true" : "false"}
                    aria-describedby={
                      errors.message
                        ? "hint-message error-message"
                        : "hint-message"
                    }
                    className={`min-h-[120px] w-full resize-y border-0 border-b bg-transparent px-1 py-2.5 text-base leading-relaxed text-[var(--color-forest)] placeholder:text-[var(--color-text-muted)] ${
                      errors.message
                        ? "border-[var(--color-status-error)]"
                        : "border-[var(--color-forest)]"
                    }`}
                    placeholder={
                      language === "id"
                        ? "Jelaskan tujuan kemitraan, pertanyaan program, atau kolaborasi yang ingin Anda diskusikan..."
                        : "Describe the partnership scope, program inquiry, or collaboration you would like to discuss..."
                    }
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      className="flex items-center gap-1.5 text-xs font-medium text-[var(--color-status-error)]"
                    >
                      <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Required Privacy Consent Checkbox + Summary Modal Trigger */}
                <div className="space-y-2 rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-cream)] p-4">
                  <div className="flex items-start gap-3">
                    <input
                      ref={consentRef}
                      id="contact-consent"
                      name="consent"
                      type="checkbox"
                      required
                      checked={values.consent}
                      onChange={(e) =>
                        handleFieldChange("consent", e.target.checked)
                      }
                      onBlur={() => handleFieldBlur("consent")}
                      aria-invalid={errors.consent ? "true" : "false"}
                      aria-describedby={
                        errors.consent ? "error-consent" : undefined
                      }
                      className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded-[2px] accent-[var(--color-forest)]"
                    />
                    <div className="text-sm leading-relaxed text-[var(--color-text-body)]">
                      <label
                        htmlFor="contact-consent"
                        className="cursor-pointer font-medium text-[var(--color-forest)]"
                      >
                        {language === "id"
                          ? "Saya menyetujui bahwa data pada formulir ini hanya digunakan oleh Natural Aceh untuk menindaklanjuti inquiry ini."
                          : "I agree that the details submitted in this form will be used solely by Natural Aceh to respond to this inquiry."}{" "}
                        <span aria-hidden="true" className="text-[var(--color-status-error)]">
                          *
                        </span>
                      </label>
                      <div className="mt-1.5">
                        <button
                          type="button"
                          onClick={() => privacyDialogRef.current?.showModal()}
                          className="cursor-pointer text-xs font-semibold text-[var(--color-ocean)] underline underline-offset-4 hover:text-[var(--color-forest)]"
                        >
                          {language === "id"
                            ? "Baca Ringkasan Kebijakan Privasi"
                            : "Read Privacy Policy Summary"}
                        </button>
                      </div>
                    </div>
                  </div>
                  {errors.consent && (
                    <p
                      id="error-consent"
                      className="flex items-center gap-1.5 text-xs font-medium text-[var(--color-status-error)]"
                    >
                      <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.consent}</span>
                    </p>
                  )}
                </div>

                {/* Cooldown Notice + Submit Button */}
                {cooldownLeft > 0 && (
                  <p
                    role="status"
                    className="rounded-[2px] bg-[#FEF3C7] px-3.5 py-2.5 text-xs font-semibold text-[var(--color-status-warning)] na-tabular"
                  >
                    {language === "id"
                      ? `Mohon tunggu ${cooldownLeft} detik sebelum mengirim pesan berikutnya (batas jeda anti-spam).`
                      : `Please wait ${cooldownLeft} seconds before sending another inquiry (anti-spam rate limit).`}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting || cooldownLeft > 0}
                  >
                    {isSubmitting && (
                      <Loader2
                        aria-hidden="true"
                        className="h-4 w-4 animate-spin"
                      />
                    )}
                    <span>
                      {isSubmitting
                        ? language === "id"
                          ? "Mengirim..."
                          : "Sending..."
                        : language === "id"
                          ? "Kirim Inquiry"
                          : "Send Inquiry"}
                    </span>
                  </Button>

                  {touched.consent && !values.consent && (
                    <span className="text-xs text-[var(--color-text-muted)]">
                      {language === "id"
                        ? "Centang persetujuan privasi untuk melanjutkan."
                        : "Check the privacy consent box to proceed."}
                    </span>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Native <dialog> Privacy Policy Summary Modal */}
      <dialog
        ref={privacyDialogRef}
        aria-labelledby="privacy-modal-title"
        onClick={(e) => {
          if (e.target === privacyDialogRef.current) {
            privacyDialogRef.current?.close();
          }
        }}
        className="m-auto w-[min(92vw,540px)] rounded-[2px] border border-[var(--color-forest)]/25 bg-[var(--color-surface-cream)] p-0 text-[var(--color-text-body)] shadow-2xl backdrop:bg-[#1B4332]/55"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] px-6 py-4">
          <h2
            id="privacy-modal-title"
            className="text-lg font-bold text-[var(--color-forest)]"
          >
            {pickText(CONTACT_PAGE_DATA.privacyModal.title, language)}
          </h2>
          <button
            type="button"
            onClick={() => privacyDialogRef.current?.close()}
            aria-label={language === "id" ? "Tutup ringkasan" : "Close summary"}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-cream)] text-[var(--color-forest)] hover:bg-[var(--color-surface-sand)]"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        <ul role="list" className="space-y-3 px-6 py-5 text-sm leading-relaxed">
          {CONTACT_PAGE_DATA.privacyModal.points.map((point, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <ShieldCheck
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-forest)]"
              />
              <span>{pickText(point, language)}</span>
            </li>
          ))}
        </ul>

        <div className="flex justify-end border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] px-6 py-4">
          <button
            type="button"
            onClick={() => privacyDialogRef.current?.close()}
            className="min-h-[40px] cursor-pointer rounded-[2px] bg-[var(--color-ocean)] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-surface-cream)] hover:bg-[var(--color-forest)]"
          >
            {language === "id" ? "Mengerti" : "Understood"}
          </button>
        </div>
      </dialog>
    </section>
  );
}
