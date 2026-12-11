import React from "react";
import { notFound } from "next/navigation";
import { SectionStubView } from "@/components/layout/SectionStubView";
import type { LocalizedText } from "@/data/mockData";

const KNOWN_SECTIONS: Record<
  string,
  { eyebrow: LocalizedText; title: LocalizedText; description: LocalizedText }
> = {
  privacy: {
    eyebrow: { id: "TATA KELOLA DATA", en: "DATA GOVERNANCE" },
    title: { id: "Kebijakan Privasi", en: "Privacy Policy" },
    description: {
      id: "Komitmen Natural Aceh terhadap perlindungan data pribadi, persetujuan dokumentasi narasumber (consent), dan keamanan informasi.",
      en: "Natural Aceh's commitment to personal data protection, media subject consent, and information security.",
    },
  },
  accessibility: {
    eyebrow: { id: "WCAG 2.2 AA", en: "WCAG 2.2 AA" },
    title: { id: "Pernyataan Aksesibilitas", en: "Accessibility Statement" },
    description: {
      id: "Standar aksesibilitas situs Natural Aceh mencakup kontras warna tinggi, navigasi keyboard penuh, dan dukungan pembaca layar.",
      en: "Natural Aceh's website accessibility standards covering high color contrast, full keyboard navigation, and screen reader support.",
    },
  },
};

export function generateStaticParams() {
  return Object.keys(KNOWN_SECTIONS).map((section) => ({ section }));
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const config = KNOWN_SECTIONS[section];
  if (!config) {
    notFound();
  }

  return (
    <SectionStubView
      eyebrow={config.eyebrow}
      title={config.title}
      description={config.description}
    />
  );
}
