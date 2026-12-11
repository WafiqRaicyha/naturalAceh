"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  const { language } = useLanguage();
  const isId = language === "id";

  return (
    <section
      aria-labelledby="not-found-heading"
      className="bg-[var(--color-surface-cream)] text-[var(--color-ink)]"
    >
      <div className="na-section flex min-h-[calc(100svh-160px)] flex-col items-start justify-center">
        <div className="max-w-2xl border-l-2 border-[var(--color-ocean)] pl-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-ocean)]">
            {isId ? "KESALAHAN 404 — HALAMAN TIDAK DITEMUKAN" : "ERROR 404 — PAGE NOT FOUND"}
          </p>

          <h1
            id="not-found-heading"
            className="mt-3 font-display text-4xl font-bold uppercase tracking-tight text-[var(--color-forest)] sm:text-5xl lg:text-6xl"
          >
            {isId ? "Tautan yang Anda tuju tidak tersedia." : "The page you requested could not be found."}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
            {isId
              ? "Halaman mungkin telah dipindahkan, diperbarui, atau alamat URL tidak sesuai. Jelajahi program konservasi pesisir atau kembali ke beranda Natural Aceh."
              : "The page may have moved, been updated, or the URL may be incorrect. Explore our coastal conservation programs or return to the Natural Aceh homepage."}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button variant="primary" href="/">
              {isId ? "Kembali ke Beranda" : "Back to Homepage"}
            </Button>
            <Button variant="secondary" href="/programs">
              {isId ? "Lihat Program Kami" : "Explore Our Work"}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
