import type { LocalizedText } from "./mockData";
import type { SdgNumber } from "./programsData";

export interface UnSdgGoal {
  number: number;
  color: string;
  textColor: string;
  title: LocalizedText;
  isPriority: boolean;
  isActive?: boolean;
  priorityDescription?: LocalizedText;
}

export interface ContributionClassificationInfo {
  type: "direct" | "indirect" | "strategic";
  title: LocalizedText;
  summary: LocalizedText;
  criteria: LocalizedText;
  example: LocalizedText;
}

export interface ImpactReportIndicator {
  id: string;
  label: LocalizedText;
  programSlug: string;
  programTitle: LocalizedText;
  sdgNumbers: SdgNumber[];
  year: "2026" | "2025" | "2024";
  period: LocalizedText;
  unit: LocalizedText;
  baseline: LocalizedText | null;
  target: LocalizedText | null;
  actual: LocalizedText | null;
  progressPercent: number | null;
  source: LocalizedText;
  updatedAt: LocalizedText;
  verificationStatus: "placeholder" | "collecting";
  verificationLabel: LocalizedText;
  definition: LocalizedText;
}

export const ALL_17_SDGS: UnSdgGoal[] = [
  {
    number: 1,
    color: "#E5243B",
    textColor: "#FFFFFF",
    title: { id: "Tanpa Kemiskinan", en: "No Poverty" },
    isPriority: false,
  },
  {
    number: 2,
    color: "#DDA63A",
    textColor: "#FFFFFF",
    title: { id: "Tanpa Kelaparan", en: "Zero Hunger" },
    isPriority: false,
  },
  {
    number: 3,
    color: "#4C9F38",
    textColor: "#FFFFFF",
    title: { id: "Kehidupan Sehat & Sejahtera", en: "Good Health and Well-Being" },
    isPriority: false,
  },
  {
    number: 4,
    color: "#C5192D",
    textColor: "#FFFFFF",
    title: { id: "Pendidikan Berkualitas", en: "Quality Education" },
    isPriority: false,
    isActive: true,
    priorityDescription: {
      id: "Memperluas literasi lingkungan, kepemimpinan generasi muda, serta pelatihan keterampilan teknis dan kelembagaan komunitas di Aceh.",
      en: "Expanding environmental literacy, youth leadership, and technical skills & community capacity building across Aceh.",
    },
  },
  {
    number: 5,
    color: "#FF3A21",
    textColor: "#FFFFFF",
    title: { id: "Kesetaraan Gender", en: "Gender Equality" },
    isPriority: true,
    isActive: true,
    priorityDescription: {
      id: "Mendorong kepemimpinan aktif, ruang pengambilan keputusan, dan kemandirian ekonomi perempuan pesisir dalam pengelolaan ekosistem lahan basah Aceh.",
      en: "Advancing coastal women's active leadership, decision-making voice, and economic agency across Aceh's wetland conservation programs.",
    },
  },
  {
    number: 6,
    color: "#26BDE2",
    textColor: "#FFFFFF",
    title: { id: "Air Bersih & Sanitasi Layak", en: "Clean Water and Sanitation" },
    isPriority: false,
  },
  {
    number: 7,
    color: "#FCC30B",
    textColor: "#1B4332",
    title: { id: "Energi Bersih & Terjangkau", en: "Affordable and Clean Energy" },
    isPriority: false,
    isActive: true,
    priorityDescription: {
      id: "Mendorong pemanfaatan energi surya untuk mendukung komunitas lokal, fasilitas publik atau usaha pesisir, serta transisi energi bersih di Aceh.",
      en: "Advancing solar energy adoption to support local communities, public facilities or coastal enterprises, and clean energy transition in Aceh.",
    },
  },
  {
    number: 8,
    color: "#A21942",
    textColor: "#FFFFFF",
    title: {
      id: "Pekerjaan Layak & Pertumbuhan Ekonomi",
      en: "Decent Work and Economic Growth",
    },
    isPriority: true,
    isActive: true,
    priorityDescription: {
      id: "Memperkuat usaha mikro biru ramah ekosistem—seperti Eco Oyster, pembibitan mangrove mandiri, dan Pasar Laut Aceh—serta penghidupan dan pekerjaan inklusif di Aceh.",
      en: "Strengthening nature-positive blue micro-enterprises—including Eco Oyster, community mangrove nurseries, and Pasar Laut Aceh—alongside inclusive livelihoods in Aceh.",
    },
  },
  {
    number: 9,
    color: "#FD6925",
    textColor: "#FFFFFF",
    title: {
      id: "Industri, Inovasi & Infrastruktur",
      en: "Industry, Innovation and Infrastructure",
    },
    isPriority: false,
  },
  {
    number: 10,
    color: "#DD1367",
    textColor: "#FFFFFF",
    title: { id: "Berkurangnya Kesenjangan", en: "Reduced Inequalities" },
    isPriority: false,
    isActive: true,
    priorityDescription: {
      id: "Mendorong akses setara, pemberdayaan ekonomi, dan partisipasi bermakna bagi penyandang disabilitas serta generasi muda Aceh dalam pembangunan berkelanjutan.",
      en: "Advancing equal access, economic empowerment, and meaningful participation for persons with disabilities and Acehnese youth in sustainable development.",
    },
  },
  {
    number: 11,
    color: "#FD9D24",
    textColor: "#FFFFFF",
    title: {
      id: "Kota & Permukiman yang Berkelanjutan",
      en: "Sustainable Cities and Communities",
    },
    isPriority: false,
  },
  {
    number: 12,
    color: "#BF8B2E",
    textColor: "#FFFFFF",
    title: {
      id: "Konsumsi & Produksi yang Bertanggung Jawab",
      en: "Responsible Consumption and Production",
    },
    isPriority: true,
    isActive: true,
    priorityDescription: {
      id: "Menerapkan praktik budidaya ramah mangrove, rantai pasok hasil laut terlacak, dan tata kelola sumber daya pesisir yang minim limbah.",
      en: "Advancing mangrove-friendly aquaculture, traceable coastal seafood supply chains, and low-waste community resource stewardship.",
    },
  },
  {
    number: 13,
    color: "#3F7E44",
    textColor: "#FFFFFF",
    title: { id: "Penanganan Perubahan Iklim", en: "Climate Action" },
    isPriority: true,
    isActive: true,
    priorityDescription: {
      id: "Membangun ketangguhan gampong pesisir terhadap abrasi dan risiko iklim melalui restorasi sabuk hijau mangrove, pemetaan ekosistem karbon biru, dan energi bersih.",
      en: "Strengthening coastal village resilience against erosion and climate risks via mangrove greenbelt restoration, blue-carbon mapping, and clean energy.",
    },
  },
  {
    number: 14,
    color: "#0A97D9",
    textColor: "#FFFFFF",
    title: { id: "Ekosistem Lautan", en: "Life Below Water" },
    isPriority: true,
    isActive: true,
    priorityDescription: {
      id: "Memulihkan dan melindungi ekosistem pesisir, muara bermangrove, padang lamun, serta akses pasar adil dan riset kelautan bagi nelayan skala kecil Aceh.",
      en: "Restoring and protecting coastal habitats, mangrove estuaries, seagrass meadows, fair market access, and applied marine research for small-scale fishers in Aceh.",
    },
  },
  {
    number: 15,
    color: "#56C02B",
    textColor: "#FFFFFF",
    title: { id: "Ekosistem Daratan", en: "Life on Land" },
    isPriority: true,
    isActive: true,
    priorityDescription: {
      id: "Menjaga konektivitas lanskap lahan basah daratan-pesisir dan keanekaragaman hayati lokal melalui perencanaan ruang partisipatif serta riset ekologi gampong.",
      en: "Safeguarding inland-to-coastal wetland landscape connectivity and native biodiversity through participatory village spatial planning and ecological research.",
    },
  },
  {
    number: 16,
    color: "#00689D",
    textColor: "#FFFFFF",
    title: {
      id: "Perdamaian, Keadilan & Kelembagaan yang Tangguh",
      en: "Peace, Justice and Strong Institutions",
    },
    isPriority: false,
  },
  {
    number: 17,
    color: "#19486A",
    textColor: "#FFFFFF",
    title: {
      id: "Kemitraan untuk Mencapai Tujuan",
      en: "Partnerships for the Goals",
    },
    isPriority: false,
    isActive: true,
    priorityDescription: {
      id: "Memperkuat penelitian terapan berbasis bukti, pertukaran pengetahuan terbuka, serta kemitraan peningkatan kapasitas bersama akademisi dan mitra pembangunan.",
      en: "Strengthening evidence-led applied research, open knowledge exchange, and capacity-building partnerships with academia and development partners.",
    },
  },
];

export const PRIORITY_SDG_NUMBERS: SdgNumber[] = [5, 8, 12, 13, 14, 15];

export const ACTIVE_SDG_NUMBERS: SdgNumber[] = [
  4, 5, 7, 8, 10, 12, 13, 14, 15, 17,
];

export const SDGS_PAGE_COPY = {
  breadcrumbCurrent: { id: "Dampak SDGs", en: "SDGs Impact" },
  eyebrow: {
    id: "SDGS IMPACT • EVIDENCE-BASED MAPPING",
    en: "SDGS IMPACT • EVIDENCE-BASED MAPPING",
  },
  title: {
    id: "PEMETAAN SDGS HINGGA TARGET, JALUR KONTRIBUSI, & BUKTI.",
    en: "MAPPING SDGS TO SPECIFIC TARGETS, PATHWAYS & EVIDENCE.",
  },
  intro: {
    id: "Natural Aceh tidak menempatkan ikon SDGs sekadar sebagai ornamen komunikasi. Setiap program dipetakan hingga tingkat target spesifik, jalur teori perubahan (theory of change), klasifikasi kontribusi, dan bukti lapangan yang dapat ditinjau publik maupun mitra.",
    en: "Natural Aceh never treats SDG icons as decorative logos. Every program is mapped down to specific UN targets, theory-of-change pathways, contribution tiers, and verifiable field evidence open for donor and public scrutiny.",
  },
  methodologyJumpLabel: {
    id: "Baca Metodologi & Batasan Pemetaan",
    en: "Read Mapping Methodology & Limitations",
  },
  prioritySectionHeading: {
    id: "6 SDGs Prioritas Kandidat Natural Aceh",
    en: "Natural Aceh's 6 Candidate Priority SDGs",
  },
  prioritySectionNote: {
    id: "Keenam SDG di bawah merupakan kandidat fokus prioritas yang terhubung langsung ke portofolio program pesisir dan pemberdayaan komunitas Aceh.",
    en: "These six candidate priority goals connect directly to Natural Aceh's coastal restoration and community livelihood portfolio.",
  },
  all17Heading: {
    id: "Peta Lengkap 17 SDGs — Transparansi Fokus Organisasi",
    en: "Complete 17 SDGs Landscape — Scope Transparency",
  },
  all17Subtitle: {
    id: "6 SDG prioritas utama dan 4 SDG terhubung program tambahan (SDG 4, 7, 10, dan 17) kini aktif serta dapat ditelusuri hingga tingkat target dan bukti program. SDG lainnya secara transparan ditandai belum menjadi fokus prioritas saat ini.",
    en: "Our 6 core priority SDGs and 4 program-linked SDGs (SDG 4, 7, 10, and 17) are active and traceable to target-level program evidence. All other goals are transparently marked as outside our current priority focus.",
  },
  notPriorityLabel: {
    id: "Belum menjadi fokus prioritas saat ini",
    en: "Not a current priority focus",
  },
  priorityActiveBadge: {
    id: "Prioritas Kandidat",
    en: "Candidate Priority",
  },
  programLinkedBadge: {
    id: "Terhubung Program",
    en: "Program Linked",
  },
  classificationHeading: {
    id: "Tiga Klasifikasi Kontribusi SDGs",
    en: "Three SDGs Contribution Classifications",
  },
  classificationSubtitle: {
    id: "Pembedaan ini mencegah salah tafsir antara keterkaitan tematik dan kontribusi operasional yang terukur di lapangan.",
    en: "Clear boundaries prevent conflating broad thematic alignment with measurable operational field contributions.",
  },
  classifications: [
    {
      type: "direct",
      title: { id: "Direct Contribution", en: "Direct Contribution" },
      summary: {
        id: "Aktivitas dan hasil (output/outcome) program secara langsung menjawab substansi target SDG dengan indikator terpantau.",
        en: "Program activities and outputs/outcomes directly address the target's core mandate with tracked indicators.",
      },
      criteria: {
        id: "Wajib memiliki indikator program terkait, alasan kausal yang jelas, serta dokumen bukti lapangan.",
        en: "Requires linked program indicators, clear causal rationale, and documented field evidence.",
      },
      example: {
        id: "Contoh: Rehabilitasi sabuk mangrove terukur pada SDG 13 (Target 13.1) & SDG 14 (Target 14.2).",
        en: "Example: Verified coastal mangrove greenbelt restoration mapped to SDG 13 (Target 13.1) & SDG 14 (Target 14.2).",
      },
    },
    {
      type: "indirect",
      title: { id: "Indirect Contribution", en: "Indirect Contribution" },
      summary: {
        id: "Program menghasilkan manfaat turunan atau efek pengungkit terhadap target SDG melalui jalur lanjutan.",
        en: "Program generates secondary co-benefits or enabling effects toward an SDG target through downstream pathways.",
      },
      criteria: {
        id: "Menjelaskan mekanisme perantara (enabling pathway) secara jujur tanpa mengklaim dampak utama langsung.",
        en: "Explains the intermediary pathway candidly without overclaiming direct primary attribution.",
      },
      example: {
        id: "Contoh: Penguatan nilai ekonomi Eco Oyster mendorong perlindungan kualitas air muara (SDG 14 — Target 14.7).",
        en: "Example: Eco Oyster livelihood incentives motivating estuarine water stewardship (SDG 14 — Target 14.7).",
      },
    },
    {
      type: "strategic",
      title: { id: "Strategic Alignment", en: "Strategic Alignment" },
      summary: {
        id: "Kebijakan, edukasi, atau rencana kerja program selaras dengan arah target SDG tanpa mengklaim pencapaian kuantitatif target tersebut.",
        en: "Program outreach, governance, or spatial alignment supports the direction of a target without claiming quantitative attainment.",
      },
      criteria: {
        id: "Tidak menampilkan klaim pencapaian numerik target; berfungsi sebagai penanda arah strategis.",
        en: "Never paired with numeric attainment claims; serves strictly as strategic orientation.",
      },
      example: {
        id: "Contoh: Musyawarah tata ruang gampong yang selaras dengan konektivitas lahan basah (SDG 15 — Target 15.1).",
        en: "Example: Village spatial consultations aligned with wetland connectivity (SDG 15 — Target 15.1).",
      },
    },
  ] as ContributionClassificationInfo[],
  methodology: {
    eyebrow: {
      id: "METODOLOGI & BATASAN PEMETAAN",
      en: "MAPPING METHODOLOGY & LIMITATIONS",
    },
    heading: {
      id: "Dari Aktivitas Lapangan Menuju Target SDGs yang Terverifikasi",
      en: "From Field Activities to Verified SDGs Target Mapping",
    },
    steps: [
      {
        step: "01",
        label: { id: "Activity", en: "Activity" },
        detail: {
          id: "Intervensi lapangan terukur bersama masyarakat gampong (pembibitan, penanaman, pelatihan, pemetaan).",
          en: "Concrete field interventions with village partners (nurseries, planting, training, mapping).",
        },
      },
      {
        step: "02",
        label: { id: "Output", en: "Output" },
        detail: {
          id: "Keluaran langsung terverifikasi seperti luas poligon tanam, jumlah kelompok dampingan, atau unit rak budidaya.",
          en: "Verified direct deliverables such as planted hectares, active community groups, or aquaculture rack units.",
        },
      },
      {
        step: "03",
        label: { id: "Outcome", en: "Outcome" },
        detail: {
          id: "Perubahan jangka menengah pada tingkat kelangsungan hidup ekosistem, kapasitas kepemimpinan, atau ketahanan usaha.",
          en: "Medium-term changes in ecosystem survival, women's governance agency, or enterprise resilience.",
        },
      },
      {
        step: "04",
        label: { id: "SDG Target", en: "SDG Target" },
        detail: {
          id: "Pemetaan ke nomor target spesifik (misal 14.2, 5.5) dengan klasifikasi kontribusi dan catatan bukti.",
          en: "Mapped to specific UN targets (e.g., 14.2, 5.5) with explicit contribution tiers and evidence records.",
        },
      },
    ],
    verificationNote: {
      id: "Proses Verifikasi: Setiap pemetaan disusun oleh Tim Program (Program Team) bersama data lapangan, lalu ditinjau oleh Peninjau SDGs & M&E (SDGs Reviewer) sebelum berstatus terverifikasi.",
      en: "Verification Workflow: Each mapping is drafted by the Program Team from field documentation and independently reviewed by the SDGs & M&E Reviewer prior to verified publication.",
    },
    limitationDisclaimer: {
      id: "Batasan Penting (Disclaimer): Keterkaitan suatu program Natural Aceh dengan target SDG tertentu mencerminkan kontribusi lokal yang terukur dan tidak otomatis berarti Natural Aceh telah 'mencapai' target global SDG tersebut secara menyeluruh.",
      en: "Important Limitation (Disclaimer): Linking a Natural Aceh program to a specific SDG target documents localized contribution and never implies that Natural Aceh alone has 'achieved' the global SDG target.",
    },
  },
};

export const IMPACT_REPORT_INDICATORS: ImpactReportIndicator[] = [
  {
    id: "ind-mangrove-area",
    label: {
      id: "Luas Poligon Rehabilitasi Mangrove",
      en: "Mangrove Rehabilitation Polygon Area",
    },
    programSlug: "mangrove-restoration",
    programTitle: { id: "Mangrove Restoration", en: "Mangrove Restoration" },
    sdgNumbers: [13, 14, 15],
    year: "2026",
    period: { id: "2022–2026", en: "2022–2026" },
    unit: { id: "Hektare", en: "Hectares" },
    baseline: { id: "0,0", en: "0.0" },
    target: { id: "50,0", en: "50.0" },
    actual: { id: "34,0", en: "34.0" },
    progressPercent: 68,
    source: {
      id: "Log Pemantauan GPS Lapangan Natural Aceh",
      en: "Natural Aceh Field GPS Monitoring Logs",
    },
    updatedAt: { id: "Nov 2026", en: "Nov 2026" },
    verificationStatus: "placeholder",
    verificationLabel: { id: "", en: "" },
    definition: {
      id: "Total luas kumulatif plot rehabilitasi mangrove yang ditanam dan diverifikasi poligonnya bersama kelompok pengelola gampong.",
      en: "Cumulative verified polygon area of community-planted mangrove rehabilitation plots.",
    },
  },
  {
    id: "ind-women-nursery",
    label: {
      id: "Kapasitas Bibit Rumah Pembibitan Perempuan",
      en: "Women-Led Nursery Seedling Capacity",
    },
    programSlug: "women-for-wetlands",
    programTitle: { id: "Women for Wetlands", en: "Women for Wetlands" },
    sdgNumbers: [5, 8, 13],
    year: "2026",
    period: { id: "2025–2026", en: "2025–2026" },
    unit: { id: "Bibit / Tahun", en: "Seedlings / Year" },
    baseline: { id: "6.000", en: "6,000" },
    target: { id: "35.000", en: "35,000" },
    actual: { id: "28.500", en: "28,500" },
    progressPercent: 81,
    source: {
      id: "Buku Catatan Rumah Bibit Kelompok",
      en: "Collective Nursery Production Logbooks",
    },
    updatedAt: { id: "Okt 2026", en: "Oct 2026" },
    verificationStatus: "placeholder",
    verificationLabel: { id: "", en: "" },
    definition: {
      id: "Jumlah bibit mangrove siap tanam yang diproduksi oleh kelompok perempuan lahan basah dalam satu siklus tahunan.",
      en: "Annual volume of plant-ready mangrove seedlings cultivated by Women for Wetlands collectives.",
    },
  },
  {
    id: "ind-eco-oyster-racks",
    label: {
      id: "Unit Rak Budidaya Eco Oyster Aktif",
      en: "Active Eco Oyster Aquaculture Rack Units",
    },
    programSlug: "eco-oyster",
    programTitle: { id: "Eco Oyster", en: "Eco Oyster" },
    sdgNumbers: [8, 12, 14],
    year: "2025",
    period: { id: "2024–2025", en: "2024–2025" },
    unit: { id: "Unit Rak", en: "Rack Units" },
    baseline: { id: "2", en: "2" },
    target: { id: "15", en: "15" },
    actual: { id: "12", en: "12" },
    progressPercent: 80,
    source: {
      id: "Laporan Program Livelihood",
      en: "Livelihood Program Report",
    },
    updatedAt: { id: "Des 2025", en: "Dec 2025" },
    verificationStatus: "placeholder",
    verificationLabel: { id: "", en: "" },
    definition: {
      id: "Jumlah unit rak gantung budidaya tiram ramah mangrove yang terpasang dan aktif dikelola kelompok pencari tiram.",
      en: "Number of mangrove-friendly suspended oyster aquaculture rack units actively managed by local harvester groups.",
    },
  },
  {
    id: "ind-seagrass-mapped",
    label: {
      id: "Luas Zona Pemetaan Indikatif Padang Lamun",
      en: "Indicative Mapped Seagrass Zone",
    },
    programSlug: "seagrass-restoration",
    programTitle: { id: "Seagrass Restoration", en: "Seagrass Restoration" },
    sdgNumbers: [12, 13, 14],
    year: "2025",
    period: { id: "2024–2025 (Pilot)", en: "2024–2025 (Pilot)" },
    unit: { id: "Hektare", en: "Hectares" },
    baseline: { id: "0,0", en: "0.0" },
    target: { id: "10,0", en: "10.0" },
    actual: { id: "8,5", en: "8.5" },
    progressPercent: 85,
    source: {
      id: "Laporan Survei Transek Pilot Lamun",
      en: "Seagrass Pilot Transect Survey Report",
    },
    updatedAt: { id: "Nov 2025", en: "Nov 2025" },
    verificationStatus: "placeholder",
    verificationLabel: { id: "", en: "" },
    definition: {
      id: "Total luas zona perairan dangkal di Sabang dan Aceh Besar yang disurvei menggunakan protokol transek kuadrat lamun.",
      en: "Total shallow coastal zone in Sabang and Aceh Besar surveyed using standardized seagrass quadrat transects.",
    },
  },
  {
    id: "ind-blue-carbon",
    label: {
      id: "Estimasi Serapan Karbon Biru Terverifikasi",
      en: "Verified Blue Carbon Sequestration Estimate",
    },
    programSlug: "mangrove-restoration",
    programTitle: { id: "Mangrove Restoration", en: "Mangrove Restoration" },
    sdgNumbers: [13, 14],
    year: "2026",
    period: { id: "Baseline 2026", en: "2026 Baseline" },
    unit: { id: "tCO2e", en: "tCO2e" },
    baseline: null,
    target: null,
    actual: null,
    progressPercent: null,
    source: {
      id: "Protokol Kolaborasi Riset Akademik",
      en: "Joint Academic Research Protocol",
    },
    updatedAt: { id: "Sedang Berjalan", en: "Ongoing" },
    verificationStatus: "collecting",
    verificationLabel: { id: "Sedang Dikumpulkan", en: "Collection Ongoing" },
    definition: {
      id: "Estimasi stok dan serapan karbon organik biomassa pada plot permanen mangrove dan lamun setelah tinjauan sejawat akademik.",
      en: "Estimated organic biomass carbon stock and sequestration across permanent plots following academic peer review.",
    },
  },
  {
    id: "ind-traceable-seafood",
    label: {
      id: "Volume Transaksi Hasil Laut Terlacak",
      en: "Verified Traceable Coastal Seafood Volume",
    },
    programSlug: "pasar-laut-aceh",
    programTitle: { id: "Pasar Laut Aceh", en: "Pasar Laut Aceh" },
    sdgNumbers: [8, 12, 14],
    year: "2024",
    period: { id: "Desain 2024–2026", en: "Design 2024–2026" },
    unit: { id: "Kilogram / Tahun", en: "Kilograms / Year" },
    baseline: null,
    target: { id: "2.500", en: "2,500" },
    actual: null,
    progressPercent: null,
    source: {
      id: "Sistem Pencatatan Pasar Laut Aceh (Direncanakan)",
      en: "Pasar Laut Aceh Tracking Ledger (Planned)",
    },
    updatedAt: { id: "Tahap Perencanaan", en: "Planning Stage" },
    verificationStatus: "collecting",
    verificationLabel: { id: "Sedang Dikumpulkan", en: "Collection Ongoing" },
    definition: {
      id: "Total volume produk laut ramah ekosistem yang diperdagangkan melalui skema ketertelusuran asal-usul Pasar Laut Aceh.",
      en: "Total volume of eco-responsible seafood traded under Pasar Laut Aceh origin-traceability protocols.",
    },
  },
];

export const IMPACT_FRAMEWORK_COPY = {
  eyebrow: {
    id: "KERANGKA PENGUKURAN DAMPAK",
    en: "IMPACT MEASUREMENT FRAMEWORK",
  },
  heading: {
    id: "Membedakan Output, Outcome, dan Impact Secara Disiplin",
    en: "Distinguishing Output, Outcome, and Impact With Rigor",
  },
  stages: [
    {
      number: "01",
      title: { id: "Output (Keluaran Langsung)", en: "Output (Direct Deliverables)" },
      description: {
        id: "Hasil langsung yang dapat dihitung segera dari kegiatan lapangan, seperti jumlah bibit ditanam, luas poligon, atau sesi pelatihan terlaksana.",
        en: "Immediate countable deliverables from field activities, such as planted seedlings, mapped hectares, or completed training sessions.",
      },
    },
    {
      number: "02",
      title: { id: "Outcome (Perubahan Jangka Menengah)", en: "Outcome (Medium-Term Change)" },
      description: {
        id: "Perubahan fungsi ekosistem atau kapasitas komunitas pasca-intervensi, seperti tingkat kelangsungan hidup mangrove ≥ 6 bulan atau adopsi standar higienis Eco Oyster.",
        en: "Observed ecological recovery or community capability shifts post-intervention, such as ≥ 6-month survival rates or sustained Eco Oyster hygiene adoption.",
      },
    },
    {
      number: "03",
      title: { id: "Impact (Dampak Jangka Panjang)", en: "Impact (Long-Term Impact)" },
      description: {
        id: "Perubahan sistemik jangka panjang pada ketangguhan garis pantai, kesehatan muara, dan kesejahteraan keluarga pesisir yang memerlukan evaluasi longitudinal.",
        en: "Long-term systemic improvements in shoreline resilience, estuarine health, and household prosperity requiring longitudinal evaluation.",
      },
    },
  ],
  doubleCountingTitle: {
    id: "Pencegahan Double Counting Penerima Manfaat",
    en: "Preventing Beneficiary Double Counting",
  },
  doubleCountingBody: {
    id: "Ketika satu kelompok masyarakat atau rumah tangga terlibat dalam lebih dari satu program (misalnya Women for Wetlands dan Eco Oyster), Natural Aceh mencatat keikutsertaan unik pada tingkat kelompok/gampong agar angka agregat lintas program tidak dihitung ganda.",
    en: "When a community collective or household participates in multiple initiatives (such as Women for Wetlands and Eco Oyster), Natural Aceh tracks unique participation at collective/village level so cross-program totals are never double counted.",
  },
};
