import type { LocalizedText } from "./mockData";

export type ProgramThemeKey =
  | "coastal-ecosystem"
  | "blue-livelihoods"
  | "gender-community"
  | "climate-action"
  | "renewable-energy-climate"
  | "youth-inclusion"
  | "research-capacity";

export type ProgramStatusKey = "active" | "completed" | "planned";

export type ProgramLocationKey =
  | "aceh-besar"
  | "banda-aceh"
  | "pesisir-timur-aceh"
  | "sabang";

export type SdgNumber = 4 | 5 | 7 | 8 | 10 | 12 | 13 | 14 | 15 | 17;

export interface ProgramIndicator {
  id: string;
  label: LocalizedText;
  value: LocalizedText | null;
  unit: LocalizedText | null;
  period: LocalizedText;
  source: LocalizedText;
  verificationStatus: "placeholder" | "collecting";
  verificationLabel: LocalizedText;
  definition: LocalizedText;
  methodology: LocalizedText;
}

export interface ProgramSdgContribution {
  sdgNumber: SdgNumber;
  targetCode: string;
  targetTitle: LocalizedText;
  contributionType: "direct" | "indirect" | "strategic";
  rationale: LocalizedText;
  evidence: LocalizedText;
  reviewer: LocalizedText;
}

export interface ProgramPartner {
  name: string;
  role: LocalizedText;
  permissionNote: LocalizedText;
}

export interface RelatedStoryRef {
  title: LocalizedText;
  category: LocalizedText;
  date: LocalizedText;
  href: string;
}

export interface RelatedPublicationRef {
  title: LocalizedText;
  type: LocalizedText;
  year: string;
  fileMeta: string;
  href: string;
}

export interface ProgramDetail {
  id: string;
  slug: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  status: ProgramStatusKey;
  statusLabel: LocalizedText;
  draftBadge: LocalizedText;
  period: LocalizedText;
  regionLabel: LocalizedText;
  locations: ProgramLocationKey[];
  themes: ProgramThemeKey[];
  sdgs: SdgNumber[];
  accentSdgColor: string;
  heroImage: string;
  heroImageAlt: LocalizedText;
  heroCaption: LocalizedText;
  photoCredit: LocalizedText;
  contextParagraphs: LocalizedText[];
  objectives: LocalizedText[];
  targetGroups: LocalizedText[];
  keyActivities: LocalizedText[];
  indicators: ProgramIndicator[];
  sdgContributions: ProgramSdgContribution[];
  partners: ProgramPartner[];
  relatedStories: RelatedStoryRef[];
  relatedPublications: RelatedPublicationRef[];
}

export const PROGRAM_FILTERS_META = {
  themes: [
    { key: "all", label: { id: "Semua Tema", en: "All Themes" } },
    {
      key: "coastal-ecosystem",
      label: { id: "Ekosistem Pesisir", en: "Coastal Ecosystems" },
    },
    {
      key: "blue-livelihoods",
      label: {
        id: "Penghidupan & Ekonomi Biru",
        en: "Livelihoods & Blue Economy",
      },
    },
    {
      key: "gender-community",
      label: { id: "Gender & Komunitas", en: "Gender & Community" },
    },
    { key: "climate-action", label: { id: "Aksi Iklim", en: "Climate Action" } },
    {
      key: "renewable-energy-climate",
      label: {
        id: "Energi Terbarukan & Aksi Iklim",
        en: "Renewable Energy & Climate Action",
      },
    },
    {
      key: "youth-inclusion",
      label: {
        id: "Kepemudaan & Inklusi",
        en: "Youth & Inclusion",
      },
    },
    {
      key: "research-capacity",
      label: {
        id: "Riset & Peningkatan Kapasitas",
        en: "Research & Capacity Building",
      },
    },
  ] as Array<{ key: "all" | ProgramThemeKey; label: LocalizedText }>,

  sdgs: [
    { key: "all", label: { id: "Semua SDGs Terkait", en: "All Related SDGs" } },
    { key: "4", label: { id: "SDG 4 — Pendidikan Berkualitas", en: "SDG 4 — Quality Education" } },
    { key: "5", label: { id: "SDG 5 — Kesetaraan Gender", en: "SDG 5 — Gender Equality" } },
    { key: "7", label: { id: "SDG 7 — Energi Bersih & Terjangkau", en: "SDG 7 — Affordable & Clean Energy" } },
    { key: "8", label: { id: "SDG 8 — Pekerjaan Layak", en: "SDG 8 — Decent Work" } },
    { key: "10", label: { id: "SDG 10 — Berkurangnya Kesenjangan", en: "SDG 10 — Reduced Inequalities" } },
    { key: "12", label: { id: "SDG 12 — Produksi Bertanggung Jawab", en: "SDG 12 — Responsible Production" } },
    { key: "13", label: { id: "SDG 13 — Penanganan Iklim", en: "SDG 13 — Climate Action" } },
    { key: "14", label: { id: "SDG 14 — Ekosistem Lautan", en: "SDG 14 — Life Below Water" } },
    { key: "15", label: { id: "SDG 15 — Ekosistem Daratan", en: "SDG 15 — Life on Land" } },
    { key: "17", label: { id: "SDG 17 — Kemitraan untuk Tujuan", en: "SDG 17 — Partnerships for the Goals" } },
  ],

  locations: [
    { key: "all", label: { id: "Semua Lokasi Administratif", en: "All Administrative Locations" } },
    { key: "aceh-besar", label: { id: "Aceh Besar", en: "Aceh Besar" } },
    { key: "banda-aceh", label: { id: "Banda Aceh", en: "Banda Aceh" } },
    { key: "pesisir-timur-aceh", label: { id: "Pesisir Timur Aceh", en: "East Coast of Aceh" } },
    { key: "sabang", label: { id: "Sabang", en: "Sabang" } },
  ] as Array<{ key: "all" | ProgramLocationKey; label: LocalizedText }>,

  statuses: [
    { key: "all", label: { id: "Semua Status", en: "All Statuses" } },
    { key: "active", label: { id: "Aktif (Active)", en: "Active" } },
    { key: "completed", label: { id: "Selesai / Pilot (Completed)", en: "Completed" } },
    { key: "planned", label: { id: "Direncanakan (Planned)", en: "Planned" } },
  ] as Array<{ key: "all" | ProgramStatusKey; label: LocalizedText }>,
};

export const PROGRAMS_CATALOG_COPY = {
  breadcrumbCurrent: { id: "Program Kami", en: "Our Work" },
  eyebrow: { id: "PROGRAM KAMI • OUR WORK", en: "OUR WORK • PROGRAMS" },
  title: {
    id: "PORTOFOLIO PROGRAM KONSERVASI & PENGHIDUPAN ACEH.",
    en: "ACEH CONSERVATION & LIVELIHOODS PROGRAM PORTFOLIO.",
  },
  intro: {
    id: "Setiap inisiatif Natural Aceh dirancang bersama masyarakat pesisir untuk menjawab tantangan ekologis sekaligus memperkuat kesejahteraan lokal dan kontribusi terverifikasi terhadap SDGs.",
    en: "Every Natural Aceh initiative is co-designed with coastal communities to address ecological challenges while strengthening local livelihoods and verifiable SDGs contributions.",
  },
  candidateBanner: {
    id: "Catatan: Daftar program, lokasi, dan angka di bawah merupakan contoh kandidat data untuk validasi internal Natural Aceh.",
    en: "Note: The program list, locations, and figures below are sample candidate datasets prepared for internal validation by Natural Aceh.",
  },
  filterHeading: { id: "Saring Program", en: "Filter Programs" },
  labels: {
    theme: { id: "Tema", en: "Theme" },
    sdg: { id: "SDGs", en: "SDGs" },
    location: { id: "Lokasi", en: "Location" },
    status: { id: "Status", en: "Status" },
    reset: { id: "Reset Filter", en: "Reset Filters" },
    resetAll: { id: "Reset Semua Filter", en: "Reset All Filters" },
    viewDetail: { id: "Lihat Detail Program", en: "View Program Details" },
    periodPrefix: { id: "Periode", en: "Period" },
  },
  emptyState: {
    title: {
      id: "Tidak ada program yang sesuai dengan kombinasi filter ini",
      en: "No programs match the selected filter combination",
    },
    description: {
      id: "Coba ubah salah satu pilihan Tema, SDGs, Lokasi, atau Status, atau atur ulang seluruh filter untuk melihat semua kandidat program Natural Aceh.",
      en: "Try adjusting one of the Theme, SDGs, Location, or Status filters, or reset all filters to browse every Natural Aceh candidate program.",
    },
  },
};

export const PROGRAMS_DATA: ProgramDetail[] = [
  {
    id: "mangrove-restoration",
    slug: "mangrove-restoration",
    title: {
      id: "Mangrove Restoration",
      en: "Mangrove Restoration",
    },
    shortDescription: {
      id: "Rehabilitasi kawasan mangrove pesisir bersama kelompok pengelola gampong melalui pembibitan spesies lokal, penanaman berbasis hidrologi pasang surut, dan pemantauan kelangsungan hidup berkala.",
      en: "Community-led coastal mangrove rehabilitation combining native nurseries, tidal hydrology site design, and periodic post-planting survival monitoring.",
    },
    status: "active",
    statusLabel: { id: "Active", en: "Active" },
    draftBadge: { id: "Draft Contoh", en: "Sample Draft" },
    period: { id: "2022–2026 (Berkelanjutan)", en: "2022–2026 (Ongoing)" },
    regionLabel: {
      id: "Aceh Besar & Banda Aceh",
      en: "Aceh Besar & Banda Aceh",
    },
    locations: ["aceh-besar", "banda-aceh"],
    themes: ["coastal-ecosystem", "climate-action"],
    sdgs: [13, 14, 15],
    accentSdgColor: "#3F7E44",
    heroImage: "/images/program-mangrove.svg",
    heroImageAlt: {
      id: "Ilustrasi bibit mangrove muda yang ditanam rapi di hamparan pasang surut pesisir Aceh Besar dengan sabuk mangrove dewasa di latar belakang.",
      en: "Illustration of young mangrove seedlings planted along an Aceh Besar tidal flat backed by a mature coastal mangrove greenbelt.",
    },
    heroCaption: {
      id: "Visualisasi kawasan penanaman mangrove pesisir berbasis komunitas di koridor Aceh Besar–Banda Aceh.",
      en: "Visual illustration of community-managed coastal mangrove rehabilitation along the Aceh Besar–Banda Aceh corridor.",
    },
    photoCredit: {
      id: "Ilustrasi Editorial Natural Aceh",
      en: "Natural Aceh Editorial Visual",
    },
    contextParagraphs: [
      {
        id: "Kawasan pesisir Aceh Besar dan Banda Aceh menghadapi tekanan abrasi musiman, intrusi air laut, serta degradasi sabuk hijau muara yang sebelumnya menjadi pelindung alami pemukiman dan tambak warga. Upaya penanaman yang tidak mempertimbangkan kesesuaian hidrologi sering kali memiliki tingkat tumbuh rendah.",
        en: "Coastal zones in Aceh Besar and Banda Aceh face recurring shoreline erosion, saltwater intrusion, and degraded estuarine greenbelts that once buffered villages and ponds. Conventional planting without tidal hydrology assessment often yields low seedling survival.",
      },
      {
        id: "Program Mangrove Restoration hadir untuk menggeser pendekatan dari sekadar menanam menuju pemulihan ekosistem yang terukur—menggabungkan pengetahuan lokal nelayan, pemilihan spesies asli (seperti Rhizophora dan Avicennia), serta pemantauan tingkat tumbuh minimal 6 bulan pasca-tanam bersama kelompok gampong.",
        en: "The Mangrove Restoration program shifts focus from one-off planting to measurable ecosystem recovery—pairing fisherfolk knowledge, native species selection (including Rhizophora and Avicennia), and joint survival-rate monitoring at least 6 months post-planting.",
      },
    ],
    objectives: [
      {
        id: "Memulihkan fungsi ekologis sabuk hijau pesisir sebagai peredam gelombang dan habitat pemijahan biota muara.",
        en: "Restore coastal greenbelt ecological functions for wave attenuation and estuarine nursery habitats.",
      },
      {
        id: "Membangun kapasitas pembibitan mandiri dan protokol pemantauan tingkat tumbuh di tingkat kelompok masyarakat gampong.",
        en: "Build self-reliant village nursery capacity and standardized post-planting survival monitoring protocols.",
      },
      {
        id: "Menyediakan baseline pemulihan lahan basah pesisir yang dapat diverifikasi untuk pelaporan kontribusi SDGs iklim dan kelautan.",
        en: "Establish verifiable coastal restoration baselines for climate and marine SDGs contribution reporting.",
      },
    ],
    targetGroups: [
      {
        id: "Kelompok pengelola mangrove dan pemuda pesisir di gampong dampingan (Aceh Besar & Banda Aceh).",
        en: "Village mangrove stewardship groups and coastal youth in partner gampongs (Aceh Besar & Banda Aceh).",
      },
      {
        id: "Nelayan skala kecil dan petambak tradisional yang bergantung pada kualitas perairan muara.",
        en: "Small-scale fishers and traditional pond farmers dependent on estuarine water quality.",
      },
      {
        id: "Perangkat gampong yang menyusun rencana tata ruang dan perlindungan pesisir desa.",
        en: "Village governance leaders shaping local coastal protection plans.",
      },
    ],
    keyActivities: [
      {
        id: "Survei kesesuaian tapak hidrologi pasang surut dan pemetaan partisipatif zona tanam tingkat gampong.",
        en: "Tidal hydrology site suitability assessments and participatory village-level restoration zoning.",
      },
      {
        id: "Pengelolaan rumah bibit spesies lokal bersama kelompok warga serta penanaman berbasis jadwal pasang surut.",
        en: "Community-operated native mangrove nurseries and tide-aligned seasonal planting.",
      },
      {
        id: "Pemantauan survival rate berkala (bulan ke-3, ke-6, dan ke-12) serta penyulaman area terdampak.",
        en: "Periodic survival-rate monitoring (months 3, 6, and 12) with targeted gap-replanting.",
      },
    ],
    indicators: [
      {
        id: "mr-area",
        label: {
          id: "Luas Poligon Rehabilitasi Mangrove",
          en: "Mangrove Rehabilitation Polygon Area",
        },
        value: { id: "34,0", en: "34.0" },
        unit: { id: "Hektare", en: "Hectares" },
        period: { id: "2022–2026", en: "2022–2026" },
        source: {
          id: "Log Pemantauan Lapangan Natural Aceh",
          en: "Natural Aceh Field Monitoring Logs",
        },
        verificationStatus: "placeholder",
        verificationLabel: { id: "", en: "" },
        definition: {
          id: "Luas kumulatif plot rehabilitasi mangrove yang telah ditanam dan diverifikasi batas poligonnya bersama kelompok gampong.",
          en: "Cumulative area of planted mangrove rehabilitation plots with polygon boundaries verified alongside village stewardship groups.",
        },
        methodology: {
          id: "Pengukuran poligon lapangan dengan GPS handheld oleh tim program & perwakilan gampong; hanya ditampilkan pada agregat wilayah administratif.",
          en: "Field handheld GPS polygon mapping by program staff and village stewards; published only aggregated at administrative district level.",
        },
      },
      {
        id: "mr-groups",
        label: {
          id: "Kelompok Pengelola Gampong Aktif",
          en: "Active Village Stewardship Groups",
        },
        value: { id: "8", en: "8" },
        unit: { id: "Kelompok", en: "Groups" },
        period: { id: "2024–2026", en: "2024–2026" },
        source: {
          id: "Daftar Pendampingan Komunitas",
          en: "Community Facilitation Registry",
        },
        verificationStatus: "placeholder",
        verificationLabel: { id: "", en: "" },
        definition: {
          id: "Jumlah kelompok masyarakat pesisir yang aktif mengelola pembibitan, penanaman, dan pemantauan berkala.",
          en: "Number of coastal community groups actively managing nurseries, planting, and routine monitoring.",
        },
        methodology: {
          id: "Diverifikasi melalui berita acara kerja sama gampong dan catatan monitoring semesteran.",
          en: "Verified via village collaboration minutes and semester monitoring records.",
        },
      },
      {
        id: "mr-carbon",
        label: {
          id: "Estimasi Serapan Karbon Biomassa Mangrove",
          en: "Verified Mangrove Biomass Carbon Sequestration",
        },
        value: null,
        unit: null,
        period: { id: "Baseline 2026 (Proses)", en: "2026 Baseline (In Progress)" },
        source: {
          id: "Protokol Pengukuran Bersama Mitra Akademik",
          en: "Joint Academic Measurement Protocol",
        },
        verificationStatus: "collecting",
        verificationLabel: { id: "Sedang Dikumpulkan", en: "Data Collection Ongoing" },
        definition: {
          id: "Estimasi karbon tersimpan (tCO2e) berdasarkan pengukuran diameter batang dan kerapatan tegakan plot permanen.",
          en: "Estimated carbon stored (tCO2e) derived from permanent-plot stem diameter and stand density measurements.",
        },
        methodology: {
          id: "Tidak menampilkan angka sebelum sampel biomassa lapangan dan tinjauan sejawat akademik selesai sesuai prinsip Evidence Before Claims.",
          en: "No numeric estimate published prior to field biomass sampling and academic peer review under Evidence Before Claims.",
        },
      },
    ],
    sdgContributions: [
      {
        sdgNumber: 13,
        targetCode: "Target 13.1",
        targetTitle: {
          id: "Memperkuat ketahanan dan kapasitas adaptasi terhadap bahaya terkait iklim",
          en: "Strengthen resilience and adaptive capacity to climate-related hazards",
        },
        contributionType: "direct",
        rationale: {
          id: "Pemulihan sabuk mangrove secara langsung meningkatkan daya redam gelombang pasang serta ketangguhan garis pantai gampong terhadap abrasi dan dampak iklim.",
          en: "Rehabilitating coastal mangrove belts directly enhances tidal wave attenuation and village shoreline resilience against erosion and climate hazards.",
        },
        evidence: {
          id: "Laporan pemantauan survival rate semesteran & peta poligon rehabilitasi.",
          en: "Semester survival-rate monitoring reports & rehabilitation polygon maps.",
        },
        reviewer: {
          id: "Spesialis M&E Natural Aceh",
          en: "Natural Aceh M&E Specialist",
        },
      },
      {
        sdgNumber: 14,
        targetCode: "Target 14.2",
        targetTitle: {
          id: "Mengelola dan melindungi ekosistem laut dan pesisir secara berkelanjutan",
          en: "Sustainably manage and protect marine and coastal ecosystems",
        },
        contributionType: "direct",
        rationale: {
          id: "Restorasi mangrove muara memulihkan fungsi penyaringan sedimen dan daerah asuhan (nursery ground) ikan, kepiting, serta biota pesisir.",
          en: "Estuarine mangrove restoration rebuilds natural sediment filtration and nursery grounds for coastal fish, crabs, and nearshore fauna.",
        },
        evidence: {
          id: "Catatan observasi keanekaragaman biota muara bersama nelayan gampong.",
          en: "Participatory estuarine biodiversity observation logs with village fishers.",
        },
        reviewer: {
          id: "Manajer Program Ekosistem Pesisir",
          en: "Coastal Ecosystem Program Manager",
        },
      },
      {
        sdgNumber: 15,
        targetCode: "Target 15.1",
        targetTitle: {
          id: "Menjamin pelestarian, restorasi, dan pemanfaatan berkelanjutan ekosistem lahan basah",
          en: "Ensure conservation, restoration and sustainable use of wetland ecosystems",
        },
        contributionType: "strategic",
        rationale: {
          id: "Penyelarasan rencana rehabilitasi mangrove dengan tata ruang gampong mendukung konektivitas lanskap lahan basah daratan-pesisir secara berkelanjutan.",
          en: "Aligning mangrove rehabilitation with village spatial planning supports long-term inland-to-coastal wetland landscape connectivity.",
        },
        evidence: {
          id: "Risalah musyawarah perencanaan perlindungan pesisir tingkat gampong.",
          en: "Village coastal protection consultation minutes.",
        },
        reviewer: {
          id: "Tim Kebijakan & Tata Kelola",
          en: "Governance & Policy Team",
        },
      },
    ],
    partners: [
      {
        name: "Kelompok Pengelola Mangrove Gampong Dampingan",
        role: { id: "Mitra Pelaksana Lapangan", en: "Community Implementing Partner" },
        permissionNote: { id: "", en: "" },
      },
      {
        name: "Laboratorium Ekologi Pesisir Mitra Akademik",
        role: { id: "Mitra Riset & Validasi Metodologi", en: "Research & Methodology Validation Partner" },
        permissionNote: { id: "", en: "" },
      },
    ],
    relatedStories: [
      {
        title: {
          id: "Pemantauan Partisipatif Sabuk Mangrove Semester II Bersama Gampong Pesisir Aceh Besar",
          en: "Participatory Semester II Mangrove Belt Monitoring With Aceh Besar Coastal Villages",
        },
        category: { id: "News", en: "News" },
        date: { id: "14 Nov 2026", en: "14 Nov 2026" },
        href: "/news/mangrove-monitoring-aceh-besar",
      },
    ],
    relatedPublications: [
      {
        title: {
          id: "Panduan Ringkas Pemantauan Kelangsungan Hidup Mangrove Berbasis Komunitas",
          en: "Community-Based Mangrove Survival Monitoring Field Guide",
        },
        type: { id: "Toolkit", en: "Toolkit" },
        year: "2026",
        fileMeta: "PDF • 1.8 MB",
        href: "/knowledge",
      },
    ],
  },
  {
    id: "women-for-wetlands",
    slug: "women-for-wetlands",
    title: {
      id: "Women for Wetlands",
      en: "Women for Wetlands",
    },
    shortDescription: {
      id: "Pemberdayaan kelompok perempuan pesisir sebagai penggerak rumah pembibitan lahan basah, edukasi konservasi lintas generasi, dan pengelolaan usaha kolektif berkelanjutan.",
      en: "Empowering coastal women's groups as stewards of wetland nurseries, intergenerational conservation outreach, and sustainable collective enterprises.",
    },
    status: "active",
    statusLabel: { id: "Active", en: "Active" },
    draftBadge: { id: "Draft Contoh", en: "Sample Draft" },
    period: { id: "2023–2026 (Berkelanjutan)", en: "2023–2026 (Ongoing)" },
    regionLabel: {
      id: "Banda Aceh & Pesisir Timur Aceh",
      en: "Banda Aceh & East Coast of Aceh",
    },
    locations: ["banda-aceh", "pesisir-timur-aceh"],
    themes: ["gender-community", "climate-action", "blue-livelihoods"],
    sdgs: [5, 8, 13],
    accentSdgColor: "#FF3A21",
    heroImage: "/images/program-women-wetlands.svg",
    heroImageAlt: {
      id: "Ilustrasi kelompok perempuan pesisir Aceh merawat bibit mangrove di rumah pembibitan kayu tepi muara.",
      en: "Illustration of Acehnese coastal women stewards tending potted mangrove seedlings in a timber nursery beside an estuary.",
    },
    heroCaption: {
      id: "Ilustrasi kegiatan pendampingan pembibitan lahan basah yang dikelola oleh kelompok perempuan pesisir Aceh.",
      en: "Visual depicting women-led coastal wetland nurseries facilitated in Aceh.",
    },
    photoCredit: {
      id: "Ilustrasi Editorial Natural Aceh",
      en: "Natural Aceh Editorial Visual",
    },
    contextParagraphs: [
      {
        id: "Perempuan pesisir di Aceh memegang peran vital dalam ketahanan pangan keluarga dan pengelolaan sumber daya muara sehari-hari, namun keterwakilan mereka dalam perencanaan konservasi desa dan akses pelatihan teknis sering kali masih terbatas.",
        en: "Coastal women across Aceh play a vital role in household food security and daily estuarine resource stewardship, yet their representation in village conservation planning and technical training often remains limited.",
      },
      {
        id: "Women for Wetlands membuka ruang kepemimpinan nyata bagi perempuan gampong melalui pengelolaan rumah bibit mangrove mandiri, pencatatan keuangan kelompok yang transparan, serta pengembangan produk olahan lahan basah ramah ekosistem.",
        en: "Women for Wetlands creates tangible leadership pathways for village women through community-run mangrove nurseries, transparent group bookkeeping, and sustainable wetland-based micro-enterprises.",
      },
    ],
    objectives: [
      {
        id: "Meningkatkan partisipasi aktif dan peran kepemimpinan perempuan dalam tata kelola konservasi lahan basah tingkat gampong.",
        en: "Increase women's active participation and leadership in village-level wetland conservation governance.",
      },
      {
        id: "Mengembangkan rumah pembibitan mangrove yang dikelola perempuan sebagai sumber bibit berkualitas sekaligus tambahan pendapatan kolektif.",
        en: "Develop women-managed mangrove nurseries providing quality seedlings and shared household income.",
      },
      {
        id: "Memperkuat literasi adaptasi iklim dan jejaring antar-kelompok perempuan pesisir lintas kabupaten/kota.",
        en: "Strengthen climate adaptation literacy and peer networks among coastal women's collectives across districts.",
      },
    ],
    targetGroups: [
      {
        id: "Kelompok perempuan pesisir dan ibu rumah tangga pencari sumber daya muara di Banda Aceh dan Pesisir Timur Aceh.",
        en: "Coastal women's collectives and estuarine harvesters in Banda Aceh and East Coast of Aceh.",
      },
      {
        id: "Kader perempuan muda desa yang aktif dalam edukasi lingkungan sekolah dan gampong.",
        en: "Young village women leaders driving school and community environmental outreach.",
      },
    ],
    keyActivities: [
      {
        id: "Pelatihan teknis pembibitan mangrove, manajemen kas kelompok, dan kepemimpinan partisipatif.",
        en: "Technical mangrove nursery training, cooperative financial management, and participatory leadership workshops.",
      },
      {
        id: "Pengembangan fasilitas pembibitan berbasis gampong dan skema pembelian bibit transparan untuk program restorasi.",
        en: "Village nursery facility setup and transparent seedling-offtake arrangements for restoration programs.",
      },
      {
        id: "Forum belajar bersama lintas kelompok perempuan pesisir mengenai ketangguhan iklim dan perlindungan lahan basah.",
        en: "Cross-village coastal women's learning forums on climate resilience and wetland protection.",
      },
    ],
    indicators: [
      {
        id: "ww-groups",
        label: {
          id: "Kelompok Perempuan Lahan Basah Aktif",
          en: "Active Women for Wetlands Collectives",
        },
        value: { id: "6", en: "6" },
        unit: { id: "Kelompok", en: "Collectives" },
        period: { id: "2023–2026", en: "2023–2026" },
        source: {
          id: "Catatan Pendampingan Gender & Komunitas",
          en: "Gender & Community Facilitation Records",
        },
        verificationStatus: "placeholder",
        verificationLabel: { id: "", en: "" },
        definition: {
          id: "Jumlah kelompok perempuan pesisir yang menjalankan operasional pembibitan atau kegiatan edukasi lahan basah secara rutin.",
          en: "Number of coastal women's collectives routinely operating nurseries or wetland conservation initiatives.",
        },
        methodology: {
          id: "Dicatat berdasarkan daftar keanggotaan aktif, jadwal kegiatan bulanan, dan evaluasi pendampingan tahunan.",
          en: "Tracked from active membership rosters, monthly activity logs, and annual facilitation reviews.",
        },
      },
      {
        id: "ww-seedlings",
        label: {
          id: "Kapasitas Produksi Bibit Pembibitan Perempuan",
          en: "Women-Led Nursery Seedling Capacity",
        },
        value: { id: "28.500", en: "28,500" },
        unit: { id: "Bibit / Tahun", en: "Seedlings / Year" },
        period: { id: "2025–2026", en: "2025–2026" },
        source: {
          id: "Buku Catatan Rumah Bibit Kelompok",
          en: "Collective Nursery Production Logbooks",
        },
        verificationStatus: "placeholder",
        verificationLabel: { id: "", en: "" },
        definition: {
          id: "Jumlah bibit mangrove sehat siap tanam yang diproduksi oleh rumah pembibitan binaan kelompok perempuan dalam satu siklus tahunan.",
          en: "Number of healthy plant-ready mangrove seedlings produced annually by women-managed community nurseries.",
        },
        methodology: {
          id: "Verifikasi fisik jumlah polibag siap tanam oleh koordinator lapangan sebelum distribusi ke lokasi restorasi.",
          en: "Physical verification of plant-ready polybags by field coordinators prior to restoration dispatch.",
        },
      },
      {
        id: "ww-income",
        label: {
          id: "Rata-Rata Peningkatan Pendapatan Rumah Tangga Terverifikasi",
          en: "Verified Average Household Income Gain",
        },
        value: null,
        unit: null,
        period: { id: "Survei Longitudinal 2026", en: "2026 Longitudinal Survey" },
        source: {
          id: "Survei Sosial-Ekonomi Partisipatif",
          en: "Participatory Socio-Economic Survey",
        },
        verificationStatus: "collecting",
        verificationLabel: { id: "Sedang Dikumpulkan", en: "Data Collection Ongoing" },
        definition: {
          id: "Perubahan bersih pendapatan tambahan rumah tangga anggota kelompok dari usaha pembibitan dan produk ramah lahan basah.",
          en: "Net supplemental household income change among collective members from nursery and eco-wetland enterprises.",
        },
        methodology: {
          id: "Memerlukan dua gelombang pencatatan (baseline dan endline 12 bulan) sebelum angka resmi dapat dipublikasikan.",
          en: "Requires two measurement waves (baseline and 12-month endline) prior to publishing verified figures.",
        },
      },
    ],
    sdgContributions: [
      {
        sdgNumber: 5,
        targetCode: "Target 5.5",
        targetTitle: {
          id: "Menjamin partisipasi penuh dan efektif serta kesempatan yang sama bagi perempuan untuk memimpin",
          en: "Ensure women's full and effective participation and equal opportunities for leadership",
        },
        contributionType: "direct",
        rationale: {
          id: "Menempatkan kelompok perempuan pesisir sebagai pengelola utama rumah bibit dan wakil komunitas dalam forum perencanaan konservasi gampong.",
          en: "Positions coastal women's collectives as primary nursery operators and community representatives in village conservation planning.",
        },
        evidence: {
          id: "Dokumentasi struktur kepengurusan kelompok & daftar kehadiran musyawarah gampong.",
          en: "Group governance rosters & village consultation attendance documentation.",
        },
        reviewer: {
          id: "Koordinator Gender & Penghidupan",
          en: "Gender & Livelihoods Lead",
        },
      },
      {
        sdgNumber: 8,
        targetCode: "Target 8.3",
        targetTitle: {
          id: "Mendukung aktivitas produktif dan pertumbuhan usaha mikro serta kecil lokal",
          en: "Support productive activities and growth of local micro and small enterprises",
        },
        contributionType: "indirect",
        rationale: {
          id: "Skema penyediaan bibit mangrove dan produk turunan ramah lingkungan menciptakan peluang usaha mikro kolektif bagi keluarga pesisir.",
          en: "Mangrove seedling supply chains and eco-friendly wetland crafts foster collective micro-enterprise income for coastal families.",
        },
        evidence: {
          id: "Catatan transaksi kolektif pembibitan kelompok.",
          en: "Collective nursery transaction logs.",
        },
        reviewer: {
          id: "Spesialis M&E Natural Aceh",
          en: "Natural Aceh M&E Specialist",
        },
      },
      {
        sdgNumber: 13,
        targetCode: "Target 13.b",
        targetTitle: {
          id: "Meningkatkan kapasitas perencanaan adaptasi perubahan iklim yang inklusif gender",
          en: "Promote capacity for gender-inclusive climate change planning and management",
        },
        contributionType: "direct",
        rationale: {
          id: "Melibatkan perempuan pesisir secara langsung dalam penyediaan bibit karbon biru dan edukasi ketangguhan iklim tingkat rumah tangga.",
          en: "Directly engages coastal women in blue-carbon seedling supply and household-level climate resilience education.",
        },
        evidence: {
          id: "Modul pelatihan adaptasi iklim pesisir & laporan kegiatan forum perempuan.",
          en: "Coastal climate adaptation training modules & women's forum reports.",
        },
        reviewer: {
          id: "Tim Program Ekosistem & Iklim",
          en: "Ecosystem & Climate Program Team",
        },
      },
    ],
    partners: [
      {
        name: "Kelompok Perempuan Pembibit Lahan Basah Gampong",
        role: { id: "Mitra Utama Komunitas", en: "Core Community Partner" },
        permissionNote: { id: "", en: "" },
      },
      {
        name: "Forum Kader Lingkungan Perempuan Aceh",
        role: { id: "Mitra Jejaring & Edukasi", en: "Network & Outreach Partner" },
        permissionNote: { id: "", en: "" },
      },
    ],
    relatedStories: [
      {
        title: {
          id: "Dari Pembibitan ke Kemandirian: Peran Perempuan Pesisir Menjaga Lahan Basah Aceh",
          en: "From Nurseries to Stewardship: How Coastal Women Safeguard Aceh's Wetlands",
        },
        category: { id: "Story of Change", en: "Story of Change" },
        date: { id: "02 Nov 2026", en: "02 Nov 2026" },
        href: "/news/story-women-wetlands-nursery",
      },
    ],
    relatedPublications: [
      {
        title: {
          id: "Ringkasan Praktik Baik Kepemimpinan Perempuan dalam Restorasi Lahan Basah",
          en: "Good Practice Brief: Women's Leadership in Wetland Restoration",
        },
        type: { id: "Case Study", en: "Case Study" },
        year: "2026",
        fileMeta: "PDF • 2.1 MB",
        href: "/knowledge",
      },
    ],
  },
  {
    id: "eco-oyster",
    slug: "eco-oyster",
    title: {
      id: "Eco Oyster",
      en: "Eco Oyster",
    },
    shortDescription: {
      id: "Pengembangan budidaya tiram ramah ekosistem di perairan muara bermangrove untuk meningkatkan mutu dan nilai tambah ekonomi kelompok pencari tiram tanpa merusak akar mangrove.",
      en: "Developing mangrove-friendly eco-oyster aquaculture in estuarine waters to improve harvest hygiene and household income without damaging mangrove roots.",
    },
    status: "active",
    statusLabel: { id: "Active", en: "Active" },
    draftBadge: { id: "Draft Contoh", en: "Sample Draft" },
    period: { id: "2024–2026 (Berkelanjutan)", en: "2024–2026 (Ongoing)" },
    regionLabel: {
      id: "Banda Aceh & Aceh Besar",
      en: "Banda Aceh & Aceh Besar",
    },
    locations: ["banda-aceh", "aceh-besar"],
    themes: ["blue-livelihoods", "coastal-ecosystem"],
    sdgs: [8, 12, 14],
    accentSdgColor: "#A21942",
    heroImage: "/images/program-eco-oyster.svg",
    heroImageAlt: {
      id: "Ilustrasi rak bambu budidaya tiram ramah ekosistem yang tergantung di perairan muara jernih dekat sabuk mangrove.",
      en: "Illustration of sustainable bamboo eco-oyster racks suspended in clear estuarine water near a healthy mangrove fringe.",
    },
    heroCaption: {
      id: "Ilustrasi sistem rak gantung budidaya Eco Oyster yang menjaga integritas akar mangrove dan kualitas air muara.",
      en: "Visual showing suspended Eco Oyster racks designed to keep mangrove roots intact and maintain estuarine water quality.",
    },
    photoCredit: {
      id: "Ilustrasi Editorial Natural Aceh",
      en: "Natural Aceh Editorial Visual",
    },
    contextParagraphs: [
      {
        id: "Mencari tiram secara tradisional di muara Banda Aceh dan Aceh Besar merupakan sumber penghidupan penting, terutama bagi perempuan pesisir. Namun metode pengambilan langsung dari akar mangrove atau dasar berlumpur berisiko merusak akar muda, melelahkan secara fisik, serta rentan terhadap fluktuasi kualitas air.",
        en: "Traditional oyster harvesting across Banda Aceh and Aceh Besar estuaries is a vital livelihood, especially for coastal women. Yet scraping oysters directly off mangrove roots or muddy creek beds risks damaging young roots, demands strenuous labor, and exposes harvests to variable water hygiene.",
      },
      {
        id: "Program Eco Oyster memperkenalkan rak budidaya gantung berbasis bahan ramah lingkungan yang tidak merusak vegetasi mangrove, dipadukan dengan standar penanganan pasca-panen higienis agar tiram lokal memiliki daya saing lebih baik sekaligus memberi insentif langsung bagi warga menjaga kebersihan muara.",
        en: "Eco Oyster introduces suspended low-impact aquaculture racks that protect mangrove roots, paired with hygienic post-harvest handling so local oysters achieve higher market value while giving communities a direct incentive to keep estuarine waters clean.",
      },
    ],
    objectives: [
      {
        id: "Mengurangi tekanan fisik terhadap akar mangrove muda dengan beralih ke rak budidaya gantung ramah ekosistem.",
        en: "Reduce physical pressure on young mangrove roots by transitioning to low-impact suspended oyster racks.",
      },
      {
        id: "Meningkatkan keselamatan kerja, higienitas panen, dan konsistensi mutu tiram kelompok pencari tiram lokal.",
        en: "Improve harvester safety, post-harvest hygiene, and consistent oyster quality for local producer groups.",
      },
      {
        id: "Menghubungkan kualitas ekosistem mangrove yang sehat dengan nilai ekonomi produk perikanan lokal.",
        en: "Link healthy mangrove ecosystem stewardship directly with local seafood economic value.",
      },
    ],
    targetGroups: [
      {
        id: "Kelompok pencari dan pengolah tiram tradisional (mayoritas perempuan pesisir) di Banda Aceh dan Aceh Besar.",
        en: "Traditional oyster harvesters and processors (predominantly coastal women) in Banda Aceh and Aceh Besar.",
      },
      {
        id: "Pelaku kuliner lokal dan koperasi pesisir yang mengutamakan bahan pangan laut berkelanjutan.",
        en: "Local culinary buyers and coastal cooperatives prioritizing sustainable seafood sourcing.",
      },
    ],
    keyActivities: [
      {
        id: "Perakitan dan uji coba rak gantung Eco Oyster di zona muara dengan sirkulasi pasang surut optimal.",
        en: "Construction and field piloting of suspended Eco Oyster racks in well-flushed estuarine creeks.",
      },
      {
        id: "Pendampingan standar sanitasi pasca-panen, pencatatan produksi kolektif, dan pengemasan higienis.",
        en: "Coaching on post-harvest sanitation, collective production logs, and hygienic packaging.",
      },
      {
        id: "Pemantauan kualitas perairan muara dasar secara berkala bersama kelompok pembudidaya.",
        en: "Routine basic estuarine water-quality checks conducted jointly with oyster farmers.",
      },
    ],
    indicators: [
      {
        id: "eo-units",
        label: {
          id: "Unit Rak Budidaya Eco Oyster Percontohan",
          en: "Pilot Eco Oyster Aquaculture Rack Units",
        },
        value: { id: "12", en: "12" },
        unit: { id: "Unit Rak", en: "Rack Units" },
        period: { id: "2024–2026", en: "2024–2026" },
        source: {
          id: "Laporan Program Livelihood Natural Aceh",
          en: "Natural Aceh Livelihood Program Report",
        },
        verificationStatus: "placeholder",
        verificationLabel: { id: "", en: "" },
        definition: {
          id: "Jumlah unit rak budidaya tiram ramah lingkungan yang terpasang dan dikelola aktif oleh kelompok dampingan.",
          en: "Number of low-impact oyster aquaculture rack units installed and actively managed by supported community groups.",
        },
        methodology: {
          id: "Inventarisasi fisik berkala di lokasi muara dampingan disertai dokumentasi pemeliharaan kelompok.",
          en: "Periodic physical inventory at partner estuaries paired with group maintenance records.",
        },
      },
      {
        id: "eo-members",
        label: {
          id: "Anggota Kelompok Tiram Terlatih Standar Higienis",
          en: "Oyster Group Members Trained in Hygienic Standards",
        },
        value: { id: "45", en: "45" },
        unit: { id: "Peserta", en: "Participants" },
        period: { id: "2024–2026", en: "2024–2026" },
        source: {
          id: "Rekap Pelatihan Lapangan",
          en: "Field Training Attendance Logs",
        },
        verificationStatus: "placeholder",
        verificationLabel: { id: "", en: "" },
        definition: {
          id: "Jumlah anggota kelompok pencari tiram yang menyelesaikan pelatihan budidaya ramah mangrove dan penanganan higienis.",
          en: "Number of oyster harvesters completing mangrove-friendly cultivation and hygienic handling modules.",
        },
        methodology: {
          id: "Dihitung berdasarkan daftar hadir terverifikasi dan evaluasi praktik lapangan pasca-pelatihan.",
          en: "Counted from verified attendance records and post-training field practice checklists.",
        },
      },
      {
        id: "eo-water-lab",
        label: {
          id: "Hasil Uji Laboratorium Kualitas Air & Pangan Berkala",
          en: "Periodic Lab Water & Food-Safety Test Results",
        },
        value: null,
        unit: null,
        period: { id: "Siklus Uji 2026 (Dalam Proses)", en: "2026 Testing Cycle (In Progress)" },
        source: {
          id: "Kemitraan Laboratorium Kualitas Pangan",
          en: "Food-Safety Laboratory Partnership",
        },
        verificationStatus: "collecting",
        verificationLabel: { id: "Sedang Dikumpulkan", en: "Data Collection Ongoing" },
        definition: {
          id: "Persentase sampel panen dan perairan muara yang memenuhi ambang mutu keamanan pangan berdasarkan uji laboratorium terakreditasi.",
          en: "Percentage of harvest and estuary water samples meeting accredited food-safety laboratory thresholds.",
        },
        methodology: {
          id: "Data akan dipublikasikan setelah rangkaian uji laboratorium dua musim (hujan dan kemarau) selesai divalidasi.",
          en: "Published only after accredited laboratory testing across both wet and dry seasons is validated.",
        },
      },
    ],
    sdgContributions: [
      {
        sdgNumber: 8,
        targetCode: "Target 8.3",
        targetTitle: {
          id: "Mendorong kewirausahaan lokal, penciptaan nilai tambah, dan pekerjaan layak",
          en: "Promote local entrepreneurship, value addition, and decent livelihoods",
        },
        contributionType: "direct",
        rationale: {
          id: "Teknik budidaya gantung dan penanganan higienis meningkatkan keselamatan kerja serta potensi harga jual tiram bagi keluarga pesisir.",
          en: "Suspended racks and hygienic handling improve harvester safety and strengthen oyster market pricing for coastal households.",
        },
        evidence: {
          id: "Buku catatan produksi kelompok & evaluasi pelatihan sanitasi.",
          en: "Group harvest logbooks & sanitation coaching evaluations.",
        },
        reviewer: {
          id: "Koordinator Gender & Penghidupan",
          en: "Gender & Livelihoods Lead",
        },
      },
      {
        sdgNumber: 12,
        targetCode: "Target 12.2",
        targetTitle: {
          id: "Mencapai pengelolaan dan pemanfaatan sumber daya alam secara berkelanjutan",
          en: "Achieve sustainable management and efficient use of natural resources",
        },
        contributionType: "direct",
        rationale: {
          id: "Menggantikan pengambilan tiram yang merusak akar mangrove dengan metode budidaya berbasis bahan ramah lingkungan yang minim limbah.",
          en: "Replaces root-damaging wild scraping with low-waste, eco-material aquaculture methods.",
        },
        evidence: {
          id: "Panduan teknis konstruksi rak ramah lingkungan & catatan perawatan unit.",
          en: "Eco-rack technical construction notes & unit maintenance logs.",
        },
        reviewer: {
          id: "Spesialis M&E Natural Aceh",
          en: "Natural Aceh M&E Specialist",
        },
      },
      {
        sdgNumber: 14,
        targetCode: "Target 14.7",
        targetTitle: {
          id: "Meningkatkan manfaat ekonomi berkelanjutan dari pengelolaan sumber daya kelautan",
          en: "Increase sustainable economic benefits from responsible marine resource management",
        },
        contributionType: "indirect",
        rationale: {
          id: "Tiram sebagai penyaring alami (filter feeder) mendorong masyarakat menjaga kejernihan perairan muara serta keberlanjutan ekosistem mangrove di sekitarnya.",
          en: "Because oysters thrive in clean water as natural filter feeders, communities gain an economic stake in protecting surrounding estuaries.",
        },
        evidence: {
          id: "Catatan pemantauan kualitas air partisipatif tingkat muara.",
          en: "Participatory estuarine water-quality monitoring notes.",
        },
        reviewer: {
          id: "Manajer Program Ekosistem Pesisir",
          en: "Coastal Ecosystem Program Manager",
        },
      },
    ],
    partners: [
      {
        name: "Kelompok Pencari Tiram Pesisir Banda Aceh",
        role: { id: "Mitra Pelaksana Budidaya", en: "Aquaculture Implementing Group" },
        permissionNote: { id: "", en: "" },
      },
      {
        name: "Klinik Riset Perikanan & Kelautan Mitra",
        role: { id: "Pendamping Teknis Kualitas Air", en: "Water-Quality Technical Advisor" },
        permissionNote: { id: "", en: "" },
      },
    ],
    relatedStories: [
      {
        title: {
          id: "Forum Kolaborasi Pesisir Aceh: Menyelaraskan Indikator Konservasi Lokal dengan Target SDGs",
          en: "Aceh Coastal Collaboration Forum: Aligning Local Conservation Indicators With SDGs Targets",
        },
        category: { id: "Event", en: "Event" },
        date: { id: "21 Okt 2026", en: "21 Oct 2026" },
        href: "/news/aceh-sdgs-coastal-dialogue",
      },
    ],
    relatedPublications: [
      {
        title: {
          id: "Catatan Uji Coba Budidaya Eco Oyster Ramah Mangrove di Muara Aceh",
          en: "Pilot Notes: Mangrove-Friendly Eco Oyster Farming in Aceh Estuaries",
        },
        type: { id: "Case Study", en: "Case Study" },
        year: "2026",
        fileMeta: "PDF • 1.4 MB",
        href: "/knowledge",
      },
    ],
  },
  {
    id: "pasar-laut-aceh",
    slug: "pasar-laut-aceh",
    title: {
      id: "Pasar Laut Aceh",
      en: "Pasar Laut Aceh",
    },
    shortDescription: {
      id: "Inisiatif pengembangan rantai pasok dan pasar hasil laut lestari yang menghubungkan nelayan kecil serta unit usaha pesisir Aceh dengan konsumen yang menghargai ketertelusuran dan praktik ramah ekosistem.",
      en: "A planned sustainable seafood value-chain initiative connecting small-scale Acehnese fishers and coastal enterprises with buyers who value traceability and eco-responsible catch.",
    },
    status: "planned",
    statusLabel: { id: "Planned", en: "Planned" },
    draftBadge: { id: "Draft Contoh", en: "Sample Draft" },
    period: { id: "2026–2028 (Tahap Perencanaan)", en: "2026–2028 (Planned)" },
    regionLabel: {
      id: "Banda Aceh & Pesisir Timur Aceh",
      en: "Banda Aceh & East Coast of Aceh",
    },
    locations: ["banda-aceh", "pesisir-timur-aceh"],
    themes: ["blue-livelihoods", "gender-community"],
    sdgs: [8, 12, 14],
    accentSdgColor: "#BF8B2E",
    heroImage: "/images/program-pasar-laut.svg",
    heroImageAlt: {
      id: "Ilustrasi pasar hasil laut pesisir Aceh di dermaga kayu dengan keranjang hasil tangkap lestari berlabel ketertelusuran.",
      en: "Illustration of an Acehnese coastal seafood market pavilion with woven baskets carrying traceable sustainable catch tags.",
    },
    heroCaption: {
      id: "Ilustrasi konsep inisiatif Pasar Laut Aceh untuk rantai pasok hasil laut skala kecil yang adil dan bertanggung jawab.",
      en: "Conceptual visual of Pasar Laut Aceh fostering fair and responsible small-scale coastal seafood supply chains.",
    },
    photoCredit: {
      id: "Ilustrasi Editorial Natural Aceh",
      en: "Natural Aceh Editorial Visual",
    },
    contextParagraphs: [
      {
        id: "Nelayan skala kecil dan pengolah hasil laut di Banda Aceh serta Pesisir Timur Aceh kerap menghadapi rantai distribusi panjang, ketidakpastian harga, dan minimnya insentif pasar bagi praktik penangkapan maupun budidaya yang ramah lingkungan.",
        en: "Small-scale fishers and coastal processors in Banda Aceh and Aceh's East Coast frequently face long intermediary chains, volatile pricing, and few market incentives rewarding eco-friendly fishing or aquaculture.",
      },
      {
        id: "Pasar Laut Aceh dirancang sebagai platform kolaboratif luring dan informasi rantai pasok untuk mengapresiasi produk laut berkelanjutan—seperti Eco Oyster dan tangkapan alat ramah lingkungan—sekaligus mendorong transparansi asal-usul produk dan pengurangan susut pasca-panen.",
        en: "Pasar Laut Aceh is being designed as a collaborative coastal marketplace and traceability model that rewards sustainable seafood—including Eco Oyster and selective-gear catches—while improving origin transparency and cutting post-harvest loss.",
      },
    ],
    objectives: [
      {
        id: "Membangun standar ketertelusuran sederhana (traceability) bagi produk perikanan dan budidaya skala kecil binaan.",
        en: "Establish practical origin traceability standards for small-scale community fishery and aquaculture products.",
      },
      {
        id: "Memperpendek akses pasar antara kelompok produsen pesisir (termasuk kelompok perempuan pengolah) dan pembeli lokal/regional.",
        en: "Shorten market pathways between coastal producer groups (including women processors) and local/regional buyers.",
      },
      {
        id: "Mendorong praktik konsumsi pangan laut yang bertanggung jawab serta pengurangan kemasan plastik sekali pakai.",
        en: "Encourage responsible seafood consumption practices and reduced single-use plastic packaging.",
      },
    ],
    targetGroups: [
      {
        id: "Kelompok nelayan skala kecil, pembudidaya Eco Oyster, dan perempuan pengolah hasil laut di Banda Aceh serta Pesisir Timur Aceh.",
        en: "Small-scale fishers, Eco Oyster cultivators, and women seafood processors across Banda Aceh and East Coast of Aceh.",
      },
      {
        id: "Konsumen perkotaan, pelaku perhotelan, dan restoran lokal yang mencari pasokan hasil laut bertanggung jawab.",
        en: "Urban consumers, hospitality operators, and local restaurants seeking responsibly sourced seafood.",
      },
    ],
    keyActivities: [
      {
        id: "Kajian pemetaan rantai nilai hasil laut skala kecil dan standar mutu pasca-panen bersama kelompok warga.",
        en: "Small-scale seafood value-chain mapping and co-designed post-harvest quality guidelines.",
      },
      {
        id: "Perancangan identitas produk ramah ekosistem dan uji coba temu pasar komunitas berkala.",
        en: "Eco-responsible product labeling design and periodic community coastal market pilots.",
      },
      {
        id: "Pelatihan pencatatan asal tangkapan, rantai dingin dasar, dan manajemen usaha kolektif.",
        en: "Training in catch-origin logging, basic cold-chain handling, and collective enterprise management.",
      },
    ],
    indicators: [
      {
        id: "pl-assessment",
        label: {
          id: "Kelompok Produsen Pesisir dalam Pemetaan Awal",
          en: "Coastal Producer Groups in Initial Value-Chain Mapping",
        },
        value: { id: "5", en: "5" },
        unit: { id: "Kelompok (Target Awal)", en: "Groups (Initial Scope)" },
        period: { id: "Rencana 2026", en: "2026 Plan" },
        source: {
          id: "Dokumen Desain Program Pasar Laut Aceh",
          en: "Pasar Laut Aceh Design Document",
        },
        verificationStatus: "placeholder",
        verificationLabel: { id: "", en: "" },
        definition: {
          id: "Jumlah kelompok produsen dan pengolah hasil laut skala kecil yang masuk cakupan kajian kesiapan rantai pasok.",
          en: "Number of small-scale producer and processor groups included in the supply-chain readiness assessment.",
        },
        methodology: {
          id: "Ditetapkan melalui asesmen partisipatif dan kesediaan kelompok menerapkan standar ramah ekosistem.",
          en: "Selected via participatory readiness screening and group commitment to eco-responsible practices.",
        },
      },
      {
        id: "pl-volume",
        label: {
          id: "Volume Transaksi Produk Laut Terlacak",
          en: "Verified Traceable Seafood Volume",
        },
        value: null,
        unit: null,
        period: { id: "Belum Dimulai (Target 2027)", en: "Not Yet Started (2027 Target)" },
        source: {
          id: "Sistem Pencatatan Pasar Laut Aceh (Direncanakan)",
          en: "Pasar Laut Aceh Tracking Ledger (Planned)",
        },
        verificationStatus: "collecting",
        verificationLabel: { id: "Sedang Dikumpulkan", en: "Data Collection Ongoing" },
        definition: {
          id: "Total volume produk laut (kg) yang diperdagangkan melalui skema ketertelusuran Pasar Laut Aceh dalam satu tahun.",
          en: "Total volume (kg) of seafood traded under Pasar Laut Aceh origin-traceability protocols per year.",
        },
        methodology: {
          id: "Karena program masih pada tahap perencanaan, angka tidak ditampilkan hingga uji coba pasar berjalan dan diaudit.",
          en: "Because the initiative is in planning stage, figures remain unpublished until pilot transactions are audited.",
        },
      },
    ],
    sdgContributions: [
      {
        sdgNumber: 12,
        targetCode: "Target 12.2",
        targetTitle: {
          id: "Pengelolaan sumber daya alam berkelanjutan dan pengurangan susut rantai pasok",
          en: "Sustainable natural resource management and reduced supply-chain losses",
        },
        contributionType: "direct",
        rationale: {
          id: "Standar ketertelusuran dan penanganan rantai dingin dasar mengurangi susut pasca-panen sekaligus mempromosikan hasil laut yang dipanen secara bertanggung jawab.",
          en: "Origin traceability and improved cold-chain handling cut post-harvest spoilage while promoting responsibly harvested seafood.",
        },
        evidence: {
          id: "Kerangka desain program & rancangan standar ketertelusuran.",
          en: "Program design framework & draft traceability guidelines.",
        },
        reviewer: {
          id: "Tim Penghidupan & Ekonomi Biru",
          en: "Blue Economy & Livelihoods Team",
        },
      },
      {
        sdgNumber: 8,
        targetCode: "Target 8.3",
        targetTitle: {
          id: "Memperluas akses pasar dan ketangguhan usaha mikro pesisir",
          en: "Expand market access and resilience for coastal micro-enterprises",
        },
        contributionType: "indirect",
        rationale: {
          id: "Mempertemukan kelompok nelayan dan pengolah langsung dengan pembeli berkesadaran lingkungan membantu menstabilkan margin usaha mikro desa.",
          en: "Linking fishers and processors directly with sustainability-minded buyers helps stabilize village micro-enterprise margins.",
        },
        evidence: {
          id: "Ringkasan diskusi penjajakan bersama kelompok pengolah & pembeli lokal.",
          en: "Scoping consultation notes with local processors & buyers.",
        },
        reviewer: {
          id: "Spesialis M&E Natural Aceh",
          en: "Natural Aceh M&E Specialist",
        },
      },
      {
        sdgNumber: 14,
        targetCode: "Target 14.b",
        targetTitle: {
          id: "Menyediakan akses bagi nelayan skala kecil terhadap sumber daya laut dan pasar",
          en: "Provide access for small-scale artisanal fishers to marine resources and markets",
        },
        contributionType: "direct",
        rationale: {
          id: "Membuka kanal pemasaran yang adil bagi nelayan skala kecil Aceh yang mematuhi alat tangkap dan budidaya ramah ekosistem.",
          en: "Opens fair market channels specifically for Acehnese small-scale artisanal fishers using selective, eco-friendly practices.",
        },
        evidence: {
          id: "Dokumen konsep Pasar Laut Aceh & kriteria mitra produsen skala kecil.",
          en: "Pasar Laut Aceh concept brief & artisanal producer criteria.",
        },
        reviewer: {
          id: "Manajer Program Ekosistem Pesisir",
          en: "Coastal Ecosystem Program Manager",
        },
      },
    ],
    partners: [
      {
        name: "Koperasi Nelayan & Pengolah Pesisir (Penjajakan)",
        role: { id: "Calon Mitra Produsen", en: "Prospective Producer Partner" },
        permissionNote: { id: "", en: "" },
      },
    ],
    relatedStories: [
      {
        title: {
          id: "Forum Kolaborasi Pesisir Aceh: Menyelaraskan Indikator Konservasi Lokal dengan Target SDGs",
          en: "Aceh Coastal Collaboration Forum: Aligning Local Conservation Indicators With SDGs Targets",
        },
        category: { id: "Event", en: "Event" },
        date: { id: "21 Okt 2026", en: "21 Oct 2026" },
        href: "/news/aceh-sdgs-coastal-dialogue",
      },
    ],
    relatedPublications: [
      {
        title: {
          id: "Policy Brief: Peluang Pasar Hasil Laut Berkelanjutan untuk Nelayan Skala Kecil Aceh",
          en: "Policy Brief: Sustainable Seafood Market Pathways for Aceh's Small-Scale Fishers",
        },
        type: { id: "Policy Brief", en: "Policy Brief" },
        year: "2026",
        fileMeta: "PDF • 1.2 MB",
        href: "/knowledge",
      },
    ],
  },
  {
    id: "seagrass-restoration",
    slug: "seagrass-restoration",
    title: {
      id: "Seagrass Restoration",
      en: "Seagrass Restoration",
    },
    shortDescription: {
      id: "Pemetaan partisipatif, edukasi perlindungan, dan uji pemulihan ekosistem padang lamun sebagai habitat penting biota pesisir serta penyerap karbon biru bersama nelayan lokal.",
      en: "Participatory mapping, community protection outreach, and restoration piloting of coastal seagrass meadows as vital marine nurseries and blue-carbon sinks.",
    },
    status: "completed",
    statusLabel: { id: "Completed", en: "Completed" },
    draftBadge: { id: "Draft Contoh", en: "Sample Draft" },
    period: { id: "2024–2025 (Fase Pilot)", en: "2024–2025 (Pilot Phase)" },
    regionLabel: {
      id: "Sabang & Aceh Besar",
      en: "Sabang & Aceh Besar",
    },
    locations: ["sabang", "aceh-besar"],
    themes: ["coastal-ecosystem", "climate-action"],
    sdgs: [13, 14, 12],
    accentSdgColor: "#0A97D9",
    heroImage: "/images/program-seagrass.svg",
    heroImageAlt: {
      id: "Ilustrasi padang lamun hijau di perairan dangkal jernih pesisir Aceh dan Sabang dengan sinar matahari dan ikan kecil.",
      en: "Illustration of lush green seagrass blades swaying in clear shallow coastal waters off Aceh and Sabang with sunlight rays and small fish.",
    },
    heroCaption: {
      id: "Ilustrasi ekosistem padang lamun dangkal pada fase pilot pemetaan dan edukasi di Sabang serta Aceh Besar.",
      en: "Visual of shallow coastal seagrass meadows explored during the Sabang & Aceh Besar pilot phase.",
    },
    photoCredit: {
      id: "Ilustrasi Editorial Natural Aceh",
      en: "Natural Aceh Editorial Visual",
    },
    contextParagraphs: [
      {
        id: "Padang lamun (seagrass) merupakan ekosistem karbon biru yang sering luput dari perhatian dibandingkan mangrove atau terumbu karang, padahal berfungsi vital menjaga kejernihan air, menstabilkan sedimen dasar laut, dan melindungi ikan muda.",
        en: "Seagrass meadows are an often-overlooked blue-carbon ecosystem compared to mangroves or coral reefs, yet they play a vital role in water clarity, seabed stabilization, and juvenile fish shelter.",
      },
      {
        id: "Fase pilot Seagrass Restoration (2024–2025) di perairan dangkal Sabang dan Aceh Besar memfokuskan pada pemetaan kondisi tutupan lamun bersama nelayan lokal, sosialisasi penambatan perahu ramah lamun, serta pembelajaran teknis sebelum fase perluasan berikutnya.",
        en: "The Seagrass Restoration pilot phase (2024–2025) in Sabang and Aceh Besar focused on participatory seagrass cover mapping with local fishers, seagrass-friendly boat anchoring outreach, and technical lessons to inform future scaling.",
      },
    ],
    objectives: [
      {
        id: "Menghasilkan peta indikatif sebaran dan tekanan lokal terhadap padang lamun di perairan pilot Sabang dan Aceh Besar.",
        en: "Produce indicative maps of seagrass distribution and local pressures in Sabang and Aceh Besar pilot waters.",
      },
      {
        id: "Meningkatkan kesadaran nelayan, pelaku wisata bahari, dan pemuda mengenai fungsi ekologis padang lamun.",
        en: "Raise awareness among fishers, marine tourism operators, and youth on the ecological value of seagrass beds.",
      },
      {
        id: "Merumuskan rekomendasi metodologi pemulihan dan perlindungan pasif padang lamun untuk fase program selanjutnya.",
        en: "Formulate technical recommendations for passive protection and restoration methods for next-phase work.",
      },
    ],
    targetGroups: [
      {
        id: "Nelayan pesisir dan pengelola perahu wisata skala kecil di Sabang dan Aceh Besar.",
        en: "Coastal fishers and small-scale marine boat operators in Sabang and Aceh Besar.",
      },
      {
        id: "Mahasiswa kelautan dan kelompok pemuda lokal yang terlibat dalam pemantauan pesisir.",
        en: "Marine science students and local youth volunteers supporting coastal surveys.",
      },
    ],
    keyActivities: [
      {
        id: "Survei transek dasar padang lamun bersama mitra akademik dan relawan lokal terlatih.",
        en: "Baseline seagrass transect surveys conducted with academic collaborators and trained local volunteers.",
      },
      {
        id: "Diskusi kampung nelayan mengenai penandaan zona tambat perahu untuk mencegah gesekan jangkar.",
        en: "Fishing-village dialogues on anchoring zones to prevent propeller and anchor scarring.",
      },
      {
        id: "Penyusunan catatan pembelajaran fase pilot sebagai dasar desain kolaborasi konservasi lamun 2027.",
        en: "Synthesis of pilot-phase lessons learned to shape 2027 seagrass conservation partnerships.",
      },
    ],
    indicators: [
      {
        id: "sg-area",
        label: {
          id: "Luas Zona Pemetaan Indikatif Padang Lamun",
          en: "Indicative Mapped Seagrass Assessment Area",
        },
        value: { id: "8,5", en: "8.5" },
        unit: { id: "Hektare", en: "Hectares" },
        period: { id: "2024–2025 (Fase Pilot)", en: "2024–2025 (Pilot Phase)" },
        source: {
          id: "Laporan Survei Pilot Lamun",
          en: "Seagrass Pilot Survey Report",
        },
        verificationStatus: "placeholder",
        verificationLabel: { id: "", en: "" },
        definition: {
          id: "Total luas perairan dangkal yang telah disurvei menggunakan metode transek kuadrat untuk mencatat kerapatan tutupan lamun.",
          en: "Total shallow coastal area surveyed via quadrat-transect protocols to document seagrass canopy cover.",
        },
        methodology: {
          id: "Survei transek garis oleh tim teknis & mitra akademik; titik koordinat rinci tidak dipublikasikan demi perlindungan habitat.",
          en: "Line-transect visual surveys by technical staff & university partners; exact coordinates withheld for habitat protection.",
        },
      },
      {
        id: "sg-participants",
        label: {
          id: "Peserta Sosialisasi Perlindungan Lamun",
          en: "Seagrass Protection Outreach Participants",
        },
        value: { id: "110", en: "110" },
        unit: { id: "Orang", en: "People" },
        period: { id: "2024–2025", en: "2024–2025" },
        source: {
          id: "Rekap Kegiatan Edukasi Pesisir",
          en: "Coastal Outreach Attendance Summary",
        },
        verificationStatus: "placeholder",
        verificationLabel: { id: "", en: "" },
        definition: {
          id: "Jumlah nelayan, operator perahu, dan pemuda lokal yang mengikuti lokakarya perlindungan padang lamun.",
          en: "Number of fishers, boat operators, and local youth participating in seagrass protection workshops.",
        },
        methodology: {
          id: "Dihitung berdasarkan daftar hadir kegiatan sosialisasi tingkat gampong dan pelabuhan rakyat.",
          en: "Compiled from workshop sign-in logs across participating villages and landing sites.",
        },
      },
      {
        id: "sg-sediment-carbon",
        label: {
          id: "Stok Karbon Sedimen Padang Lamun Terverifikasi",
          en: "Verified Seagrass Sediment Carbon Stock",
        },
        value: null,
        unit: null,
        period: { id: "Direncanakan Fase II", en: "Planned for Phase II" },
        source: {
          id: "Rencana Riset Karbon Biru Bersama Universitas",
          en: "Joint University Blue-Carbon Research Plan",
        },
        verificationStatus: "collecting",
        verificationLabel: { id: "Sedang Dikumpulkan", en: "Data Collection Ongoing" },
        definition: {
          id: "Kandungan karbon organik sedimen bawah permukaan (tCO2e/ha) pada zona padang lamun yang dianalisis di laboratorium.",
          en: "Subsurface sediment organic carbon density (tCO2e/ha) across seagrass meadows analyzed in accredited laboratories.",
        },
        methodology: {
          id: "Belum tersedia pada fase pilot; pengambilan inti sedimen (core sampling) memerlukan perizinan dan pendanaan riset fase lanjutan.",
          en: "Not measured in the pilot phase; sediment core sampling requires dedicated Phase II research permits and lab funding.",
        },
      },
    ],
    sdgContributions: [
      {
        sdgNumber: 14,
        targetCode: "Target 14.2",
        targetTitle: {
          id: "Melindungi dan memulihkan ekosistem laut dan pesisir untuk menjaga kesehatan lautan",
          en: "Protect and restore marine and coastal ecosystems to achieve healthy oceans",
        },
        contributionType: "direct",
        rationale: {
          id: "Pemetaan partisipatif dan pencegahan kerusakan jangkar secara langsung membantu menjaga integritas habitat padang lamun sebagai daerah asuhan ikan.",
          en: "Participatory mapping and anchor-damage prevention directly protect seagrass meadow integrity as nearshore fish nurseries.",
        },
        evidence: {
          id: "Laporan pembelajaran fase pilot & dokumentasi transek lamun.",
          en: "Pilot lessons-learned report & seagrass transect logs.",
        },
        reviewer: {
          id: "Manajer Program Ekosistem Pesisir",
          en: "Coastal Ecosystem Program Manager",
        },
      },
      {
        sdgNumber: 13,
        targetCode: "Target 13.3",
        targetTitle: {
          id: "Meningkatkan edukasi, kesadaran, dan kapasitas kelembagaan terkait mitigasi perubahan iklim",
          en: "Improve education, awareness-raising and institutional capacity on climate mitigation",
        },
        contributionType: "indirect",
        rationale: {
          id: "Memperkenalkan peran padang lamun sebagai ekosistem karbon biru kepada nelayan dan pemuda lokal memperkuat kesadaran mitigasi iklim pesisir.",
          en: "Introducing seagrass blue-carbon functions to fishers and youth strengthens local coastal climate-mitigation awareness.",
        },
        evidence: {
          id: "Materi edukasi komunitas & catatan lokakarya pesisir Sabang–Aceh Besar.",
          en: "Community outreach materials & Sabang–Aceh Besar workshop notes.",
        },
        reviewer: {
          id: "Spesialis M&E Natural Aceh",
          en: "Natural Aceh M&E Specialist",
        },
      },
      {
        sdgNumber: 12,
        targetCode: "Target 12.8",
        targetTitle: {
          id: "Memastikan masyarakat memiliki informasi relevan untuk gaya hidup selaras dengan alam",
          en: "Ensure people have relevant information for lifestyles in harmony with nature",
        },
        contributionType: "strategic",
        rationale: {
          id: "Kampanye perilaku tambat perahu ramah lamun mendorong praktik wisata bahari dan perikanan pesisir yang lebih bertanggung jawab.",
          en: "Seagrass-friendly anchoring outreach encourages responsible marine tourism and coastal fishing norms.",
        },
        evidence: {
          id: "Panduan singkat tambat perahu ramah lamun untuk operator lokal.",
          en: "Brief seagrass-friendly anchoring leaflet for local boat operators.",
        },
        reviewer: {
          id: "Tim Edukasi & Komunikasi",
          en: "Outreach & Communications Team",
        },
      },
    ],
    partners: [
      {
        name: "Kelompok Pemuda Bahari Sabang",
        role: { id: "Mitra Relawan & Edukasi", en: "Volunteer & Outreach Partner" },
        permissionNote: { id: "", en: "" },
      },
      {
        name: "Jaringan Peneliti Ilmu Kelautan Aceh",
        role: { id: "Mitra Survei Transek", en: "Transect Survey Partner" },
        permissionNote: { id: "", en: "" },
      },
    ],
    relatedStories: [
      {
        title: {
          id: "Pemantauan Partisipatif Sabuk Mangrove Semester II Bersama Gampong Pesisir Aceh Besar",
          en: "Participatory Semester II Mangrove Belt Monitoring With Aceh Besar Coastal Villages",
        },
        category: { id: "News", en: "News" },
        date: { id: "14 Nov 2026", en: "14 Nov 2026" },
        href: "/news/mangrove-monitoring-aceh-besar",
      },
    ],
    relatedPublications: [
      {
        title: {
          id: "Laporan Pembelajaran Fase Pilot Pemetaan Padang Lamun Sabang & Aceh Besar",
          en: "Pilot Lessons Report: Seagrass Meadow Mapping in Sabang & Aceh Besar",
        },
        type: { id: "Annual Report", en: "Annual Report" },
        year: "2025",
        fileMeta: "PDF • 2.4 MB",
        href: "/knowledge",
      },
    ],
  },
  {
    id: "solar-panel",
    slug: "solar-panel",
    title: {
      id: "Solar Panel",
      en: "Solar Panel",
    },
    shortDescription: {
      id: "Pemanfaatan energi surya untuk mendukung komunitas lokal, fasilitas publik atau usaha pesisir, dan transisi energi bersih berbasis masyarakat di Aceh.",
      en: "Harnessing solar energy to power local communities, public facilities or coastal micro-enterprises, and community-led clean energy transitions in Aceh.",
    },
    status: "planned",
    statusLabel: { id: "Planned", en: "Planned" },
    draftBadge: {
      id: "",
      en: "",
    },
    period: { id: "2026–2028", en: "2026–2028" },
    regionLabel: {
      id: "Aceh Besar, Sabang & Pesisir Timur Aceh",
      en: "Aceh Besar, Sabang & East Coast of Aceh",
    },
    locations: ["aceh-besar", "sabang", "pesisir-timur-aceh"],
    themes: ["renewable-energy-climate", "climate-action"],
    sdgs: [7, 13],
    accentSdgColor: "#FCC30B",
    heroImage: "/images/program-solar-panel.svg",
    heroImageAlt: {
      id: "Ilustrasi panel surya di balai komunitas dan unit usaha pesisir Aceh di bawah cahaya matahari tropis.",
      en: "Illustration of community solar panels mounted on an Acehnese coastal facility and ground array under bright tropical sunlight.",
    },
    heroCaption: {
      id: "Ilustrasi konsep pemanfaatan energi surya bersih untuk fasilitas gampong dan rantai dingin usaha pesisir Aceh.",
      en: "Conceptual visual of clean solar power supporting village facilities and coastal livelihood operations in Aceh.",
    },
    photoCredit: {
      id: "Ilustrasi Editorial Natural Aceh",
      en: "Natural Aceh Editorial Visual",
    },
    contextParagraphs: [
      {
        id: "Sejumlah komunitas pesisir, rumah pembibitan, dan unit usaha perikanan skala kecil di Aceh masih menghadapi keterbatasan pasokan listrik yang andal serta ketergantungan pada generator berbahan bakar fosil yang mahal dan menghasilkan emisi. Ketidakstabilan daya turut menghambat pengoperasian fasilitas penyimpanan dingin hasil laut dan aktivitas balai belajar gampong.",
        en: "Many coastal communities, mangrove nurseries, and small-scale fisheries in Aceh face unreliable grid power and high reliance on costly, emission-intensive diesel generators. Power instability also limits cold-storage reliability for coastal livelihoods and evening learning activities in village halls.",
      },
      {
        id: "Program Solar Panel dirancang untuk memfasilitasi adopsi sistem energi surya skala komunitas pada fasilitas publik gampong, pos pemantauan konservasi, serta usaha pesisir ramah ekosistem—lengkap dengan pelatihan perawatan teknis lokal agar infrastruktur energi bersih berkelanjutan dalam jangka panjang.",
        en: "The Solar Panel program is designed to deploy community-scale solar photovoltaic systems for village public facilities, conservation field posts, and eco-friendly coastal enterprises—paired with local technician maintenance training to ensure long-term operational sustainability.",
      },
    ],
    objectives: [
      {
        id: "Menyediakan akses energi surya yang bersih, terjangkau, dan andal bagi fasilitas publik komunitas serta unit usaha pesisir binaan.",
        en: "Provide clean, affordable, and reliable solar energy access for community public facilities and partner coastal enterprises.",
      },
      {
        id: "Mengurangi ketergantungan pada bahan bakar fosil dan menurunkan biaya operasional energi kelompok masyarakat lokal.",
        en: "Reduce fossil-fuel reliance and lower ongoing energy operating costs for local community collectives.",
      },
      {
        id: "Membangun kapasitas teknisi muda gampong dalam pemeliharaan dasar sistem panel surya komunitas.",
        en: "Build local youth technician capacity for routine community solar system operation and maintenance.",
      },
    ],
    targetGroups: [
      {
        id: "Pengurus balai gampong, pos pemantauan pesisir, dan kelompok pengelola rumah bibit di wilayah pesisir Aceh.",
        en: "Village facility managers, coastal monitoring posts, and community nursery groups across coastal Aceh.",
      },
      {
        id: "Kelompok nelayan dan pengolah hasil laut skala kecil yang membutuhkan pasokan listrik bersih untuk rantai dingin dasar.",
        en: "Small-scale fishers and seafood processors requiring clean electricity for basic cold-chain handling.",
      },
      {
        id: "Pemuda desa peserta pelatihan perawatan teknis sistem energi surya terbarukan.",
        en: "Village youth participating in hands-on renewable solar maintenance training.",
      },
    ],
    keyActivities: [
      {
        id: "Asesmen kebutuhan beban daya dan kelayakan tapak pemasangan panel surya di fasilitas publik dan sentra usaha pesisir.",
        en: "Energy load assessments and site feasibility surveys for solar installations at village halls and coastal enterprise hubs.",
      },
      {
        id: "Instalasi percontohan sistem panel surya terdesentralisasi beserta perangkat pengaman kelistrikan standar.",
        en: "Pilot installation of decentralized solar photovoltaic units equipped with standardized electrical safety systems.",
      },
      {
        id: "Pembentukan kelompok pengelola energi bersih tingkat gampong serta pelatihan perawatan rutin berkala.",
        en: "Establishment of village clean-energy stewardship teams with routine preventative maintenance training.",
      },
    ],
    indicators: [
      {
        id: "sp-capacity",
        label: {
          id: "Kapasitas Pembangkit Surya Komunitas Terpasang (kWp)",
          en: "Installed Community Solar Capacity (kWp)",
        },
        value: null,
        unit: null,
        period: { id: "Menunggu Validasi Baseline", en: "Pending Baseline Validation" },
        source: {
          id: "Log Teknis Energi Bersih Natural Aceh",
          en: "Natural Aceh Clean Energy Technical Log",
        },
        verificationStatus: "collecting",
        verificationLabel: {
          id: "",
          en: "",
        },
        definition: {
          id: "Total kapasitas puncak terpasang (kWp) sistem panel surya yang beroperasi di fasilitas komunitas dan usaha pesisir mitra.",
          en: "Total peak capacity (kWp) of operational solar photovoltaic systems installed across partner community facilities and coastal enterprises.",
        },
        methodology: {
          id: "Sesuai prinsip Evidence Before Claims, angka hanya dipublikasikan setelah instalasi uji coba, serah terima teknis, dan verifikasi daya terpasang selesai dilakukan.",
          en: "Under Evidence Before Claims, figures are published only after pilot commissioning, technical handover, and verified capacity metering.",
        },
      },
      {
        id: "sp-facilities",
        label: {
          id: "Fasilitas Publik & Usaha Pesisir Terlayani Energi Surya",
          en: "Public Facilities & Coastal Enterprises Powered by Solar",
        },
        value: null,
        unit: null,
        period: { id: "Tahap Desain 2026", en: "2026 Design Stage" },
        source: {
          id: "Inventaris Aset Komunitas",
          en: "Community Asset Registry",
        },
        verificationStatus: "collecting",
        verificationLabel: {
          id: "",
          en: "",
        },
        definition: {
          id: "Jumlah fasilitas publik gampong, pos konservasi, atau unit usaha lokal yang memanfaatkan sistem panel surya secara aktif.",
          en: "Number of village public facilities, conservation posts, or local enterprise units actively powered by solar systems.",
        },
        methodology: {
          id: "Dicatat berdasarkan berita acara pemasangan, log jam operasional bulanan, dan evaluasi manfaat komunitas.",
          en: "Verified via installation handover records, monthly uptime logs, and community utility assessments.",
        },
      },
      {
        id: "sp-emissions",
        label: {
          id: "Estimasi Pengurangan Emisi dari Penggantian Generator Fosil",
          en: "Estimated Emissions Avoided From Diesel Displacement",
        },
        value: null,
        unit: null,
        period: { id: "Baseline Belum Tersedia", en: "Baseline Not Yet Available" },
        source: {
          id: "Protokol Audit Energi Bersih (Direncanakan)",
          en: "Clean Energy Audit Protocol (Planned)",
        },
        verificationStatus: "collecting",
        verificationLabel: { id: "Sedang Dikumpulkan", en: "Data Collection Ongoing" },
        definition: {
          id: "Estimasi emisi CO2e yang berhasil dihindari melalui pengurangan pemakaian generator diesel oleh fasilitas binaan.",
          en: "Estimated CO2e emissions avoided by displacing diesel generator fuel consumption across partner facilities.",
        },
        methodology: {
          id: "Memerlukan pencatatan konsumsi BBM baseline dan meteran produksi kWh surya minimal 6 bulan operasi.",
          en: "Requires documented baseline fuel consumption logs and at least 6 months of metered solar kWh generation.",
        },
      },
    ],
    sdgContributions: [
      {
        sdgNumber: 7,
        targetCode: "Target 7.1 & 7.2",
        targetTitle: {
          id: "Menjamin akses universal terhadap layanan energi yang terjangkau, andal, dan meningkatkan porsi energi terbarukan",
          en: "Ensure universal access to affordable, reliable energy services and increase the share of renewable energy",
        },
        contributionType: "direct",
        rationale: {
          id: "Instalasi sistem panel surya secara langsung menghadirkan akses energi bersih dan terbarukan bagi fasilitas komunitas serta usaha pesisir yang sebelumnya rentan gangguan daya.",
          en: "Community solar installations directly deliver clean, renewable electricity access to underserved village facilities and coastal livelihood hubs.",
        },
        evidence: {
          id: "Dokumen asesmen kelayakan tapak energi surya & rencana teknis instalasi.",
          en: "Solar site feasibility assessments & technical installation blueprints.",
        },
        reviewer: {
          id: "Tim Energi & Aksi Iklim Natural Aceh",
          en: "Natural Aceh Energy & Climate Team",
        },
      },
      {
        sdgNumber: 13,
        targetCode: "Target 13.2",
        targetTitle: {
          id: "Mengintegrasikan langkah antisipasi dan mitigasi perubahan iklim ke dalam praktik pembangunan lokal",
          en: "Integrate climate change mitigation and resilience measures into local development practices",
        },
        contributionType: "indirect",
        rationale: {
          id: "Peralihan dari generator fosil ke energi surya membantu menurunkan emisi operasional lokal sekaligus meningkatkan ketangguhan fasilitas gampong saat gangguan listrik cuaca ekstrem.",
          en: "Shifting away from fossil generators lowers local operational emissions while improving village facility resilience during weather-related grid outages.",
        },
        evidence: {
          id: "Catatan konsumsi energi baseline dan kerangka pemantauan transisi energi komunitas.",
          en: "Baseline energy consumption notes and community clean-energy monitoring framework.",
        },
        reviewer: {
          id: "Spesialis M&E Natural Aceh",
          en: "Natural Aceh M&E Specialist",
        },
      },
    ],
    partners: [
      {
        name: "Kelompok Pengelola Fasilitas Publik Gampong",
        role: { id: "Mitra Pengelola Energi Komunitas", en: "Community Energy Stewardship Partner" },
        permissionNote: { id: "", en: "" },
      },
      {
        name: "Jaringan Teknisi Energi Terbarukan Aceh",
        role: { id: "Mitra Teknis & Pelatihan", en: "Technical & Training Partner" },
        permissionNote: { id: "", en: "" },
      },
    ],
    relatedStories: [
      {
        title: {
          id: "Forum Kolaborasi Pesisir Aceh: Menyelaraskan Indikator Konservasi Lokal dengan Target SDGs",
          en: "Aceh Coastal Collaboration Forum: Aligning Local Conservation Indicators With SDGs Targets",
        },
        category: { id: "Event", en: "Event" },
        date: { id: "21 Okt 2026", en: "21 Oct 2026" },
        href: "/news/aceh-sdgs-coastal-dialogue",
      },
    ],
    relatedPublications: [
      {
        title: {
          id: "Catatan Awal Integrasi Energi Surya untuk Ketahanan Usaha Pesisir Aceh",
          en: "Scoping Brief: Integrating Solar Energy for Coastal Enterprise Resilience in Aceh",
        },
        type: { id: "Policy Brief", en: "Policy Brief" },
        year: "2026",
        fileMeta: "PDF • Menunggu Publikasi",
        href: "/knowledge",
      },
    ],
  },
  {
    id: "youth",
    slug: "youth",
    title: {
      id: "Youth",
      en: "Youth",
    },
    shortDescription: {
      id: "Penguatan kapasitas, kepemimpinan, literasi lingkungan, dan partisipasi aktif generasi muda Aceh dalam aksi konservasi serta pembangunan berkelanjutan.",
      en: "Strengthening leadership, environmental literacy, capacity, and active participation of Acehnese youth in conservation and sustainability action.",
    },
    status: "active",
    statusLabel: { id: "Active", en: "Active" },
    draftBadge: {
      id: "",
      en: "",
    },
    period: { id: "2025–2027 (Berkelanjutan)", en: "2025–2027 (Ongoing)" },
    regionLabel: {
      id: "Banda Aceh, Aceh Besar & Sabang",
      en: "Banda Aceh, Aceh Besar & Sabang",
    },
    locations: ["banda-aceh", "aceh-besar", "sabang"],
    themes: ["youth-inclusion", "gender-community"],
    sdgs: [4, 8, 10],
    accentSdgColor: "#C5192D",
    heroImage: "/images/program-youth.svg",
    heroImageAlt: {
      id: "Ilustrasi generasi muda Aceh berkolaborasi dalam aksi literasi lingkungan dan kepemimpinan konservasi pesisir.",
      en: "Illustration of Acehnese youth leaders collaborating on environmental literacy and coastal conservation action.",
    },
    heroCaption: {
      id: "Ilustrasi ruang belajar dan aksi kepemimpinan pemuda Aceh dalam program konservasi serta literasi keberlanjutan.",
      en: "Editorial visual depicting Acehnese youth learning circles and sustainability leadership.",
    },
    photoCredit: {
      id: "Ilustrasi Editorial Natural Aceh",
      en: "Natural Aceh Editorial Visual",
    },
    contextParagraphs: [
      {
        id: "Generasi muda Aceh—mulai dari pemuda gampong pesisir hingga mahasiswa dan komunitas kreatif—memiliki energi besar untuk mendorong perubahan lingkungan, tetapi sering kali belum memiliki akses memadai ke ruang pendampingan praktis, literasi ekologi berbasis bukti, maupun jalur keterlibatan yang terstruktur dalam pengambilan keputusan desa.",
        en: "Young people across Aceh—from coastal village youth to university students and local collectives—bring vital energy for environmental stewardship, yet often lack structured mentorship, evidence-based ecological literacy, and meaningful pathways into local sustainability decision-making.",
      },
      {
        id: "Program Youth membekali pemuda Aceh melalui akademi kepemimpinan lingkungan, lokakarya literasi ekosistem pesisir dan iklim, serta dukungan proyek aksi mikro yang menghubungkan kepedulian ekologis dengan keterampilan kerja hijau dan partisipasi lintas latar belakang secara inklusif.",
        en: "The Youth program equips young Acehnese changemakers through environmental leadership academies, coastal and climate literacy workshops, and micro-action fellowships that bridge ecological care with green employability skills and inclusive civic participation.",
      },
    ],
    objectives: [
      {
        id: "Meningkatkan literasi ekologi, perubahan iklim, dan pemahaman SDGs praktis di kalangan generasi muda Aceh.",
        en: "Strengthen ecological, climate, and practical SDGs literacy among Acehnese youth.",
      },
      {
        id: "Mencetak kader pemimpin muda lokal yang mampu menginisiasi aksi lingkungan dan fasilitasi komunitas berbasis bukti.",
        en: "Cultivate local youth leaders capable of facilitating evidence-led environmental and community initiatives.",
      },
      {
        id: "Membuka akses setara bagi pemuda dari gampong pesisir maupun perkotaan untuk terlibat dalam jejaring ekonomi hijau dan konservasi.",
        en: "Expand equitable access for rural, coastal, and urban youth to participate in conservation and green-economy networks.",
      },
    ],
    targetGroups: [
      {
        id: "Pemuda gampong usia 16–29 tahun di wilayah pesisir dan pedesaan Aceh (Banda Aceh, Aceh Besar, dan Sabang).",
        en: "Village and coastal youth aged 16–29 across Banda Aceh, Aceh Besar, and Sabang.",
      },
      {
        id: "Mahasiswa, organisasi kepemudaan lokal, dan relawan edukasi lingkungan lintas disiplin.",
        en: "University students, local youth collectives, and interdisciplinary environmental education volunteers.",
      },
    ],
    keyActivities: [
      {
        id: "Kelas literasi lingkungan pesisir, pemantauan ekosistem partisipatif, dan komunikasi dampak tanpa greenwashing.",
        en: "Coastal environmental literacy bootcamps, participatory ecosystem monitoring, and greenwashing-free impact storytelling.",
      },
      {
        id: "Pendampingan inisiatif aksi pemuda tingkat gampong dan kampus (seperti bank bibit, edukasi sampah muara, dan kampanye lamun).",
        en: "Mentorship for village and campus youth micro-initiatives (nursery clubs, estuarine waste reduction, and seagrass outreach).",
      },
      {
        id: "Forum dialog antar-generasi bersama tokoh adat, perempuan pengelola lahan basah, dan pemangku kebijakan daerah.",
        en: "Intergenerational dialogues uniting youth leaders with village elders, women wetland stewards, and regional policymakers.",
      },
    ],
    indicators: [
      {
        id: "yt-participants",
        label: {
          id: "Pemuda Terlibat dalam Program Literasi & Kepemimpinan",
          en: "Youth Engaged in Literacy & Leadership Cohorts",
        },
        value: null,
        unit: null,
        period: { id: "Menunggu Validasi Data", en: "Pending Data Validation" },
        source: {
          id: "Registrasi Peserta Program Youth Natural Aceh",
          en: "Natural Aceh Youth Cohort Registry",
        },
        verificationStatus: "collecting",
        verificationLabel: {
          id: "",
          en: "",
        },
        definition: {
          id: "Jumlah peserta muda unik yang menyelesaikan modul literasi lingkungan dan kepemimpinan keberlanjutan Natural Aceh.",
          en: "Number of unique youth participants completing Natural Aceh's environmental literacy and sustainability leadership modules.",
        },
        methodology: {
          id: "Dihitung berdasarkan daftar hadir terverifikasi (disagregasi gender dan wilayah administratif) setelah validasi internal tim program.",
          en: "Compiled from verified attendance logs (disaggregated by gender and administrative district) following internal program validation.",
        },
      },
      {
        id: "yt-initiatives",
        label: {
          id: "Aksi Lingkungan Dipimpin Pemuda di Tingkat Gampong/Kampus",
          en: "Youth-Led Environmental Actions at Village/Campus Level",
        },
        value: null,
        unit: null,
        period: { id: "Siklus 2026 (Dalam Proses)", en: "2026 Cycle (In Progress)" },
        source: {
          id: "Catatan Pendampingan Proyek Pemuda",
          en: "Youth Project Mentorship Logs",
        },
        verificationStatus: "collecting",
        verificationLabel: { id: "Sedang Dikumpulkan", en: "Data Collection Ongoing" },
        definition: {
          id: "Jumlah inisiatif aksi keberlanjutan yang dirancang dan dijalankan oleh alumni atau kelompok pemuda binaan.",
          en: "Number of community sustainability actions designed and executed by mentored youth cohorts.",
        },
        methodology: {
          id: "Memerlukan dokumentasi rencana aksi, laporan pelaksanaan lapangan, dan verifikasi koordinator pemuda.",
          en: "Requires documented action plans, field implementation summaries, and youth coordinator verification.",
        },
      },
    ],
    sdgContributions: [
      {
        sdgNumber: 4,
        targetCode: "Target 4.7",
        targetTitle: {
          id: "Memastikan peserta didik memperoleh pengetahuan dan keterampilan untuk mempromosikan pembangunan berkelanjutan",
          en: "Ensure learners acquire the knowledge and skills needed to promote sustainable development",
        },
        contributionType: "direct",
        rationale: {
          id: "Modul literasi ekologi pesisir, aksi iklim, dan tata kelola partisipatif secara langsung meningkatkan kapasitas pendidikan keberlanjutan generasi muda Aceh.",
          en: "Coastal ecology, climate, and participatory governance curricula directly advance education for sustainable development among Acehnese youth.",
        },
        evidence: {
          id: "Silabus literasi lingkungan pemuda & rekap kehadiran lokakarya.",
          en: "Youth environmental literacy syllabus & workshop attendance records.",
        },
        reviewer: {
          id: "Tim Kepemudaan & Edukasi Natural Aceh",
          en: "Natural Aceh Youth & Education Team",
        },
      },
      {
        sdgNumber: 8,
        targetCode: "Target 8.6",
        targetTitle: {
          id: "Meningkatkan kesiapan kerja, kewirausahaan, dan pelatihan keterampilan bagi kaum muda",
          en: "Promote youth employability, entrepreneurship, and access to skills training",
        },
        contributionType: "indirect",
        rationale: {
          id: "Pendampingan manajemen proyek, dokumentasi lapangan, dan ekowisata/ekonomi biru membuka jalur keterampilan kerja hijau bagi pemuda lokal.",
          en: "Coaching in project management, field monitoring, and green/blue micro-enterprise skills builds employability pathways for local youth.",
        },
        evidence: {
          id: "Catatan sesi mentoring kesiapan karier hijau dan proyek terapan pemuda.",
          en: "Green career mentorship logs and applied youth project records.",
        },
        reviewer: {
          id: "Spesialis M&E Natural Aceh",
          en: "Natural Aceh M&E Specialist",
        },
      },
      {
        sdgNumber: 10,
        targetCode: "Target 10.2",
        targetTitle: {
          id: "Memberdayakan dan mempromosikan inklusi sosial, ekonomi, dan politik bagi semua kelompok usia",
          en: "Empower and promote the social, economic and political inclusion of all",
        },
        contributionType: "strategic",
        rationale: {
          id: "Memberikan ruang suara bagi pemuda desa pesisir dalam musyawarah konservasi gampong agar kebijakan lokal lebih inklusif lintas generasi.",
          en: "Amplifying coastal youth voices in village conservation dialogues fosters more inclusive, intergenerational local governance.",
        },
        evidence: {
          id: "Notulensi forum dialog lintas generasi & representasi pemuda di gampong dampingan.",
          en: "Intergenerational dialogue notes & youth participation logs across partner villages.",
        },
        reviewer: {
          id: "Tim Inklusi & Komunitas Natural Aceh",
          en: "Natural Aceh Inclusion & Community Team",
        },
      },
    ],
    partners: [
      {
        name: "Jaringan Organisasi Pemuda & Mahasiswa Aceh",
        role: { id: "Mitra Pelaksana & Jejaring Kampus", en: "Youth & Campus Network Partner" },
        permissionNote: { id: "", en: "" },
      },
    ],
    relatedStories: [
      {
        title: {
          id: "Forum Kolaborasi Pesisir Aceh: Menyelaraskan Indikator Konservasi Lokal dengan Target SDGs",
          en: "Aceh Coastal Collaboration Forum: Aligning Local Conservation Indicators With SDGs Targets",
        },
        category: { id: "Event", en: "Event" },
        date: { id: "21 Okt 2026", en: "21 Oct 2026" },
        href: "/news/aceh-sdgs-coastal-dialogue",
      },
    ],
    relatedPublications: [
      {
        title: {
          id: "Panduan Fasilitasi Kepemimpinan Pemuda dalam Konservasi Pesisir Aceh",
          en: "Facilitation Guide: Youth Leadership in Aceh Coastal Conservation",
        },
        type: { id: "Toolkit", en: "Toolkit" },
        year: "2026",
        fileMeta: "PDF • Menunggu Publikasi",
        href: "/knowledge",
      },
    ],
  },
  {
    id: "disability",
    slug: "disability",
    title: {
      id: "Disability",
      en: "Disability",
    },
    shortDescription: {
      id: "Program inklusif yang mendorong akses setara, pemberdayaan ekonomi, dan partisipasi bermakna bagi penyandang disabilitas dalam pembangunan berkelanjutan di Aceh.",
      en: "An inclusive program advancing equal access, economic empowerment, and meaningful participation for persons with disabilities in sustainable development across Aceh.",
    },
    status: "active",
    statusLabel: { id: "Active", en: "Active" },
    draftBadge: {
      id: "",
      en: "",
    },
    period: { id: "2025–2027 (Berkelanjutan)", en: "2025–2027 (Ongoing)" },
    regionLabel: {
      id: "Banda Aceh & Aceh Besar",
      en: "Banda Aceh & Aceh Besar",
    },
    locations: ["banda-aceh", "aceh-besar"],
    themes: ["youth-inclusion", "gender-community"],
    sdgs: [10, 8],
    accentSdgColor: "#DD1367",
    heroImage: "/images/program-disability.svg",
    heroImageAlt: {
      id: "Ilustrasi ruang kolaborasi inklusif yang ramah aksesibilitas bersama penyandang disabilitas dalam pemberdayaan komunitas Aceh.",
      en: "Illustration of an accessible community workspace enabling inclusive participation and empowerment for persons with disabilities in Aceh.",
    },
    heroCaption: {
      id: "Ilustrasi komitmen aksesibilitas, akses kerja layak, dan keterlibatan setara penyandang disabilitas bersama Natural Aceh.",
      en: "Editorial visual illustrating accessible participation and inclusive economic empowerment in Aceh.",
    },
    photoCredit: {
      id: "Ilustrasi Editorial Natural Aceh",
      en: "Natural Aceh Editorial Visual",
    },
    contextParagraphs: [
      {
        id: "Penyandang disabilitas di Aceh masih kerap menghadapi hambatan fisik, informasi, maupun ekonomi untuk berpartisipasi penuh dalam kegiatan komunitas, pelatihan keterampilan, dan pengambilan keputusan pembangunan desa. Tanpa desain program yang inklusif sejak awal, inisiatif keberlanjutan berisiko meninggalkan kelompok yang paling rentan.",
        en: "Persons with disabilities in Aceh frequently face physical, informational, and economic barriers that limit full participation in community programs, skills training, and local development decisions. Without intentional inclusive design, sustainability initiatives risk leaving marginalized citizens behind.",
      },
      {
        id: "Program Disability menempatkan organisasi penyandang disabilitas (OPD) dan individu penyandang disabilitas sebagai mitra setara—mendorong akses pelatihan usaha lokal yang adaptif, dukungan perangkat kerja aksesibel, serta partisipasi bermakna dalam forum ketangguhan komunitas Aceh.",
        en: "The Disability program partners directly with Organizations of Persons with Disabilities (OPDs) and community members with disabilities as co-designers—supporting adaptive livelihood training, accessible work environments, and meaningful representation in Aceh's resilience forums.",
      },
    ],
    objectives: [
      {
        id: "Menghilangkan hambatan aksesibilitas dalam pelatihan, kegiatan komunitas, dan saluran informasi program Natural Aceh.",
        en: "Remove physical and informational accessibility barriers across Natural Aceh trainings, community activities, and public communications.",
      },
      {
        id: "Memperkuat kemandirian ekonomi penyandang disabilitas melalui pendampingan keterampilan kerja dan usaha mikro inklusif.",
        en: "Strengthen economic self-reliance for persons with disabilities through adaptive vocational coaching and inclusive micro-enterprises.",
      },
      {
        id: "Memastikan keterwakilan bermakna penyandang disabilitas dalam perencanaan program komunitas dan ketangguhan iklim gampong.",
        en: "Ensure meaningful representation of persons with disabilities in village resilience and community program planning.",
      },
    ],
    targetGroups: [
      {
        id: "Penyandang disabilitas usia produktif dan kelompok usaha inklusif di Banda Aceh serta Aceh Besar.",
        en: "Working-age persons with disabilities and inclusive enterprise collectives across Banda Aceh and Aceh Besar.",
      },
      {
        id: "Organisasi Penyandang Disabilitas (OPD), keluarga pendamping, dan fasilitator gampong inklusif.",
        en: "Organizations of Persons with Disabilities (OPDs), family support networks, and inclusive village facilitators.",
      },
    ],
    keyActivities: [
      {
        id: "Lokakarya keterampilan usaha adaptif, literasi keuangan sederhana, dan akses pemasaran produk komunitas inklusif.",
        en: "Adaptive livelihood skills workshops, accessible financial literacy coaching, and market-access support for inclusive producers.",
      },
      {
        id: "Audit dan penyesuaian standar aksesibilitas ruang kegiatan serta materi informasi (termasuk dukungan bahasa isyarat/format ramah pembaca).",
        en: "Accessibility audits and venue/material adaptations (including sign-language facilitation and accessible learning formats).",
      },
      {
        id: "Pelibatan aktif perwakilan OPD dalam penyusunan pedoman safeguarding dan perencanaan ketangguhan komunitas.",
        en: "Active OPD participation in co-designing safeguarding guidelines and community resilience plans.",
      },
    ],
    indicators: [
      {
        id: "ds-participants",
        label: {
          id: "Penyandang Disabilitas Terlibat dalam Pelatihan & Pemberdayaan",
          en: "Persons with Disabilities Engaged in Empowerment Activities",
        },
        value: null,
        unit: null,
        period: { id: "Menunggu Validasi Data", en: "Pending Data Validation" },
        source: {
          id: "Basis Data Inklusi Komunitas",
          en: "Community Inclusion Registry",
        },
        verificationStatus: "collecting",
        verificationLabel: {
          id: "",
          en: "",
        },
        definition: {
          id: "Jumlah peserta penyandang disabilitas yang berpartisipasi aktif dalam pelatihan kerja, usaha mikro, atau forum komunitas Natural Aceh.",
          en: "Number of persons with disabilities actively participating in Natural Aceh vocational trainings, micro-enterprises, or community forums.",
        },
        methodology: {
          id: "Data dicatat dengan persetujuan narasumber (informed consent) dan perlindungan privasi penuh sebelum agregasi wilayah.",
          en: "Recorded strictly with informed participant consent and privacy safeguards prior to district-level aggregation.",
        },
      },
      {
        id: "ds-enterprises",
        label: {
          id: "Unit Usaha / Kelompok Kerja Inklusif Didampingi",
          en: "Inclusive Enterprises / Producer Groups Supported",
        },
        value: null,
        unit: null,
        period: { id: "Siklus 2026 (Dalam Proses)", en: "2026 Cycle (In Progress)" },
        source: {
          id: "Laporan Pendampingan Penghidupan Inklusif",
          en: "Inclusive Livelihoods Facilitation Report",
        },
        verificationStatus: "collecting",
        verificationLabel: { id: "Sedang Dikumpulkan", en: "Data Collection Ongoing" },
        definition: {
          id: "Jumlah kelompok kerja atau unit usaha yang dikelola oleh atau mempekerjakan penyandang disabilitas secara layak dengan pendampingan program.",
          en: "Number of enterprises or producer groups led by or providing decent work for persons with disabilities with program support.",
        },
        methodology: {
          id: "Diverifikasi melalui kesepakatan pendampingan bersama OPD mitra dan pemantauan keberlanjutan usaha 6 bulanan.",
          en: "Verified through partnership agreements with partner OPDs and 6-month enterprise continuity reviews.",
        },
      },
    ],
    sdgContributions: [
      {
        sdgNumber: 10,
        targetCode: "Target 10.2",
        targetTitle: {
          id: "Memberdayakan dan mempromosikan inklusi sosial, ekonomi, dan politik bagi semua tanpa memandang disabilitas",
          en: "Empower and promote the social, economic and political inclusion of all, irrespective of disability",
        },
        contributionType: "direct",
        rationale: {
          id: "Memastikan penyandang disabilitas terlibat langsung sebagai perancang, peserta aktif, dan pemimpin dalam kegiatan sosial-ekonomi serta forum komunitas.",
          en: "Directly ensures persons with disabilities participate as co-designers, active contributors, and leaders in community social and economic life.",
        },
        evidence: {
          id: "Pedoman aksesibilitas kegiatan, notulensi konsultasi bersama OPD, dan catatan partisipasi inklusif.",
          en: "Activity accessibility checklists, OPD co-design consultation minutes, and inclusive participation logs.",
        },
        reviewer: {
          id: "Tim Inklusi & Safeguarding Natural Aceh",
          en: "Natural Aceh Inclusion & Safeguarding Team",
        },
      },
      {
        sdgNumber: 8,
        targetCode: "Target 8.5",
        targetTitle: {
          id: "Mencapai pekerjaan penuh, produktif, dan pekerjaan layak bagi semua perempuan dan laki-laki, termasuk penyandang disabilitas",
          en: "Achieve full and productive employment and decent work for all women and men, including persons with disabilities",
        },
        contributionType: "direct",
        rationale: {
          id: "Pelatihan keterampilan kerja adaptif dan penguatan unit usaha inklusif secara langsung membuka akses pekerjaan layak serta upah yang setara bagi penyandang disabilitas.",
          en: "Adaptive vocational training and inclusive enterprise support directly expand decent work and equitable income opportunities for persons with disabilities.",
        },
        evidence: {
          id: "Kurikulum pelatihan usaha adaptif & catatan evaluasi pendampingan kerja inklusif.",
          en: "Adaptive livelihood training curricula & inclusive employment coaching evaluations.",
        },
        reviewer: {
          id: "Spesialis M&E Natural Aceh",
          en: "Natural Aceh M&E Specialist",
        },
      },
    ],
    partners: [
      {
        name: "Organisasi Penyandang Disabilitas (OPD) Aceh",
        role: { id: "Mitra Penasihat & Pelaksana Inklusi", en: "Inclusion Advisory & Implementing Partner" },
        permissionNote: { id: "", en: "" },
      },
    ],
    relatedStories: [
      {
        title: {
          id: "Dari Pembibitan ke Kemandirian: Peran Perempuan Pesisir Menjaga Lahan Basah Aceh",
          en: "From Nurseries to Stewardship: How Coastal Women Safeguard Aceh's Wetlands",
        },
        category: { id: "Story of Change", en: "Story of Change" },
        date: { id: "02 Nov 2026", en: "02 Nov 2026" },
        href: "/news/story-women-wetlands-nursery",
      },
    ],
    relatedPublications: [
      {
        title: {
          id: "Daftar Periksa Aksesibilitas & Inklusi Disabilitas dalam Program Komunitas Aceh",
          en: "Accessibility & Disability Inclusion Checklist for Aceh Community Programs",
        },
        type: { id: "Toolkit", en: "Toolkit" },
        year: "2026",
        fileMeta: "PDF • Menunggu Publikasi",
        href: "/knowledge",
      },
    ],
  },
  {
    id: "research",
    slug: "research",
    title: {
      id: "Research",
      en: "Research",
    },
    shortDescription: {
      id: "Penelitian terapan, pemantauan ekosistem, kajian sosial-ekonomi komunitas, dan dokumentasi berbasis bukti (evidence-led) bersama akademisi dan mitra di Aceh.",
      en: "Applied research, ecosystem monitoring, community socio-economic studies, and evidence-led documentation alongside academic and institutional partners in Aceh.",
    },
    status: "active",
    statusLabel: { id: "Active", en: "Active" },
    draftBadge: {
      id: "",
      en: "",
    },
    period: { id: "2024–2027 (Berkelanjutan)", en: "2024–2027 (Ongoing)" },
    regionLabel: {
      id: "Banda Aceh, Aceh Besar, Sabang & Pesisir Timur Aceh",
      en: "Banda Aceh, Aceh Besar, Sabang & East Coast of Aceh",
    },
    locations: ["banda-aceh", "aceh-besar", "sabang", "pesisir-timur-aceh"],
    themes: ["research-capacity", "coastal-ecosystem"],
    sdgs: [17, 14, 15],
    accentSdgColor: "#19486A",
    heroImage: "/images/program-research.svg",
    heroImageAlt: {
      id: "Ilustrasi kajian ekologi pesisir, papan data pemantauan, dan analisis lapangan berbasis bukti di ekosistem muara Aceh.",
      en: "Illustration of coastal ecological research, monitoring data charts, and field sampling across an Aceh estuary.",
    },
    heroCaption: {
      id: "Ilustrasi pendekatan riset terapan dan pemantauan ilmiah yang menjadi landasan prinsip Evidence Before Claims.",
      en: "Visual illustrating applied research and scientific monitoring behind Natural Aceh's Evidence Before Claims principle.",
    },
    photoCredit: {
      id: "Ilustrasi Editorial Natural Aceh",
      en: "Natural Aceh Editorial Visual",
    },
    contextParagraphs: [
      {
        id: "Intervensi konservasi dan pemberdayaan komunitas sering kali lemah pada fase perencanaan maupun evaluasi karena kurangnya data dasar (baseline) yang terstandar, keterbatasan riset sosial-ekonomi lokal, serta terputusnya hasil penelitian akademik dari kebutuhan praktis masyarakat gampong.",
        en: "Conservation and community empowerment interventions frequently suffer from weak baselines, limited local socio-economic diagnostics, and a disconnect between academic research outputs and practical village decision-making.",
      },
      {
        id: "Program Research menjembatani universitas, peneliti independen, dan kelompok warga melalui riset terapan—mencakup ekologi mangrove dan padang lamun, kualitas perairan muara, dinamika penghidupan komunitas, serta publikasi terbuka di Knowledge Hub dengan standar etika riset dan perlindungan lokasi sensitif.",
        en: "The Research program bridges universities, independent scientists, and community stewards through applied studies—covering mangrove and seagrass ecology, estuarine water quality, livelihood dynamics, and open publications via the Knowledge Hub with strict research ethics and sensitive-site protection.",
      },
    ],
    objectives: [
      {
        id: "Menghasilkan kajian ekologi dan sosial-ekonomi yang kredibel sebagai dasar desain dan verifikasi seluruh program Natural Aceh.",
        en: "Produce credible ecological and socio-economic studies to ground program design and impact verification across Natural Aceh.",
      },
      {
        id: "Memperkuat kolaborasi pertukaran pengetahuan dan metodologi ilmiah antara akademisi, praktisi, dan masyarakat gampong.",
        en: "Strengthen scientific knowledge exchange and collaborative methodologies between academia, practitioners, and village communities.",
      },
      {
        id: "Menyediakan ringkasan temuan terbuka dalam bahasa yang mudah dipahami oleh komunitas lokal maupun pengambil kebijakan.",
        en: "Publish accessible open-access research briefs useful to both local communities and regional policymakers.",
      },
    ],
    targetGroups: [
      {
        id: "Peneliti, dosen, mahasiswa tingkat akhir, dan laboratorium lingkungan mitra di Aceh serta nasional.",
        en: "Researchers, faculty, graduate students, and partner environmental laboratories across Aceh and Indonesia.",
      },
      {
        id: "Tim program internal, perangkat gampong, dan mitra donor yang membutuhkan bukti terverifikasi sebelum mengambil keputusan.",
        en: "Program leads, village leaders, and donor partners requiring verified evidence prior to scaling decisions.",
      },
    ],
    keyActivities: [
      {
        id: "Pengumpulan data baseline ekologi pesisir dan lahan basah (kerapatan tegakan, tutupan lamun, kualitas air) secara partisipatif.",
        en: "Participatory coastal and wetland baseline surveys (stand density, seagrass cover, and estuarine water quality).",
      },
      {
        id: "Survei sosial-ekonomi rumah tangga pesisir yang beretika dengan persetujuan responden (informed consent) dan pengembalian hasil ke warga.",
        en: "Ethical coastal household socio-economic surveys incorporating informed consent and community feedback sessions.",
      },
      {
        id: "Penyusunan policy brief, studi kasus, dan tinjauan metodologi terbuka yang diterbitkan pada Knowledge Hub Natural Aceh.",
        en: "Co-authoring policy briefs, case studies, and open methodology notes published in Natural Aceh's Knowledge Hub.",
      },
    ],
    indicators: [
      {
        id: "rs-studies",
        label: {
          id: "Kajian Terapan & Protokol Pemantauan Terpublikasi",
          en: "Published Applied Studies & Monitoring Protocols",
        },
        value: null,
        unit: null,
        period: { id: "Menunggu Validasi Data", en: "Pending Data Validation" },
        source: {
          id: "Repositori Knowledge Hub Natural Aceh",
          en: "Natural Aceh Knowledge Hub Repository",
        },
        verificationStatus: "collecting",
        verificationLabel: {
          id: "",
          en: "",
        },
        definition: {
          id: "Jumlah dokumen riset terapan, baseline ekologi, atau kajian sosial-ekonomi yang telah melalui tinjauan mitra akademik dan diterbitkan terbuka.",
          en: "Number of applied studies, ecological baselines, or socio-economic assessments peer-reviewed with academic partners and published openly.",
        },
        methodology: {
          id: "Hanya studi dengan catatan metodologi lengkap, persetujuan etik lokasi, dan tinjauan sejawat yang dihitung setelah rilis resmi.",
          en: "Only studies with documented methodology, site ethics clearance, and peer review are counted upon official release.",
        },
      },
      {
        id: "rs-partnerships",
        label: {
          id: "Kolaborasi Riset Lintas Institusi Aktif",
          en: "Active Cross-Institutional Research Collaborations",
        },
        value: null,
        unit: null,
        period: { id: "Siklus 2026 (Dalam Proses)", en: "2026 Cycle (In Progress)" },
        source: {
          id: "Daftar Nota Kesepahaman Riset",
          en: "Research Collaboration Registry",
        },
        verificationStatus: "collecting",
        verificationLabel: { id: "Sedang Dikumpulkan", en: "Data Collection Ongoing" },
        definition: {
          id: "Jumlah kerja sama riset aktif antara Natural Aceh dengan universitas, lembaga riset, atau laboratorium teknis terakreditasi.",
          en: "Number of active joint research engagements between Natural Aceh and universities, research institutes, or accredited labs.",
        },
        methodology: {
          id: "Dihitung berdasarkan kerangka acuan kerja sama (ToR) atau nota kesepahaman riset yang aktif pada tahun berjalan.",
          en: "Counted from active research Terms of Reference (ToR) or formal collaboration agreements within the reporting year.",
        },
      },
    ],
    sdgContributions: [
      {
        sdgNumber: 17,
        targetCode: "Target 17.6",
        targetTitle: {
          id: "Meningkatkan kerja sama pengetahuan, sains, teknologi, dan inovasi serta berbagi pengetahuan secara terbuka",
          en: "Enhance knowledge sharing and cooperation on science, technology, and evidence-based innovation",
        },
        contributionType: "direct",
        rationale: {
          id: "Kemitraan riset bersama akademisi dan laboratorium secara langsung memperkuat pertukaran ilmu pengetahuan terbuka dan kapasitas berbasis bukti di tingkat daerah.",
          en: "Joint research partnerships with universities and laboratories directly strengthen open scientific knowledge sharing and evidence-led local capacity.",
        },
        evidence: {
          id: "Kerangka protokol riset bersama & repositori Knowledge Hub.",
          en: "Joint research protocol drafts & Knowledge Hub publication pipeline.",
        },
        reviewer: {
          id: "Tim Riset & M&E Natural Aceh",
          en: "Natural Aceh Research & M&E Team",
        },
      },
      {
        sdgNumber: 14,
        targetCode: "Target 14.a",
        targetTitle: {
          id: "Meningkatkan pengetahuan ilmiah dan kapasitas riset untuk kesehatan ekosistem laut dan pesisir",
          en: "Increase scientific knowledge and research capacity to improve marine and coastal ecosystem health",
        },
        contributionType: "indirect",
        rationale: {
          id: "Pemantauan ekologi muara, kualitas air, dan padang lamun menyediakan data ilmiah untuk perbaikan pengelolaan pesisir dan perikanan lokal.",
          en: "Estuarine ecology, water-quality, and seagrass studies generate scientific baselines that inform healthier coastal and marine management.",
        },
        evidence: {
          id: "Catatan protokol survei transek lamun & kualitas perairan muara.",
          en: "Seagrass transect and estuarine water-quality research protocol notes.",
        },
        reviewer: {
          id: "Manajer Program Ekosistem Pesisir",
          en: "Coastal Ecosystem Program Manager",
        },
      },
      {
        sdgNumber: 15,
        targetCode: "Target 15.1",
        targetTitle: {
          id: "Mendukung konservasi berbasis sains bagi ekosistem daratan dan lahan basah",
          en: "Support science-based conservation of terrestrial and coastal wetland ecosystems",
        },
        contributionType: "indirect",
        rationale: {
          id: "Pemetaan biodiversitas dan dinamika lahan basah daratan-pesisir membantu gampong menjaga koridor habitat alami berbasis bukti.",
          en: "Biodiversity and inland-to-coastal wetland studies help villages protect native habitat corridors with scientific evidence.",
        },
        evidence: {
          id: "Rencana kajian keanekaragaman hayati lahan basah tingkat lanskap.",
          en: "Landscape-level wetland biodiversity study scoping notes.",
        },
        reviewer: {
          id: "Tim Riset & Pengetahuan Natural Aceh",
          en: "Natural Aceh Research & Knowledge Team",
        },
      },
    ],
    partners: [
      {
        name: "Fakultas Kelautan, Lingkungan & Sosial-Ekonomi Universitas di Aceh",
        role: { id: "Mitra Riset Akademik", en: "Academic Research Partner" },
        permissionNote: { id: "", en: "" },
      },
    ],
    relatedStories: [
      {
        title: {
          id: "Pemantauan Partisipatif Sabuk Mangrove Semester II Bersama Gampong Pesisir Aceh Besar",
          en: "Participatory Semester II Mangrove Belt Monitoring With Aceh Besar Coastal Villages",
        },
        category: { id: "News", en: "News" },
        date: { id: "14 Nov 2026", en: "14 Nov 2026" },
        href: "/news/mangrove-monitoring-aceh-besar",
      },
    ],
    relatedPublications: [
      {
        title: {
          id: "Kerangka Protokol Evidence Before Claims untuk Riset Komunitas Pesisir Aceh",
          en: "Evidence Before Claims Protocol for Coastal Community Research in Aceh",
        },
        type: { id: "Policy Brief", en: "Policy Brief" },
        year: "2026",
        fileMeta: "PDF • Menunggu Publikasi",
        href: "/knowledge",
      },
    ],
  },
  {
    id: "training-capacity-building",
    slug: "training-capacity-building",
    title: {
      id: "Training & Capacity Building",
      en: "Training & Capacity Building",
    },
    shortDescription: {
      id: "Pelatihan teknis, pendampingan kelembagaan komunitas, pengelolaan usaha lokal berkelanjutan, dan peningkatan keterampilan kerja bagi masyarakat Aceh.",
      en: "Technical training, community institutional mentoring, sustainable local enterprise management, and workforce skills development across Aceh.",
    },
    status: "active",
    statusLabel: { id: "Active", en: "Active" },
    draftBadge: {
      id: "",
      en: "",
    },
    period: { id: "2025–2027 (Berkelanjutan)", en: "2025–2027 (Ongoing)" },
    regionLabel: {
      id: "Banda Aceh, Aceh Besar, Sabang & Pesisir Timur Aceh",
      en: "Banda Aceh, Aceh Besar, Sabang & East Coast of Aceh",
    },
    locations: ["banda-aceh", "aceh-besar", "sabang", "pesisir-timur-aceh"],
    themes: ["research-capacity", "blue-livelihoods"],
    sdgs: [4, 8, 17],
    accentSdgColor: "#A21942",
    heroImage: "/images/program-training.svg",
    heroImageAlt: {
      id: "Ilustrasi lokakarya peningkatan kapasitas kelembagaan komunitas dan pelatihan keterampilan usaha berkelanjutan di Aceh.",
      en: "Illustration of a community capacity-building workshop and technical skills training session in Aceh.",
    },
    heroCaption: {
      id: "Ilustrasi sesi pelatihan teknis, penguatan tata kelola kelompok, dan manajemen usaha lokal berkelanjutan.",
      en: "Editorial visual depicting technical workshops, group governance coaching, and sustainable enterprise training.",
    },
    photoCredit: {
      id: "Ilustrasi Editorial Natural Aceh",
      en: "Natural Aceh Editorial Visual",
    },
    contextParagraphs: [
      {
        id: "Keberhasilan jangka panjang program lingkungan dan penghidupan sangat ditentukan oleh kekuatan kelembagaan komunitas pengelolanya. Banyak kelompok masyarakat lokal memiliki semangat tinggi, namun memerlukan penguatan keterampilan teknis, pembukuan keuangan kolektif, tata kelola organisasi, serta kecakapan kerja agar mampu mandiri setelah pendampingan awal berakhir.",
        en: "Long-term conservation and livelihood success depends on strong local institutions. Many community collectives have deep commitment yet need practical strengthening in technical skills, cooperative bookkeeping, organizational governance, and job-ready competencies to thrive independently.",
      },
      {
        id: "Program Training & Capacity Building menyelenggarakan kurikulum pelatihan berbasis praktik—mencakup manajemen koperasi dan usaha mikro hijau, standar mutu produksi, kepemimpinan gampong, serta keterampilan teknis lintas bidang bersama fasilitator ahli dan mitra institusional.",
        en: "The Training & Capacity Building program delivers hands-on curricula covering green cooperative and micro-enterprise management, production quality standards, village governance leadership, and cross-sector technical skills alongside specialist facilitators and institutional partners.",
      },
    ],
    objectives: [
      {
        id: "Meningkatkan keterampilan teknis dan vokasional anggota komunitas agar siap mengelola usaha lokal maupun memasuki peluang kerja layak.",
        en: "Upgrade community members' technical and vocational competencies for managing local enterprises and accessing decent work.",
      },
      {
        id: "Memperkuat tata kelola kelembagaan kelompok masyarakat—termasuk pencatatan keuangan transparan dan kepemimpinan partisipatif.",
        en: "Strengthen community group governance, including transparent financial bookkeeping and participatory leadership.",
      },
      {
        id: "Membangun ekosistem pembelajaran lintas mitra (komunitas, pelatih teknis, akademisi, dan pemerintah daerah) yang berkelanjutan.",
        en: "Foster durable multi-stakeholder learning partnerships across communities, technical trainers, academia, and local government.",
      },
    ],
    targetGroups: [
      {
        id: "Pengurus kelompok usaha lokal, koperasi desa, dan pengelola unit penghidupan binaan Natural Aceh.",
        en: "Local enterprise leaders, village cooperatives, and community livelihood collective members supported by Natural Aceh.",
      },
      {
        id: "Kader gampong, pencari kerja muda, serta fasilitator lapangan mitra lokal di Aceh.",
        en: "Village community cadres, young jobseekers, and local partner field facilitators across Aceh.",
      },
    ],
    keyActivities: [
      {
        id: "Pelatihan manajemen usaha berkelanjutan, pembukuan kas kolektif, dan pengendalian mutu produk komunitas.",
        en: "Workshops on sustainable enterprise management, collective cash-flow bookkeeping, and community product quality control.",
      },
      {
        id: "Pendampingan kelembagaan intensif (coaching & mentoring) bagi kelompok masyarakat dalam penyusunan SOP dan rencana kerja tahunan.",
        en: "Intensive institutional coaching for community groups on operating procedures (SOPs) and annual workplans.",
      },
      {
        id: "Kolaborasi pelatihan keterampilan teknis bersama balai latihan, akademisi, dan praktisi sektor berkelanjutan.",
        en: "Joint technical skills training sessions co-hosted with vocational centers, academics, and sustainability practitioners.",
      },
    ],
    indicators: [
      {
        id: "tc-trainees",
        label: {
          id: "Peserta Menyelesaikan Pelatihan Teknis & Keterampilan Kerja",
          en: "Participants Completing Technical & Workforce Trainings",
        },
        value: null,
        unit: null,
        period: { id: "Menunggu Validasi Data", en: "Pending Data Validation" },
        source: {
          id: "Rekap Pelatihan & Evaluasi Kompetensi",
          en: "Training Attendance & Competency Logs",
        },
        verificationStatus: "collecting",
        verificationLabel: {
          id: "",
          en: "",
        },
        definition: {
          id: "Jumlah peserta unik yang mengikuti dan menyelesaikan rangkaian pelatihan teknis, manajemen usaha, atau penguatan kelembagaan komunitas.",
          en: "Number of unique participants completing technical, enterprise-management, or institutional-capacity training modules.",
        },
        methodology: {
          id: "Diukur menggunakan daftar hadir terverifikasi dan evaluasi pemahaman pre/post pelatihan setelah validasi tim M&E.",
          en: "Measured via verified attendance logs and pre/post competency evaluations upon M&E validation.",
        },
      },
      {
        id: "tc-institutions",
        label: {
          id: "Kelembagaan Komunitas dengan Tata Kelola & Pembukuan Aktif",
          en: "Community Institutions Practicing Active Governance & Bookkeeping",
        },
        value: null,
        unit: null,
        period: { id: "Siklus 2026 (Dalam Proses)", en: "2026 Cycle (In Progress)" },
        source: {
          id: "Asesmen Kelembagaan Kelompok Dampingan",
          en: "Partner Collective Institutional Assessment",
        },
        verificationStatus: "collecting",
        verificationLabel: { id: "Sedang Dikumpulkan", en: "Data Collection Ongoing" },
        definition: {
          id: "Jumlah kelompok atau koperasi komunitas yang menerapkan pencatatan keuangan rutin dan rapat tata kelola berkala pasca-pendampingan.",
          en: "Number of community groups or cooperatives consistently maintaining financial bookkeeping and governance meetings post-coaching.",
        },
        methodology: {
          id: "Dinilai melalui kunjungan pendampingan 6 bulan pasca-pelatihan menggunakan daftar periksa tata kelola kelompok.",
          en: "Assessed via 6-month post-training mentoring visits using standardized group governance checklists.",
        },
      },
    ],
    sdgContributions: [
      {
        sdgNumber: 4,
        targetCode: "Target 4.4",
        targetTitle: {
          id: "Meningkatkan secara substansial jumlah pemuda dan orang dewasa yang memiliki keterampilan relevan termasuk keterampilan teknis dan kejuruan",
          en: "Substantially increase the number of youth and adults with relevant skills, including technical and vocational skills, for employment and entrepreneurship",
        },
        contributionType: "direct",
        rationale: {
          id: "Pelatihan teknis berbasis praktik dan literasi manajemen usaha secara langsung membekali masyarakat dengan keterampilan kejuruan yang relevan untuk bekerja dan berwirausaha.",
          en: "Hands-on technical training and enterprise literacy workshops directly equip community members with job-relevant and entrepreneurial skills.",
        },
        evidence: {
          id: "Modul kurikulum pelatihan teknis & instrumen evaluasi kompetensi peserta.",
          en: "Technical training curricula & participant competency evaluation instruments.",
        },
        reviewer: {
          id: "Tim Peningkatan Kapasitas Natural Aceh",
          en: "Natural Aceh Capacity Building Team",
        },
      },
      {
        sdgNumber: 8,
        targetCode: "Target 8.3",
        targetTitle: {
          id: "Mendukung penciptaan lapangan kerja layak, kewirausahaan, dan pertumbuhan usaha mikro serta kecil lokal",
          en: "Promote development-oriented policies supporting decent job creation, entrepreneurship, and local micro and small enterprises",
        },
        contributionType: "direct",
        rationale: {
          id: "Pendampingan kelembagaan dan tata kelola keuangan kolektif secara langsung memperkuat daya tahan serta produktivitas usaha lokal berkelanjutan.",
          en: "Institutional coaching and collective financial management directly strengthen the resilience and productivity of sustainable local enterprises.",
        },
        evidence: {
          id: "Catatan pendampingan usaha mikro komunitas & daftar periksa tata kelola kelompok.",
          en: "Community micro-enterprise coaching logs & group governance checklists.",
        },
        reviewer: {
          id: "Koordinator Penghidupan Berkelanjutan",
          en: "Sustainable Livelihoods Coordinator",
        },
      },
      {
        sdgNumber: 17,
        targetCode: "Target 17.9",
        targetTitle: {
          id: "Meningkatkan dukungan peningkatan kapasitas yang efektif dan terarah bagi komunitas lokal melalui kemitraan lintas pihak",
          en: "Enhance effective and targeted capacity-building support through multi-stakeholder partnerships",
        },
        contributionType: "indirect",
        rationale: {
          id: "Penyelenggaraan pelatihan bersama lembaga vokasi, akademisi, dan mitra daerah memperluas transfer keahlian yang berkelanjutan di Aceh.",
          en: "Co-delivering trainings with vocational institutions, academia, and regional partners scales sustainable skills transfer across Aceh.",
        },
        evidence: {
          id: "Daftar fasilitator mitra dan rancangan kemitraan pelatihan lintas sektor.",
          en: "Partner facilitator rosters and cross-sector training partnership frameworks.",
        },
        reviewer: {
          id: "Tim Kemitraan & M&E Natural Aceh",
          en: "Natural Aceh Partnerships & M&E Team",
        },
      },
    ],
    partners: [
      {
        name: "Balai Pelatihan Vokasi & Mitra Kelembagaan Aceh",
        role: { id: "Mitra Pelatihan & Sertifikasi", en: "Training & Skills Partner" },
        permissionNote: { id: "", en: "" },
      },
    ],
    relatedStories: [
      {
        title: {
          id: "Dari Pembibitan ke Kemandirian: Peran Perempuan Pesisir Menjaga Lahan Basah Aceh",
          en: "From Nurseries to Stewardship: How Coastal Women Safeguard Aceh's Wetlands",
        },
        category: { id: "Story of Change", en: "Story of Change" },
        date: { id: "02 Nov 2026", en: "02 Nov 2026" },
        href: "/news/story-women-wetlands-nursery",
      },
    ],
    relatedPublications: [
      {
        title: {
          id: "Modul Dasar Manajemen Kelembagaan & Usaha Lokal Berkelanjutan Aceh",
          en: "Core Training Module: Community Governance & Sustainable Local Enterprises in Aceh",
        },
        type: { id: "Toolkit", en: "Toolkit" },
        year: "2026",
        fileMeta: "PDF • Menunggu Publikasi",
        href: "/knowledge",
      },
    ],
  },
];

export function getProgramBySlug(slug: string): ProgramDetail | undefined {
  return PROGRAMS_DATA.find((program) => program.slug === slug);
}
