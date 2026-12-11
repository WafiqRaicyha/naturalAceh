import type { Language } from "@/context/LanguageContext";
import type { SdgNumber } from "./programsData";

export interface LocalizedText {
  id: string;
  en: string;
}

export interface OfficialSocialLink {
  id: "instagram" | "youtube" | "tiktok" | "linkedin";
  name: string;
  ariaLabel: string;
  href: string;
}

export const OFFICIAL_SOCIAL_LINKS: OfficialSocialLink[] = [
  {
    id: "instagram",
    name: "Instagram",
    ariaLabel: "Instagram Natural Aceh",
    href: "https://www.instagram.com/naturalaceh",
  },
  {
    id: "youtube",
    name: "YouTube",
    ariaLabel: "YouTube Natural Aceh",
    href: "https://youtube.com/@naturalaceh485",
  },
  {
    id: "tiktok",
    name: "TikTok",
    ariaLabel: "TikTok Natural Aceh",
    href: "https://www.tiktok.com/@naturalaceh",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    ariaLabel: "LinkedIn Natural Aceh",
    href: "https://www.linkedin.com/in/natural-aceh-7a8bb2340",
  },
];

export const OFFICIAL_WHATSAPP = {
  display: "0857-2493-1784",
  href: "https://wa.me/6285724931784",
  label: {
    id: "WhatsApp Resmi",
    en: "Official WhatsApp",
  },
  ctaLabel: {
    id: "Hubungi via WhatsApp",
    en: "Chat via WhatsApp",
  },
};

export interface NavItem {
  id: string;
  href: string;
  label: LocalizedText;
}

export interface SdgItem {
  number: SdgNumber;
  color: string;
  textColor: string;
  shortName: LocalizedText;
  title: LocalizedText;
  targetExample: string;
  contributionType: "direct" | "indirect" | "strategic";
  rationale: LocalizedText;
}

export interface ProgramItem {
  id: string;
  slug: string;
  title: LocalizedText;
  region: LocalizedText;
  statusLabel: LocalizedText;
  summary: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  sdgs: SdgNumber[];
  accentSdgColor: string;
}

export interface ImpactKpiItem {
  id: string;
  label: LocalizedText;
  value: LocalizedText | null;
  unit: LocalizedText | null;
  unavailableText?: LocalizedText;
  period: LocalizedText;
  source: LocalizedText;
  verificationStatus: "placeholder" | "collecting";
  verificationLabel: LocalizedText;
  definition: LocalizedText;
  methodology: LocalizedText;
}

export interface ActivityItem {
  id: string;
  slug: string;
  category: "news" | "story" | "event";
  categoryLabel: LocalizedText;
  accentColor: string;
  date: LocalizedText;
  readTime: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  sdgTags: SdgNumber[];
}

export function pickText(text: LocalizedText, lang: Language): string {
  return text[lang];
}

export const SITE_META = {
  brandName: "Natural Aceh",
  tagline: "Nature. People. Impact.",
  subTagline: {
    id: "Aksi Lokal, Dampak Global Melalui SDGs.",
    en: "Local Action, Global Impact Through the SDGs.",
  },
  skipToContent: {
    id: "Langsung ke konten utama",
    en: "Skip to main content",
  },
  partnerCta: {
    id: "Kolaborator",
    en: "Collaborators",
  },
  partnerCtaShort: {
    id: "Kolaborator",
    en: "Collaborators",
  },
};

export const NAVIGATION = {
  mainGroupLabel: {
    id: "Utama",
    en: "Main",
  },
  insightsGroupLabel: {
    id: "Wawasan",
    en: "Insights",
  },
  organizationGroupLabel: {
    id: "Organisasi",
    en: "Organization",
  },
  discoverGroupLabel: {
    id: "Eksplorasi",
    en: "Discover",
  },
  topLinks: [
    { id: "home", href: "/", label: { id: "Beranda", en: "Home" } },
    {
      id: "our-work",
      href: "/programs",
      label: { id: "Program Kami", en: "Our Work" },
    },
    {
      id: "sdgs-impact",
      href: "/sdgs",
      label: { id: "Dampak SDGs", en: "SDGs Impact" },
    },
  ] as NavItem[],
  insights: [
    {
      id: "impact-reports",
      href: "/reports",
      label: { id: "Dampak & Laporan", en: "Impact & Reports" },
    },
    {
      id: "knowledge-hub",
      href: "/knowledge",
      label: { id: "Pusat Pengetahuan", en: "Knowledge Hub" },
    },
    {
      id: "news",
      href: "/news",
      label: { id: "Berita & Cerita", en: "News & Stories" },
    },
  ] as NavItem[],
  organization: [
    {
      id: "about",
      href: "/about",
      label: { id: "Tentang Kami", en: "About Us" },
    },
    {
      id: "kolaborator",
      href: "/kolaborator",
      label: { id: "Kolaborator", en: "Collaborators" },
    },
    {
      id: "get-involved",
      href: "/get-involved",
      label: { id: "Terlibat", en: "Get Involved" },
    },
    {
      id: "contact",
      href: "/contact",
      label: { id: "Kontak", en: "Contact" },
    },
  ] as NavItem[],
  main: [
    { id: "home", href: "/", label: { id: "Beranda", en: "Home" } },
    {
      id: "our-work",
      href: "/programs",
      label: { id: "Program Kami", en: "Our Work" },
    },
    {
      id: "sdgs-impact",
      href: "/sdgs",
      label: { id: "Dampak SDGs", en: "SDGs Impact" },
    },
    {
      id: "impact-reports",
      href: "/reports",
      label: { id: "Dampak & Laporan", en: "Impact & Reports" },
    },
  ] as NavItem[],
  discover: [
    {
      id: "about",
      href: "/about",
      label: { id: "Tentang Kami", en: "About Us" },
    },
    {
      id: "news",
      href: "/news",
      label: { id: "Berita & Cerita", en: "News & Stories" },
    },
    {
      id: "knowledge-hub",
      href: "/knowledge",
      label: { id: "Pusat Pengetahuan", en: "Knowledge Hub" },
    },
    {
      id: "kolaborator",
      href: "/kolaborator",
      label: { id: "Kolaborator", en: "Collaborators" },
    },
    {
      id: "get-involved",
      href: "/get-involved",
      label: { id: "Terlibat", en: "Get Involved" },
    },
    {
      id: "contact",
      href: "/contact",
      label: { id: "Kontak", en: "Contact" },
    },
  ] as NavItem[],
};

export const HERO_DATA = {
  eyebrow: "NATURAL ACEH • ACEH, INDONESIA",
  headline: "NATURE. PEOPLE. IMPACT.",
  subheadline: {
    id: "Local Action, Global Impact Through the SDGs.",
    en: "Local Action, Global Impact Through the SDGs.",
  },
  description: {
    id: "Bersama masyarakat pesisir dan desa di Aceh, kami memulihkan ekosistem mangrove serta padang lamun, memperkuat penghidupan berkelanjutan, dan mendokumentasikan kontribusi nyata terhadap Tujuan Pembangunan Berkelanjutan (SDGs) berbasis bukti.",
    en: "Working alongside coastal and rural communities across Aceh, we restore mangrove and seagrass ecosystems, strengthen sustainable livelihoods, and document verifiable contributions to the Sustainable Development Goals (SDGs).",
  },
  primaryCta: {
    label: { id: "Jelajahi Program", en: "Explore Programs" },
    href: "/programs",
  },
  secondaryCta: {
    label: { id: "Lihat Kontribusi SDGs", en: "View SDGs Impact" },
    href: "/sdgs",
  },
  heroImage: "/images/hero-mangrove-aceh.svg",
  heroImageAlt: {
    id: "Lanskap ekosistem mangrove pesisir Aceh pada pagi hari dengan perairan muara yang tenang dan perahu nelayan tradisional di sisi kanan.",
    en: "Lush coastal mangrove estuary landscape in Aceh at golden morning light with tranquil brackish water and a traditional wooden fishing boat on the right.",
  },
};

export const ABOUT_OVERVIEW_DATA = {
  eyebrow: {
    id: "SIAPA KAMI",
    en: "WHO WE ARE",
  },
  heading: {
    id: "Konservasi Berbasis Komunitas yang Berpihak pada Alam dan Manusia",
    en: "Community-Led Conservation Grounded in Nature and People",
  },
  leadPrefix: {
    id: "Natural Aceh adalah organisasi konservasi lingkungan dan pemberdayaan masyarakat di Aceh yang menghubungkan ",
    en: "Natural Aceh is a coastal conservation and community empowerment organization in Aceh connecting ",
  },
  leadHighlight: {
    id: "aksi pemulihan ekosistem lokal",
    en: "local ecosystem restoration",
  },
  leadSuffix: {
    id: " dengan kerangka akuntabilitas SDGs yang terukur. Setiap inisiatif dirancang bersama gampong, perempuan pesisir, akademisi, dan mitra lintas sektor agar manfaat ekologis tumbuh beriringan dengan kesejahteraan warga.",
    en: " with measurable SDGs accountability. Every initiative is co-designed with coastal villages, women stewards, researchers, and cross-sector partners so ecological recovery grows hand in hand with community well-being.",
  },
  pillars: [
    {
      number: "01",
      title: {
        id: "Ekosistem & Konservasi",
        en: "Ecosystems & Conservation",
      },
      description: {
        id: "Rehabilitasi mangrove, padang lamun, dan koridor lahan basah pesisir berbasis sains ekologis serta pemantauan kelangsungan hidup berkala.",
        en: "Science-based rehabilitation of mangroves, seagrass meadows, and coastal wetland corridors backed by periodic survival monitoring.",
      },
    },
    {
      number: "02",
      title: {
        id: "Penghidupan Berkelanjutan",
        en: "Sustainable Livelihoods",
      },
      description: {
        id: "Penguatan usaha lokal ramah ekosistem—termasuk budidaya tiram berkelanjutan dan kelompok perempuan lahan basah—untuk nilai tambah ekonomi desa.",
        en: "Strengthening nature-positive local enterprises—including eco-oyster aquaculture and women-led wetland cooperatives—for lasting village prosperity.",
      },
    },
    {
      number: "03",
      title: {
        id: "Kolaborasi Komunitas",
        en: "Community Collaboration",
      },
      description: {
        id: "Tata kelola partisipatif bersama pemerintah gampong, pemuda, akademisi, dan mitra donor dengan transparansi data serta prinsip Evidence Before Claims.",
        en: "Participatory governance with village institutions, youth, academia, and partners anchored by transparent reporting and Evidence Before Claims.",
      },
    },
  ],
  actionLink: {
    label: {
      id: "Pelajari Tentang Natural Aceh & Tata Kelola Kami",
      en: "Learn More About Natural Aceh & Our Governance",
    },
    href: "/about",
  },
};

export const SDG_MAP: Record<SdgNumber, SdgItem> = {
  4: {
    number: 4,
    color: "#C5192D",
    textColor: "#FFFFFF",
    shortName: { id: "Pendidikan Berkualitas", en: "Quality Education" },
    title: {
      id: "Pendidikan Berkualitas",
      en: "Quality Education",
    },
    targetExample: "Target 4.4 / 4.7",
    contributionType: "direct",
    rationale: {
      id: "Memperluas literasi lingkungan, kepemimpinan pemuda, dan pelatihan keterampilan teknis untuk keberlanjutan komunitas di Aceh.",
      en: "Expanding environmental literacy, youth leadership, and technical skills training for community sustainability across Aceh.",
    },
  },
  5: {
    number: 5,
    color: "#FF3A21",
    textColor: "#FFFFFF",
    shortName: { id: "Kesetaraan Gender", en: "Gender Equality" },
    title: {
      id: "Kesetaraan Gender",
      en: "Gender Equality",
    },
    targetExample: "Target 5.5",
    contributionType: "direct",
    rationale: {
      id: "Memperkuat kepemimpinan dan partisipasi aktif perempuan pesisir dalam pengelolaan pembibitan mangrove serta pengambilan keputusan ekonomi lahan basah.",
      en: "Strengthening coastal women's leadership and active participation in mangrove nursery governance and wetland livelihood decision-making.",
    },
  },
  7: {
    number: 7,
    color: "#FCC30B",
    textColor: "#1B4332",
    shortName: { id: "Energi Bersih", en: "Clean Energy" },
    title: {
      id: "Energi Bersih & Terjangkau",
      en: "Affordable and Clean Energy",
    },
    targetExample: "Target 7.1 / 7.2",
    contributionType: "direct",
    rationale: {
      id: "Mendorong pemanfaatan energi surya untuk mendukung komunitas lokal, fasilitas publik atau usaha pesisir, serta transisi energi bersih di Aceh.",
      en: "Advancing solar energy adoption to power local communities, public facilities or coastal enterprises, and clean energy transition in Aceh.",
    },
  },
  8: {
    number: 8,
    color: "#A21942",
    textColor: "#FFFFFF",
    shortName: { id: "Pekerjaan Layak", en: "Decent Work" },
    title: {
      id: "Pekerjaan Layak & Pertumbuhan Ekonomi",
      en: "Decent Work & Economic Growth",
    },
    targetExample: "Target 8.3",
    contributionType: "direct",
    rationale: {
      id: "Mendorong pengembangan unit usaha lokal berbasis sumber daya pesisir berkelanjutan seperti budidaya Eco Oyster serta akses kerja inklusif.",
      en: "Supporting sustainable coastal micro-enterprises such as Eco Oyster farming as well as inclusive employment and livelihood opportunities.",
    },
  },
  10: {
    number: 10,
    color: "#DD1367",
    textColor: "#FFFFFF",
    shortName: { id: "Berkurangnya Kesenjangan", en: "Reduced Inequalities" },
    title: {
      id: "Berkurangnya Kesenjangan",
      en: "Reduced Inequalities",
    },
    targetExample: "Target 10.2",
    contributionType: "direct",
    rationale: {
      id: "Mendorong inklusi sosial, akses setara, dan partisipasi bermakna bagi penyandang disabilitas serta generasi muda dalam pembangunan berkelanjutan.",
      en: "Advancing social inclusion, equal access, and meaningful participation for persons with disabilities and youth in sustainable development.",
    },
  },
  12: {
    number: 12,
    color: "#BF8B2E",
    textColor: "#FFFFFF",
    shortName: { id: "Konsumsi Bertanggung Jawab", en: "Responsible Production" },
    title: {
      id: "Konsumsi & Produksi yang Bertanggung Jawab",
      en: "Responsible Consumption & Production",
    },
    targetExample: "Target 12.2",
    contributionType: "indirect",
    rationale: {
      id: "Menerapkan praktik pengelolaan sumber daya hayati pesisir secara lestari dan minim limbah bersama kelompok nelayan serta pengelola usaha lokal.",
      en: "Advancing sustainable, low-waste coastal resource harvesting practices alongside local fisherfolk and community enterprise groups.",
    },
  },
  13: {
    number: 13,
    color: "#3F7E44",
    textColor: "#FFFFFF",
    shortName: { id: "Penanganan Iklim", en: "Climate Action" },
    title: {
      id: "Penanganan Perubahan Iklim",
      en: "Climate Action",
    },
    targetExample: "Target 13.1",
    contributionType: "direct",
    rationale: {
      id: "Meningkatkan daya lenting pesisir Aceh terhadap abrasi dan dampak iklim melalui sabuk hijau ekosistem karbon biru (mangrove & lamun) serta transisi energi bersih.",
      en: "Building coastal resilience across Aceh against erosion and climate hazards through blue-carbon greenbelts (mangroves & seagrass) and clean energy transition.",
    },
  },
  14: {
    number: 14,
    color: "#0A97D9",
    textColor: "#FFFFFF",
    shortName: { id: "Ekosistem Lautan", en: "Life Below Water" },
    title: {
      id: "Ekosistem Lautan",
      en: "Life Below Water",
    },
    targetExample: "Target 14.2",
    contributionType: "direct",
    rationale: {
      id: "Melindungi dan memulihkan habitat pesisir serta padang lamun yang menopang kualitas perairan muara dan keanekaragaman hayati laut.",
      en: "Protecting and restoring coastal habitats and seagrass meadows that sustain estuarine water quality and marine biodiversity.",
    },
  },
  15: {
    number: 15,
    color: "#56C02B",
    textColor: "#FFFFFF",
    shortName: { id: "Ekosistem Daratan", en: "Life on Land" },
    title: {
      id: "Ekosistem Daratan",
      en: "Life on Land",
    },
    targetExample: "Target 15.1",
    contributionType: "strategic",
    rationale: {
      id: "Menjaga konektivitas ekosistem lahan basah daratan-pesisir serta keanekaragaman hayati lokal melalui perencanaan lanskap dan riset bersama gampong.",
      en: "Safeguarding inland-to-coastal wetland connectivity and native biodiversity through participatory village landscape stewardship and applied research.",
    },
  },
  17: {
    number: 17,
    color: "#19486A",
    textColor: "#FFFFFF",
    shortName: { id: "Kemitraan Global", en: "Partnerships" },
    title: {
      id: "Kemitraan untuk Mencapai Tujuan",
      en: "Partnerships for the Goals",
    },
    targetExample: "Target 17.6",
    contributionType: "direct",
    rationale: {
      id: "Memperkuat kolaborasi riset terapan, pertukaran pengetahuan berbasis bukti, dan kemitraan peningkatan kapasitas bersama akademisi serta mitra pembangunan.",
      en: "Strengthening applied research collaboration, evidence-led knowledge sharing, and capacity-building partnerships with academia and development partners.",
    },
  },
};

export const PRIORITY_SDGS: SdgItem[] = [
  SDG_MAP[5],
  SDG_MAP[8],
  SDG_MAP[12],
  SDG_MAP[13],
  SDG_MAP[14],
  SDG_MAP[15],
];

export const PROGRAM_HIGHLIGHTS_DATA = {
  eyebrow: {
    id: "PROGRAM PILIHAN (KANDIDAT)",
    en: "FEATURED PROGRAMS (CANDIDATE)",
  },
  heading: {
    id: "Aksi Lapangan Bersama Komunitas Pesisir Aceh",
    en: "Field Action With Coastal Communities in Aceh",
  },
  subtitle: {
    id: "Empat inisiatif kandidat yang memadukan pemulihan ekosistem pesisir, ketangguhan iklim, dan penguatan ekonomi warga secara terukur.",
    en: "Four candidate initiatives uniting coastal ecosystem recovery, climate resilience, and measurable community livelihood strengthening.",
  },
  viewAllLink: {
    label: {
      id: "Lihat Seluruh Portofolio Program",
      en: "Explore All Programs",
    },
    href: "/programs",
  },
  programs: [
    {
      id: "mangrove-restoration",
      slug: "mangrove-restoration",
      title: {
        id: "Mangrove Restoration",
        en: "Mangrove Restoration",
      },
      region: {
        id: "Aceh Besar & Banda Aceh",
        en: "Aceh Besar & Banda Aceh",
      },
      statusLabel: {
        id: "Draft / Contoh Data",
        en: "Draft / Sample Data",
      },
      summary: {
        id: "Rehabilitasi kawasan mangrove pesisir bersama kelompok pengelola gampong melalui pembibitan spesies lokal, penanaman berbasis hidrologi, dan pemantauan kelangsungan hidup.",
        en: "Community-led coastal mangrove rehabilitation combining native nurseries, hydrology-informed planting, and periodic survival monitoring.",
      },
      image: "/images/program-mangrove.svg",
      imageAlt: {
        id: "Anggota komunitas pesisir Aceh menanam bibit mangrove Rhizophora di area pasang surut Aceh Besar pada pagi hari.",
        en: "Coastal community members in Aceh planting Rhizophora mangrove seedlings along a tidal mudflat in Aceh Besar at sunrise.",
      },
      sdgs: [13, 14, 15],
      accentSdgColor: "#3F7E44",
    },
    {
      id: "women-for-wetlands",
      slug: "women-for-wetlands",
      title: {
        id: "Women for Wetlands",
        en: "Women for Wetlands",
      },
      region: {
        id: "Banda Aceh & Pidie",
        en: "Banda Aceh & Pidie",
      },
      statusLabel: {
        id: "Draft / Contoh Data",
        en: "Draft / Sample Data",
      },
      summary: {
        id: "Pemberdayaan kelompok perempuan pesisir sebagai penggerak pembibitan lahan basah, edukasi konservasi lintas generasi, dan pengelolaan usaha kolektif berkelanjutan.",
        en: "Empowering coastal women's groups as stewards of wetland nurseries, intergenerational conservation education, and sustainable collective enterprises.",
      },
      image: "/images/program-women-wetlands.svg",
      imageAlt: {
        id: "Kelompok perempuan Aceh merawat bibit mangrove di rumah pembibitan pesisir di tepi perairan muara yang tenang.",
        en: "Acehnese women coastal stewards tending young mangrove saplings together in a sunlit nursery beside a calm estuary.",
      },
      sdgs: [5, 8, 13],
      accentSdgColor: "#FF3A21",
    },
    {
      id: "eco-oyster",
      slug: "eco-oyster",
      title: {
        id: "Eco Oyster",
        en: "Eco Oyster",
      },
      region: {
        id: "Banda Aceh & Aceh Besar",
        en: "Banda Aceh & Aceh Besar",
      },
      statusLabel: {
        id: "Draft / Contoh Data",
        en: "Draft / Sample Data",
      },
      summary: {
        id: "Pengembangan budidaya tiram ramah ekosistem di perairan muara bermangrove untuk meningkatkan nilai tambah ekonomi kelompok pencari tiram tanpa merusak akar mangrove.",
        en: "Developing mangrove-friendly eco-oyster aquaculture in estuarine creeks to boost community harvesters' income without damaging mangrove roots.",
      },
      image: "/images/program-eco-oyster.svg",
      imageAlt: {
        id: "Rak budidaya tiram ramah lingkungan yang digantung di perairan muara jernih dikelilingi akar mangrove di pesisir Aceh.",
        en: "Sustainable eco-oyster aquaculture racks suspended in clear estuarine tidal water framed by healthy mangrove roots in Aceh.",
      },
      sdgs: [8, 12, 14],
      accentSdgColor: "#A21942",
    },
    {
      id: "seagrass-restoration",
      slug: "seagrass-restoration",
      title: {
        id: "Seagrass Restoration",
        en: "Seagrass Restoration",
      },
      region: {
        id: "Sabang & Aceh Besar",
        en: "Sabang & Aceh Besar",
      },
      statusLabel: {
        id: "Draft / Contoh Data",
        en: "Draft / Sample Data",
      },
      summary: {
        id: "Pemetaan, perlindungan, dan uji pemulihan ekosistem padang lamun sebagai habitat penting biota pesisir serta penyerap karbon biru bersama nelayan lokal.",
        en: "Mapping, protecting, and piloting restoration of coastal seagrass meadows as vital marine nurseries and blue-carbon sinks with local fishers.",
      },
      image: "/images/program-seagrass.svg",
      imageAlt: {
        id: "Hamparan padang lamun hijau jernih di perairan dangkal pesisir Aceh dengan sinar matahari menembus permukaan air.",
        en: "Crystal-clear shallow coastal seagrass meadow off the coast of Aceh with green blades illuminated by dappled sunlight.",
      },
      sdgs: [13, 14, 12],
      accentSdgColor: "#0A97D9",
    },
  ] as ProgramItem[],
};

export const SDG_HIGHLIGHTS_DATA = {
  eyebrow: {
    id: "6 SDGS PRIORITAS (KANDIDAT)",
    en: "6 PRIORITY SDGS (CANDIDATE)",
  },
  heading: {
    id: "Kerangka Kontribusi SDGs Berbasis Bukti",
    en: "Evidence-Based SDGs Contribution Framework",
  },
  explanatoryNote: {
    id: "Pemetaan SDGs dilakukan hingga tingkat target, kontribusi, dan bukti terverifikasi — bukan sekadar logo.",
    en: "SDGs mapping is conducted down to specific targets, contribution types, and verified evidence — not merely logos.",
  },
  contributionLabels: {
    direct: { id: "Direct Contribution", en: "Direct Contribution" },
    indirect: { id: "Indirect Contribution", en: "Indirect Contribution" },
    strategic: { id: "Strategic Alignment", en: "Strategic Alignment" },
  },
  actionLink: {
    label: {
      id: "Telusuri Matriks Target & Bukti SDGs",
      en: "Explore SDGs Target & Evidence Matrix",
    },
    href: "/sdgs",
  },
};

export const IMPACT_SNAPSHOT_DATA = {
  eyebrow: {
    id: "IMPACT SNAPSHOT • EVIDENCE BEFORE CLAIMS",
    en: "IMPACT SNAPSHOT • EVIDENCE BEFORE CLAIMS",
  },
  heading: {
    id: "Ringkasan Dampak Terstruktur & Transparan",
    en: "Structured & Transparent Impact Snapshot",
  },
  subtitle: {
    id: "Setiap angka dilengkapi definisi operasional, periode pencatatan, sumber data, dan status verifikasi. Indikator yang belum tervalidasi tidak pernah ditampilkan sebagai angka 0.",
    en: "Every figure carries an operational definition, reporting period, data source, and verification status. Indicators still under collection are never displayed as 0.",
  },
  labels: {
    period: { id: "Periode", en: "Period" },
    source: { id: "Sumber Data", en: "Data Source" },
    status: { id: "Status", en: "Status" },
    toggleMethodology: {
      id: "Lihat Definisi & Metodologi",
      en: "View Definition & Methodology",
    },
    definitionHeading: { id: "Definisi Indikator", en: "Indicator Definition" },
    methodologyHeading: {
      id: "Metodologi Pencatatan",
      en: "Recording Methodology",
    },
  },
  actionLink: {
    label: {
      id: "Buka Dashboard Dampak & Laporan Tahunan",
      en: "Open Impact Dashboard & Annual Reports",
    },
    href: "/reports",
  },
  kpis: [
    {
      id: "restoration-area",
      label: {
        id: "Luas Area Restorasi Pesisir",
        en: "Coastal Restoration Area",
      },
      value: { id: "42,5", en: "42.5" },
      unit: { id: "Hektare", en: "Hectares" },
      period: { id: "2022–2026", en: "2022–2026" },
      source: {
        id: "Monitoring Lapangan Natural Aceh",
        en: "Natural Aceh Field Monitoring",
      },
      verificationStatus: "placeholder",
      verificationLabel: {
        id: "",
        en: "",
      },
      definition: {
        id: "Total luas poligon area pesisir (mangrove dan zona uji lamun) yang ditanam dan dipantau bersama kelompok masyarakat dampingan pada tingkat administratif kabupaten/kota.",
        en: "Cumulative polygon area of coastal restoration plots (mangrove and seagrass pilots) planted and monitored with community partner groups at district administrative level.",
      },
      methodology: {
        id: "Verifikasi poligon GPS lapangan secara berkala dan audit tingkat kelangsungan hidup (survival rate) minimal 6 bulan pasca-tanam sebelum diterbitkan.",
        en: "Periodic field GPS polygon verification combined with survival-rate checks at least 6 months post-planting prior to publication.",
      },
    },
    {
      id: "community-groups",
      label: {
        id: "Kelompok Komunitas Dampingan",
        en: "Partner Community Groups",
      },
      value: { id: "18", en: "18" },
      unit: { id: "Kelompok Aktif", en: "Active Groups" },
      period: { id: "2024–2026", en: "2024–2026" },
      source: {
        id: "Basis Data Pendampingan Gampong",
        en: "Village Facilitation Registry",
      },
      verificationStatus: "placeholder",
      verificationLabel: {
        id: "",
        en: "",
      },
      definition: {
        id: "Jumlah kelompok masyarakat pesisir, kelompok perempuan lahan basah, dan forum pemuda gampong yang memiliki rencana kerja konservasi bersama Natural Aceh.",
        en: "Number of coastal community groups, women's wetland collectives, and village youth forums actively implementing joint conservation workplans with Natural Aceh.",
      },
      methodology: {
        id: "Dihitung berdasarkan berita acara kesepakatan kerja sama tingkat gampong dan catatan kehadiran kegiatan lapangan selama periode pelaporan berjalan.",
        en: "Counted from documented village partnership agreements and verified field activity attendance logs within the active reporting period.",
      },
    },
    {
      id: "local-enterprises",
      label: {
        id: "Unit Usaha Lokal Berkelanjutan",
        en: "Sustainable Local Enterprises",
      },
      value: { id: "12", en: "12" },
      unit: { id: "Unit Usaha", en: "Enterprise Units" },
      period: { id: "2024–2026", en: "2024–2026" },
      source: {
        id: "Laporan Program Livelihood",
        en: "Livelihood Program Reports",
      },
      verificationStatus: "placeholder",
      verificationLabel: {
        id: "",
        en: "",
      },
      definition: {
        id: "Jumlah unit usaha mikro berbasis ekosistem pesisir (seperti Eco Oyster dan pembibitan mangrove mandiri) yang menerapkan praktik ramah lingkungan.",
        en: "Number of nature-positive coastal micro-enterprises (such as Eco Oyster cultivation and independent mangrove nurseries) practicing eco-friendly harvesting.",
      },
      methodology: {
        id: "Penilaian rutin terhadap keberlanjutan operasi usaha, penerapan standar ramah ekosistem, serta catatan produksi kolektif kelompok binaan.",
        en: "Routine assessment of operational continuity, eco-friendly compliance standards, and collective production records of supported groups.",
      },
    },
    {
      id: "blue-carbon-baseline",
      label: {
        id: "Estimasi Serapan Karbon Biru Terverifikasi",
        en: "Verified Blue Carbon Sequestration Estimate",
      },
      value: null,
      unit: null,
      unavailableText: {
        id: "Data belum tersedia",
        en: "Data not yet available",
      },
      period: { id: "Baseline 2026 (Dalam Proses)", en: "2026 Baseline (In Progress)" },
      source: {
        id: "Protokol Kolaborasi Riset Akademik",
        en: "Academic Research Collaboration Protocol",
      },
      verificationStatus: "collecting",
      verificationLabel: {
        id: "Sedang Dikumpulkan",
        en: "Data Collection Ongoing",
      },
      definition: {
        id: "Estimasi stok dan serapan karbon organik (tCO2e) pada plot mangrove dan padang lamun yang diukur mengikuti protokol ilmiah terstandar.",
        en: "Estimated organic carbon stock and sequestration (tCO2e) across mangrove and seagrass plots measured under standardized scientific protocols.",
      },
      methodology: {
        id: "Sesuai prinsip Evidence Before Claims, angka tidak akan ditampilkan hingga pengambilan sampel biomassa serta validasi mitra akademik selesai dilakukan.",
        en: "Under our Evidence Before Claims principle, no numeric figure will be published until field biomass sampling and academic peer validation are completed.",
      },
    },
  ] as ImpactKpiItem[],
};

export const LATEST_ACTIVITIES_DATA = {
  eyebrow: {
    id: "KEGIATAN & BERITA TERBARU",
    en: "LATEST ACTIVITIES & NEWS",
  },
  heading: {
    id: "Cerita dari Lapangan & Pembaruan Program",
    en: "Field Stories & Program Updates",
  },
  viewAllLink: {
    label: {
      id: "Baca Semua Berita & Cerita Perubahan",
      en: "Read All News & Stories of Change",
    },
    href: "/news",
  },
  items: [
    {
      id: "mangrove-monitoring-aceh-besar",
      slug: "mangrove-monitoring-aceh-besar",
      category: "news",
      categoryLabel: { id: "News", en: "News" },
      accentColor: "#1D4E89",
      date: { id: "14 Nov 2026", en: "14 Nov 2026" },
      readTime: { id: "4 mnt baca", en: "4 min read" },
      title: {
        id: "Pemantauan Partisipatif Sabuk Mangrove Semester II Bersama Gampong Pesisir Aceh Besar",
        en: "Participatory Semester II Mangrove Belt Monitoring With Aceh Besar Coastal Villages",
      },
      summary: {
        id: "Tim lapangan Natural Aceh bersama perwakilan gampong merampungkan pencatatan tingkat tumbuh bibit serta pemetaan zona rawan abrasi sebagai dasar rencana tanam 2027.",
        en: "Natural Aceh field staff and village stewards completed seedling survival assessments and erosion-zone mapping to guide 2027 restoration priorities.",
      },
      image: "/images/activity-news.svg",
      imageAlt: {
        id: "Tim konservasi dan perwakilan gampong meninjau peta pesisir dan buku catatan pemantauan di dermaga kayu dekat muara mangrove.",
        en: "Conservation field researchers and village leaders reviewing coastal maps and monitoring notebooks on a wooden jetty overlooking a mangrove river.",
      },
      sdgTags: [13, 14],
    },
    {
      id: "story-women-wetlands-nursery",
      slug: "story-women-wetlands-nursery",
      category: "story",
      categoryLabel: { id: "Story of Change", en: "Story of Change" },
      accentColor: "#FF3A21",
      date: { id: "02 Nov 2026", en: "02 Nov 2026" },
      readTime: { id: "6 mnt baca", en: "6 min read" },
      title: {
        id: "Dari Pembibitan ke Kemandirian: Peran Perempuan Pesisir Menjaga Lahan Basah Aceh",
        en: "From Nurseries to Stewardship: How Coastal Women Safeguard Aceh's Wetlands",
      },
      summary: {
        id: "Kisah kelompok Women for Wetlands membangun pembibitan mangrove mandiri yang tidak hanya memulihkan garis pantai, tetapi juga memperluas ruang kepemimpinan perempuan desa.",
        en: "Inside the Women for Wetlands collective building community-managed nurseries that restore shorelines while expanding women's leadership across coastal villages.",
      },
      image: "/images/activity-story.svg",
      imageAlt: {
        id: "Potret pegiat konservasi pesisir Aceh tersenyum sambil memegang bibit mangrove hijau sehat dalam cahaya pagi yang hangat.",
        en: "Editorial portrait of a smiling Acehnese coastal community steward holding a vibrant green mangrove seedling in warm morning light.",
      },
      sdgTags: [5, 8],
    },
    {
      id: "aceh-sdgs-coastal-dialogue",
      slug: "aceh-sdgs-coastal-dialogue",
      category: "event",
      categoryLabel: { id: "Event", en: "Event" },
      accentColor: "#3F7E44",
      date: { id: "21 Okt 2026", en: "21 Oct 2026" },
      readTime: { id: "3 mnt baca", en: "3 min read" },
      title: {
        id: "Forum Kolaborasi Pesisir Aceh: Menyelaraskan Indikator Konservasi Lokal dengan Target SDGs",
        en: "Aceh Coastal Collaboration Forum: Aligning Local Conservation Indicators With SDGs Targets",
      },
      summary: {
        id: "Pertemuan lintas pihak bersama akademisi, kelompok nelayan, dan mitra pembangunan untuk merumuskan standar dokumentasi dampak pesisir yang terbuka dan akuntabel.",
        en: "A multi-stakeholder dialogue convening researchers, fisher collectives, and development partners to co-design open, accountable coastal impact standards.",
      },
      image: "/images/activity-event.svg",
      imageAlt: {
        id: "Peserta forum kolaborasi pesisir berdiskusi di balai kayu terbuka dekat pesisir Aceh dengan peta dan bahan diskusi di atas meja.",
        en: "Diverse coastal stakeholders and conservationists in a collaborative resilience workshop under an open-air wooden pavilion near the Aceh coast.",
      },
      sdgTags: [14, 15],
    },
  ] as ActivityItem[],
};

export const PARTNERSHIP_CTA_DATA = {
  eyebrow: {
    id: "KOLABORATOR & JEJARING",
    en: "COLLABORATORS & NETWORKS",
  },
  heading: {
    id: "Bangun Dampak Pesisir yang Terverifikasi Bersama Natural Aceh",
    en: "Build Verified Coastal Impact Together With Natural Aceh",
  },
  description: {
    id: "Kami membuka ruang kolaborasi bagi lembaga filantropi, mitra CSR, institusi riset, pemerintah daerah, dan relawan yang berkomitmen pada konservasi berbasis komunitas dan pelaporan SDGs yang transparan.",
    en: "We welcome collaborations with philanthropy, CSR leaders, research institutions, local governments, and volunteers committed to community-led conservation and transparent SDGs reporting.",
  },
  primaryCta: {
    label: { id: "Kolaborator", en: "Collaborators" },
    href: "/kolaborator",
  },
  secondaryCta: {
    label: { id: "Hubungi Tim Kami", en: "Contact Our Team" },
    href: "/contact",
  },
};

export const FOOTER_DATA = {
  summary: {
    id: "Platform konservasi berbasis komunitas dan dampak SDGs di Aceh. Menghubungkan pemulihan ekosistem pesisir, ketangguhan masyarakat, dan akuntabilitas bukti.",
    en: "Community-led conservation and SDGs impact platform in Aceh. Connecting coastal ecosystem restoration, community resilience, and evidence-based accountability.",
  },
  columns: [
    {
      id: "our-work",
      heading: { id: "Program Kami", en: "Our Work" },
      links: [
        {
          label: { id: "Mangrove Restoration", en: "Mangrove Restoration" },
          href: "/programs/mangrove-restoration",
        },
        {
          label: { id: "Women for Wetlands", en: "Women for Wetlands" },
          href: "/programs/women-for-wetlands",
        },
        {
          label: { id: "Eco Oyster", en: "Eco Oyster" },
          href: "/programs/eco-oyster",
        },
        {
          label: { id: "Pasar Laut Aceh", en: "Pasar Laut Aceh" },
          href: "/programs/pasar-laut-aceh",
        },
        {
          label: { id: "Seagrass Restoration", en: "Seagrass Restoration" },
          href: "/programs/seagrass-restoration",
        },
      ],
    },
    {
      id: "sdgs-impact",
      heading: { id: "SDGs & Dampak", en: "SDGs & Impact" },
      links: [
        {
          label: { id: "6 SDGs Prioritas", en: "6 Priority SDGs" },
          href: "/sdgs",
        },
        {
          label: { id: "Ringkasan Dampak", en: "Impact Snapshot" },
          href: "/reports",
        },
        {
          label: { id: "Pusat Pengetahuan", en: "Knowledge Hub" },
          href: "/knowledge",
        },
        {
          label: { id: "Metodologi Bukti", en: "Evidence Methodology" },
          href: "/sdgs#methodology",
        },
      ],
    },
    {
      id: "organization",
      heading: { id: "Organisasi", en: "Organization" },
      links: [
        { label: { id: "Tentang Kami", en: "About Us" }, href: "/about" },
        {
          label: { id: "Berita & Cerita", en: "News & Stories" },
          href: "/news",
        },
        {
          label: { id: "Kebijakan Privasi", en: "Privacy Policy" },
          href: "/privacy",
        },
        {
          label: { id: "Pernyataan Aksesibilitas", en: "Accessibility Statement" },
          href: "/accessibility",
        },
      ],
    },
    {
      id: "connect",
      heading: { id: "Terhubung", en: "Connect" },
      links: [
        {
          label: { id: "Kolaborator", en: "Collaborators" },
          href: "/kolaborator",
        },
        {
          label: { id: "Terlibat Bersama", en: "Get Involved" },
          href: "/get-involved",
        },
        { label: { id: "Kontak Resmi", en: "Contact" }, href: "/contact" },
      ],
    },
  ],
  contact: {
    addressLabel: { id: "Sekretariat", en: "Office" },
    address: "Banda Aceh, Aceh, Indonesia",
    email: "info@naturalaceh.org",
    phone: OFFICIAL_WHATSAPP.display,
    whatsappLabel: OFFICIAL_WHATSAPP.label,
    whatsappHref: OFFICIAL_WHATSAPP.href,
  },
  socials: OFFICIAL_SOCIAL_LINKS,
  closingStatement: "LOCAL ACTION, GLOBAL IMPACT",
  closingCta: {
    label: { id: "Kolaborator", en: "Collaborators" },
    href: "/kolaborator",
  },
  copyright: {
    id: "© 2026 Natural Aceh. Hak cipta dilindungi.",
    en: "© 2026 Natural Aceh. All rights reserved.",
  },
};
