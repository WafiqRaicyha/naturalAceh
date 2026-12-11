"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  FOOTER_DATA,
  pickText,
} from "@/data/mockData";
import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Footer() {
  const { language } = useLanguage();
  const [lightLogoError, setLightLogoError] = useState(false);
  const [darkLogoError, setDarkLogoError] = useState(false);

  return (
    <footer className="w-full">
      {/* Layer 1: Information Surface (#FAF7F2, top border #1B4332) */}
      <div className="border-t-2 border-[var(--color-forest)] bg-[var(--color-surface-cream)]">
        <div className="na-section !py-14 lg:!py-16">
          <div className="grid grid-cols-1 gap-10 xl:grid-cols-12">
            {/* Brand Summary + Official Placeholder Contact */}
            <div className="xl:col-span-4">
              <Link
                href="/"
                className="inline-flex items-center rounded-[2px]"
                aria-label={language === "id" ? "Natural Aceh — Beranda" : "Natural Aceh — Home"}
              >
                {!lightLogoError ? (
                  <img
                    src="/images/logo_natural_aceh.png"
                    alt="Natural Aceh"
                    className="h-14 w-auto object-contain"
                    onError={() => setLightLogoError(true)}
                  />
                ) : (
                  <span className="font-[family-name:var(--font-heading)] text-2xl font-extrabold uppercase text-[var(--color-forest)]">
                    Natural Aceh
                  </span>
                )}
              </Link>

              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[var(--color-text-body)]">
                {pickText(FOOTER_DATA.summary, language)}
              </p>

              <address className="mt-6 space-y-2.5 text-sm not-italic text-[var(--color-text-muted)]">
                <p className="flex items-start gap-2.5">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-forest)]"
                  />
                  <span>
                    {pickText(FOOTER_DATA.contact.addressLabel, language)}:{" "}
                    {FOOTER_DATA.contact.address}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[var(--color-forest)]"
                  />
                  <a
                    href={`mailto:${FOOTER_DATA.contact.email}`}
                    className="underline-offset-4 hover:text-[var(--color-forest)] hover:underline"
                  >
                    {FOOTER_DATA.contact.email}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <MessageCircle
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[var(--color-forest)]"
                  />
                  <span>
                    {pickText(FOOTER_DATA.contact.whatsappLabel, language)}:{" "}
                    <a
                      href={FOOTER_DATA.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={
                        language === "id"
                          ? `Hubungi WhatsApp Resmi Natural Aceh (${FOOTER_DATA.contact.phone})`
                          : `Chat with Natural Aceh Official WhatsApp (${FOOTER_DATA.contact.phone})`
                      }
                      className="font-medium text-[var(--color-forest)] underline-offset-4 hover:text-[var(--color-ocean)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4E89] na-tabular"
                    >
                      {FOOTER_DATA.contact.phone}
                    </a>
                  </span>
                </p>
              </address>
            </div>

            {/* 4-column desktop / 2-column mobile navigation grid */}
            <nav
              aria-label={language === "id" ? "Footer" : "Footer"}
              className="grid grid-cols-2 gap-8 sm:grid-cols-4 xl:col-span-8"
            >
              {FOOTER_DATA.columns.map((column) => (
                <div key={column.id}>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest)]">
                    {pickText(column.heading, language)}
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {column.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="inline-block py-0.5 text-sm text-[var(--color-text-body)] underline-offset-4 transition-colors hover:text-[var(--color-ocean)] hover:underline"
                        >
                          {pickText(link.label, language)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          {/* Bottom Bar: Legal, Social Links, Copyright (No Admin Login links) */}
          <div className="mt-12 flex flex-col gap-4 border-t border-[var(--color-border-subtle)] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--color-text-muted)]">
              <span>{pickText(FOOTER_DATA.copyright, language)}</span>
              <Link
                href="/privacy"
                className="underline-offset-4 hover:text-[var(--color-forest)] hover:underline"
              >
                {language === "id" ? "Kebijakan Privasi" : "Privacy Policy"}
              </Link>
              <Link
                href="/accessibility"
                className="underline-offset-4 hover:text-[var(--color-forest)] hover:underline"
              >
                {language === "id" ? "Aksesibilitas" : "Accessibility"}
              </Link>
            </div>

            {/* Social Media Icons */}
            <div className="flex flex-wrap items-center gap-2.5">
              {FOOTER_DATA.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="inline-flex h-10 w-10 min-h-[40px] min-w-[40px] items-center justify-center rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] text-[var(--color-forest)] transition-colors hover:border-[var(--color-forest)] hover:bg-[var(--color-forest)] hover:text-[var(--color-surface-cream)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4E89]"
                >
                  <SocialIcon id={social.id} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Layer 2: Dark Visual Closing Band (#1B4332) */}
      <div className="relative overflow-hidden bg-[var(--color-forest)] text-[var(--color-surface-cream)]">
        {/* Subtle organic topographic texture */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 320"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-10"
        >
          <path
            d="M-60 90 Q360 15 760 110 T1500 60"
            stroke="#FAF7F2"
            strokeWidth="1.5"
          />
          <path
            d="M-60 175 Q390 100 810 195 T1500 145"
            stroke="#FAF7F2"
            strokeWidth="1.5"
          />
          <path
            d="M-60 260 Q420 185 860 280 T1500 230"
            stroke="#FAF7F2"
            strokeWidth="1.5"
          />
        </svg>

        <div className="na-section relative !py-14 lg:!py-20">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div className="space-y-5">
              {!darkLogoError ? (
                <img
                  src="/images/logo_natural_aceh_putih.png"
                  alt="Natural Aceh"
                  className="h-16 w-auto object-contain"
                  onError={() => setDarkLogoError(true)}
                />
              ) : (
                <span className="font-[family-name:var(--font-heading)] text-2xl font-extrabold uppercase tracking-wide text-[var(--color-surface-cream)]">
                  Natural Aceh
                </span>
              )}

              <p className="na-campaign-heading text-[2.25rem] text-[var(--color-surface-cream)] sm:text-[3.25rem] lg:text-[4rem]">
                {FOOTER_DATA.closingStatement}
              </p>
            </div>

            <div className="shrink-0">
              <Button
                href={FOOTER_DATA.closingCta.href}
                variant="secondary"
                surface="dark"
              >
                {pickText(FOOTER_DATA.closingCta.label, language)}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
