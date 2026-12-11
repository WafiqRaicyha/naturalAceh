import type { LocalizedText } from "./mockData";
import type { SdgNumber } from "./programsData";

export type PublicationCategoryKey =
  | "research"
  | "publication"
  | "policy-brief"
  | "case-study"
  | "toolkit";

export type DocumentLanguage = "ID" | "EN";

export interface PublicationItem {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  category: PublicationCategoryKey;
  categoryLabel: LocalizedText;
  year: "2026" | "2025" | "2024";
  docLanguage: DocumentLanguage;
  format: string;
  fileSize: string;
  author: LocalizedText;
  license: string;
  relatedProgramSlug: string;
  relatedProgramTitle: LocalizedText;
  sdgNumbers: SdgNumber[];
  isInstitutionalReport: boolean;
  visibility: "public";
  previewExcerpt: LocalizedText;
}

export const PUBLICATION_CATEGORIES: Array<{
  key: "all" | PublicationCategoryKey;
  label: LocalizedText;
}> = [
  { key: "all", label: { id: "Semua Kategori", en: "All Categories" } },
  { key: "research", label: { id: "Research", en: "Research" } },
  { key: "publication", label: { id: "Publication", en: "Publication" } },
  { key: "policy-brief", label: { id: "Policy Brief", en: "Policy Brief" } },
  { key: "case-study", label: { id: "Case Study", en: "Case Study" } },
  { key: "toolkit", label: { id: "Toolkit", en: "Toolkit" } },
];

export const PUBLICATIONS_DATA: PublicationItem[] = [
  {
    id: "annual-impact-report-2025",
    title: {
      id: "Annual Impact Report Natural Aceh 2025: Aksi Lokal & Kontribusi SDGs",
      en: "Natural Aceh Annual Impact Report 2025: Local Action & SDGs Contributions",
    },
    summary: {
      id: "Ringkasan tahunan capaian pemulihan ekosistem pesisir, pendampingan kelompok perempuan lahan basah, serta catatan pembelajaran berbasis bukti sepanjang 2025.",
      en: "Annual overview of coastal ecosystem restoration, women's wetland stewardship facilitation, and evidence-based field lessons throughout 2025.",
    },
    category: "publication",
    categoryLabel: { id: "Publication", en: "Publication" },
    year: "2025",
    docLanguage: "EN",
    format: "PDF",
    fileSize: "3.2 MB",
    author: {
      id: "Tim Program & M&E Natural Aceh",
      en: "Natural Aceh Program & M&E Team",
    },
    license: "CC BY-NC 4.0",
    relatedProgramSlug: "mangrove-restoration",
    relatedProgramTitle: {
      id: "Mangrove Restoration",
      en: "Mangrove Restoration",
    },
    sdgNumbers: [5, 13, 14, 15],
    isInstitutionalReport: true,
    visibility: "public",
    previewExcerpt: {
      id: "Dokumen ini merangkum struktur laporan dampak tahunan Natural Aceh dengan pemisahan jelas antara Output, Outcome, serta status validasi indikator.",
      en: "This document outlines Natural Aceh's annual impact reporting structure with clear separation of Outputs, Outcomes, and indicator verification status.",
    },
  },
  {
    id: "me-methodology-brief-2026",
    title: {
      id: "Monitoring & Evaluation Brief 2026: Protokol Evidence Before Claims",
      en: "Monitoring & Evaluation Brief 2026: Evidence Before Claims Protocol",
    },
    summary: {
      id: "Penjelasan standar definisi indikator, pencegahan double counting penerima manfaat, dan prosedur peninjauan pemetaan target SDGs Natural Aceh.",
      en: "Operational guide detailing indicator definitions, beneficiary double-counting safeguards, and Natural Aceh's SDGs target review workflow.",
    },
    category: "publication",
    categoryLabel: { id: "Publication", en: "Publication" },
    year: "2026",
    docLanguage: "ID",
    format: "PDF",
    fileSize: "1.9 MB",
    author: {
      id: "Unit M&E & Tata Kelola Natural Aceh",
      en: "Natural Aceh M&E & Governance Unit",
    },
    license: "Public Use",
    relatedProgramSlug: "mangrove-restoration",
    relatedProgramTitle: {
      id: "Mangrove Restoration",
      en: "Mangrove Restoration",
    },
    sdgNumbers: [13, 14],
    isInstitutionalReport: true,
    visibility: "public",
    previewExcerpt: {
      id: "Memuat formulir definisi indikator, alur persetujuan data (Draft → In Review → Approved → Published), serta pedoman penandaan data belum tersedia.",
      en: "Covers indicator definition templates, data approval workflow (Draft → In Review → Approved → Published), and rules for reporting unavailable data.",
    },
  },
  {
    id: "mangrove-survival-toolkit-2026",
    title: {
      id: "Panduan Lapangan Pemantauan Kelangsungan Hidup Mangrove Berbasis Komunitas",
      en: "Community-Based Mangrove Survival Monitoring Field Toolkit",
    },
    summary: {
      id: "Perangkat praktis bagi kelompok pengelola gampong untuk mencatat kondisi hidrologi, tingkat tumbuh bibit bulan ke-3 hingga ke-12, dan kebutuhan penyulaman.",
      en: "Practical toolkit for village mangrove groups to log tidal hydrology conditions, month 3–12 seedling survival rates, and gap-replanting plans.",
    },
    category: "toolkit",
    categoryLabel: { id: "Toolkit", en: "Toolkit" },
    year: "2026",
    docLanguage: "ID",
    format: "PDF",
    fileSize: "2.4 MB",
    author: {
      id: "Tim Ekosistem Pesisir Natural Aceh",
      en: "Natural Aceh Coastal Ecosystems Team",
    },
    license: "CC BY-NC 4.0",
    relatedProgramSlug: "mangrove-restoration",
    relatedProgramTitle: {
      id: "Mangrove Restoration",
      en: "Mangrove Restoration",
    },
    sdgNumbers: [13, 14, 15],
    isInstitutionalReport: false,
    visibility: "public",
    previewExcerpt: {
      id: "Dilengkapi lembar pencatatan plot sederhana, panduan foto dokumentasi ramah privasi, serta daftar periksa pemilihan spesies lokal.",
      en: "Includes field plot tally sheets, consent-first photo documentation checklists, and native species selection tables.",
    },
  },
  {
    id: "women-wetlands-case-study-2026",
    title: {
      id: "Studi Kasus: Kepemimpinan Perempuan Pesisir dalam Rumah Pembibitan Lahan Basah Aceh",
      en: "Case Study: Coastal Women's Leadership in Aceh's Community Wetland Nurseries",
    },
    summary: {
      id: "Analisis pembelajaran sosial-ekonomi dari pendampingan kelompok Women for Wetlands dalam memperkuat partisipasi perempuan di tata kelola konservasi desa.",
      en: "Socio-economic lessons from Women for Wetlands collectives expanding women's leadership across coastal village conservation governance.",
    },
    category: "case-study",
    categoryLabel: { id: "Case Study", en: "Case Study" },
    year: "2026",
    docLanguage: "EN",
    format: "PDF",
    fileSize: "2.1 MB",
    author: {
      id: "Koordinator Gender & Livelihoods Natural Aceh",
      en: "Natural Aceh Gender & Livelihoods Team",
    },
    license: "CC BY-NC 4.0",
    relatedProgramSlug: "women-for-wetlands",
    relatedProgramTitle: {
      id: "Women for Wetlands",
      en: "Women for Wetlands",
    },
    sdgNumbers: [5, 8, 13],
    isInstitutionalReport: false,
    visibility: "public",
    previewExcerpt: {
      id: "Menyoroti desain skema pembelian bibit transparan dan pembagian peran pengelolaan kas kelompok yang memperkuat kemandirian perempuan gampong.",
      en: "Highlights transparent seedling-offtake agreements and shared treasury governance practices empowering coastal village women.",
    },
  },
  {
    id: "pasar-laut-policy-brief-2026",
    title: {
      id: "Policy Brief: Peluang Rantai Pasok Hasil Laut Terlacak bagi Nelayan Skala Kecil Aceh",
      en: "Policy Brief: Traceable Sustainable Seafood Supply Chains for Aceh's Small-Scale Fishers",
    },
    summary: {
      id: "Rekomendasi kebijakan dan kemitraan pasar lokal untuk memberi insentif harga adil pada tangkapan dan budidaya pesisir ramah ekosistem.",
      en: "Policy and local-market partnership recommendations rewarding selective-gear fishing and mangrove-friendly aquaculture with fairer margins.",
    },
    category: "policy-brief",
    categoryLabel: { id: "Policy Brief", en: "Policy Brief" },
    year: "2026",
    docLanguage: "ID",
    format: "PDF",
    fileSize: "1.2 MB",
    author: {
      id: "Natural Aceh & Jejaring Riset Pesisir",
      en: "Natural Aceh & Coastal Research Network",
    },
    license: "Public Use",
    relatedProgramSlug: "pasar-laut-aceh",
    relatedProgramTitle: {
      id: "Pasar Laut Aceh",
      en: "Pasar Laut Aceh",
    },
    sdgNumbers: [8, 12, 14],
    isInstitutionalReport: false,
    visibility: "public",
    previewExcerpt: {
      id: "Merumuskan 4 langkah awal standardisasi ketertelusuran sederhana dan pengurangan susut pasca-panen di pelabuhan rakyat Banda Aceh dan Pesisir Timur.",
      en: "Outlines four actionable steps for practical catch traceability and post-harvest loss reduction across artisanal landing sites.",
    },
  },
  {
    id: "seagrass-pilot-research-2025",
    title: {
      id: "Baseline Report & Riset Awal: Sebaran Indikatif Padang Lamun Sabang & Aceh Besar",
      en: "Baseline Report & Preliminary Research: Indicative Seagrass Distribution in Sabang & Aceh Besar",
    },
    summary: {
      id: "Temuan transek kuadrat fase pilot 2024–2025 mengenai kerapatan tutupan lamun, tekanan jangkar perahu, dan rekomendasi perlindungan partisipatif.",
      en: "2024–2025 pilot quadrat-transect findings covering seagrass canopy density, anchor pressures, and participatory protection recommendations.",
    },
    category: "research",
    categoryLabel: { id: "Research", en: "Research" },
    year: "2025",
    docLanguage: "EN",
    format: "PDF",
    fileSize: "2.8 MB",
    author: {
      id: "Natural Aceh & Mitra Akademik Kelautan",
      en: "Natural Aceh & Marine Academic Partners",
    },
    license: "CC BY-NC 4.0",
    relatedProgramSlug: "seagrass-restoration",
    relatedProgramTitle: {
      id: "Seagrass Restoration",
      en: "Seagrass Restoration",
    },
    sdgNumbers: [12, 13, 14],
    isInstitutionalReport: true,
    visibility: "public",
    previewExcerpt: {
      id: "Data spasial diringkas pada tingkat wilayah administratif demi melindungi zona lamun rentan sambil membuka metodologi transek bagi peneliti.",
      en: "Spatial summaries are aggregated at administrative level to safeguard vulnerable beds while keeping transect protocols open to researchers.",
    },
  },
  {
    id: "eco-oyster-case-study-2024",
    title: {
      id: "Studi Kasus Eco Oyster: Transisi Budidaya Tiram Ramah Akar Mangrove di Muara Aceh",
      en: "Eco Oyster Case Study: Transitioning to Mangrove-Safe Oyster Cultivation in Aceh Estuaries",
    },
    summary: {
      id: "Dokumentasi uji coba rak gantung bambu ramah lingkungan, perbaikan higienitas pasca-panen, dan umpan balik kelompok pencari tiram tradisional.",
      en: "Field documentation of low-impact suspended bamboo racks, post-harvest hygiene improvements, and feedback from traditional oyster harvesters.",
    },
    category: "case-study",
    categoryLabel: { id: "Case Study", en: "Case Study" },
    year: "2024",
    docLanguage: "ID",
    format: "PDF",
    fileSize: "1.6 MB",
    author: {
      id: "Tim Penghidupan Berkelanjutan Natural Aceh",
      en: "Natural Aceh Sustainable Livelihoods Team",
    },
    license: "CC BY-NC 4.0",
    relatedProgramSlug: "eco-oyster",
    relatedProgramTitle: { id: "Eco Oyster", en: "Eco Oyster" },
    sdgNumbers: [8, 12, 14],
    isInstitutionalReport: false,
    visibility: "public",
    previewExcerpt: {
      id: "Membandingkan risiko kerusakan akar mangrove muda antara pengambilan tradisional dan sistem rak gantung beserta catatan biaya perawatan kelompok.",
      en: "Compares young mangrove root impact between traditional scraping and suspended racks alongside group maintenance notes.",
    },
  },
  {
    id: "coastal-baseline-report-2024",
    title: {
      id: "Project Baseline Report 2024: Kondisi Awal Sabuk Mangrove & Komunitas Pesisir",
      en: "Project Baseline Report 2024: Initial Mangrove Belt & Coastal Community Assessment",
    },
    summary: {
      id: "Laporan baseline proyek sebagai pijakan pembandingan capaian rehabilitasi pesisir dan pendampingan gampong di Aceh Besar serta Banda Aceh.",
      en: "Foundational project baseline report benchmarking coastal rehabilitation progress and village facilitation in Aceh Besar and Banda Aceh.",
    },
    category: "research",
    categoryLabel: { id: "Research", en: "Research" },
    year: "2024",
    docLanguage: "ID",
    format: "PDF",
    fileSize: "2.5 MB",
    author: {
      id: "Tim Riset & Monitoring Natural Aceh",
      en: "Natural Aceh Research & Monitoring Team",
    },
    license: "Public Use",
    relatedProgramSlug: "mangrove-restoration",
    relatedProgramTitle: {
      id: "Mangrove Restoration",
      en: "Mangrove Restoration",
    },
    sdgNumbers: [13, 14, 15],
    isInstitutionalReport: true,
    visibility: "public",
    previewExcerpt: {
      id: "Menetapkan indikator awal sebelum penanaman dan memetakan kapasitas kelembagaan gampong untuk mendukung evaluasi berbasis bukti.",
      en: "Establishes pre-planting indicators and maps village institutional capacity to anchor evidence-based impact evaluation.",
    },
  },
];

// Public-only view ensuring zero internal/restricted items ever leak into public lists
export const PUBLIC_PUBLICATIONS = PUBLICATIONS_DATA.filter(
  (doc) => doc.visibility === "public"
);
