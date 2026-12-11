import type { LocalizedText } from "./mockData";
import type { SdgNumber } from "./programsData";

export type NewsCategoryKey =
  | "news"
  | "stories"
  | "events"
  | "media-releases";

export type ArticleWorkflowStatus =
  | "draft"
  | "in-review"
  | "approved"
  | "published"
  | "archived";

export type ConsentStatus = "approved" | "pending" | "not-cleared";

export interface NewsArticle {
  id: string;
  slug: string;
  category: NewsCategoryKey;
  status: ArticleWorkflowStatus;
  featured?: boolean;
  publishedAt: string; // ISO YYYY-MM-DD
  updatedAt?: string; // ISO YYYY-MM-DD
  eventDate?: LocalizedText;
  location: LocalizedText;
  readTime: LocalizedText;
  author: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  body: LocalizedText[];
  heroImage: string;
  altText: LocalizedText;
  caption: LocalizedText;
  photoCredit: LocalizedText;
  consentStatus: ConsentStatus;
  revisionNote?: string;
  relatedPrograms: string[];
  relatedSdgs: SdgNumber[];
}

export const NEWS_CATEGORIES: Array<{
  key: "all" | NewsCategoryKey;
  label: LocalizedText;
  accentColor: string;
}> = [
  { key: "all", label: { id: "Semua Kategori", en: "All Categories" }, accentColor: "#1B4332" },
  { key: "news", label: { id: "News", en: "News" }, accentColor: "#1D4E89" },
  {
    key: "stories",
    label: { id: "Stories of Change", en: "Stories of Change" },
    accentColor: "#FF3A21",
  },
  { key: "events", label: { id: "Events", en: "Events" }, accentColor: "#3F7E44" },
  {
    key: "media-releases",
    label: { id: "Media Releases", en: "Media Releases" },
    accentColor: "#A21942",
  },
];

export function getNewsCategoryMeta(category: NewsCategoryKey) {
  return (
    NEWS_CATEGORIES.find((c) => c.key === category) ?? NEWS_CATEGORIES[1]
  );
}

export function formatArticleDate(isoDate: string, lang: "id" | "en"): string {
  const parts = isoDate.split("-").map(Number);
  if (parts.length !== 3) return isoDate;
  const date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  return new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export const ALL_NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "art-01",
    slug: "mangrove-monitoring-aceh-besar",
    category: "news",
    status: "published",
    featured: true,
    publishedAt: "2026-11-14",
    updatedAt: "2026-11-18",
    location: { id: "Aceh Besar, Aceh", en: "Aceh Besar, Aceh" },
    readTime: { id: "4 mnt baca", en: "4 min read" },
    author: {
      id: "Tim Ekosistem Pesisir Natural Aceh",
      en: "Natural Aceh Coastal Ecosystems Team",
    },
    title: {
      id: "Pemantauan Partisipatif Sabuk Mangrove Semester II Bersama Gampong Pesisir Aceh Besar",
      en: "Participatory Semester II Mangrove Belt Monitoring With Aceh Besar Coastal Villages",
    },
    summary: {
      id: "Tim lapangan Natural Aceh bersama perwakilan gampong merampungkan pencatatan tingkat tumbuh bibit serta pemetaan zona rawan abrasi sebagai dasar rencana tanam 2027.",
      en: "Natural Aceh field staff and village stewards completed seedling survival assessments and erosion-zone mapping to guide 2027 restoration priorities.",
    },
    body: [
      {
        id: "Pemantauan pasca-tanam merupakan tahapan yang sama pentingnya dengan kegiatan penanaman itu sendiri. Pada pertengahan November 2026, tim lapangan Natural Aceh bersama delapan perwakilan kelompok pengelola mangrove gampong di Aceh Besar menyelesaikan pencatatan tingkat kelangsungan hidup (survival rate) semester kedua.",
        en: "Post-planting monitoring is every bit as decisive as planting day itself. In mid-November 2026, Natural Aceh's field staff and eight representatives from Aceh Besar village mangrove groups completed the second-semester seedling survival assessment.",
      },
      {
        id: "Kegiatan dilakukan dengan menyusuri plot rehabilitasi menggunakan metode sampling transek sederhana yang mudah diulang secara mandiri oleh warga. Selain menghitung jumlah bibit Rhizophora dan Avicennia yang bertahan melewati musim gelombang pasang, tim mencatat perubahan sedimentasi serta zona yang memerlukan penyulaman terarah.",
        en: "Field teams walked restoration plots using an approachable quadrat-sampling protocol designed for independent community repetition. Beyond counting Rhizophora and Avicennia seedlings surviving seasonal swells, stewards logged sedimentation shifts and pinpointed zones needing targeted gap-replanting.",
      },
      {
        id: "Seluruh temuan lapangan dirangkum pada tingkat wilayah administratif tanpa mempublikasikan titik koordinat sensitif guna melindungi area bibit muda. Hasil pencatatan ini akan menjadi masukan utama pada laporan dampak tahunan dan rencana rehabilitasi pesisir 2027.",
        en: "All field findings are summarized at district administrative level without exposing sensitive coordinates to safeguard young restoration plots. These records will anchor our annual impact reporting and 2027 coastal restoration planning.",
      },
    ],
    heroImage: "/images/activity-news.svg",
    altText: {
      id: "Ilustrasi dermaga kayu pemantauan pesisir dan peta jalur muara mangrove bersama kelompok masyarakat Aceh Besar.",
      en: "Illustration of a coastal monitoring timber jetty and mangrove watershed map reviewed with Aceh Besar community stewards.",
    },
    caption: {
      id: "Ilustrasi editorial pemantauan partisipatif sabuk mangrove di wilayah administratif Aceh Besar.",
      en: "Editorial visual representing participatory mangrove belt monitoring in Aceh Besar.",
    },
    photoCredit: {
      id: "Dokumentasi Editorial Natural Aceh",
      en: "Natural Aceh Editorial Visual",
    },
    consentStatus: "approved",
    relatedPrograms: ["mangrove-restoration", "seagrass-restoration"],
    relatedSdgs: [13, 14, 15],
  },
  {
    id: "art-02",
    slug: "story-women-wetlands-nursery",
    category: "stories",
    status: "published",
    publishedAt: "2026-11-02",
    location: { id: "Banda Aceh & Pesisir Timur Aceh", en: "Banda Aceh & East Coast of Aceh" },
    readTime: { id: "6 mnt baca", en: "6 min read" },
    author: {
      id: "Siti Aisyah Putri — Tim Gender & Komunitas",
      en: "Siti Aisyah Putri — Gender & Community Team",
    },
    title: {
      id: "Dari Pembibitan ke Kemandirian: Peran Perempuan Pesisir Menjaga Lahan Basah Aceh",
      en: "From Nurseries to Stewardship: How Coastal Women Safeguard Aceh's Wetlands",
    },
    summary: {
      id: "Kisah kelompok Women for Wetlands membangun pembibitan mangrove mandiri yang tidak hanya memulihkan garis pantai, tetapi juga memperluas ruang kepemimpinan perempuan desa.",
      en: "Inside the Women for Wetlands collective building community-managed nurseries that restore shorelines while expanding women's leadership across coastal villages.",
    },
    body: [
      {
        id: "Setiap pagi sebelum matahari meninggi di tepi muara Banda Aceh, para anggota kelompok Women for Wetlands memeriksa deretan polibag bibit mangrove yang mereka rawat bersama. Dua tahun lalu, kegiatan pembibitan pesisir di gampong ini masih bergantung sepenuhnya pada pasokan bibit dari luar daerah.",
        en: "Each morning before the sun climbs over the Banda Aceh estuary, members of the Women for Wetlands collective inspect rows of potted mangrove saplings they raise together. Two years ago, coastal restoration in this village relied entirely on seedlings trucked in from outside districts.",
      },
      {
        id: "Melalui pelatihan teknis pembibitan spesies asli dan pengelolaan kas kelompok yang transparan, para ibu dan kader perempuan muda kini memproduksi ribuan bibit siap tanam sekaligus aktif hadir dalam musyawarah perencanaan perlindungan pesisir tingkat gampong.",
        en: "Through hands-on native nursery training and transparent cooperative bookkeeping, coastal mothers and young women leaders now cultivate thousands of plant-ready saplings while actively shaping village coastal protection meetings.",
      },
      {
        id: "Bagi kelompok ini, keberhasilan tidak semata diukur dari jumlah bibit yang keluar dari rumah pembibitan, melainkan dari rasa memiliki bahwa lahan basah yang sehat adalah warisan penting bagi generasi pesisir berikutnya.",
        en: "For the collective, success is measured not only by seedlings leaving the nursery benches, but by a shared conviction that healthy wetlands safeguard the future of the next coastal generation.",
      },
    ],
    heroImage: "/images/activity-story.svg",
    altText: {
      id: "Ilustrasi bibit mangrove hijau yang dijaga oleh tangan komunitas pesisir dalam cahaya pagi hangat.",
      en: "Editorial illustration of a vibrant green mangrove seedling cradled by coastal community hands in warm morning light.",
    },
    caption: {
      id: "Ilustrasi cerita perubahan kelompok perempuan pengelola rumah pembibitan lahan basah Aceh.",
      en: "Editorial illustration accompanying our Story of Change on Aceh's women-led coastal wetland nurseries.",
    },
    photoCredit: {
      id: "Ilustrasi Editorial Natural Aceh (Status Consent Narasumber: Approved)",
      en: "Natural Aceh Editorial Visual (Subject Informed Consent: Approved)",
    },
    consentStatus: "approved",
    relatedPrograms: ["women-for-wetlands", "mangrove-restoration"],
    relatedSdgs: [5, 8, 13],
  },
  {
    id: "art-03",
    slug: "aceh-sdgs-coastal-dialogue",
    category: "events",
    status: "published",
    publishedAt: "2026-10-21",
    eventDate: {
      id: "12 Desember 2026 · 09.00–15.30 WIB",
      en: "12 December 2026 · 09:00–15:30 WIB",
    },
    location: { id: "Kota Banda Aceh", en: "Banda Aceh City" },
    readTime: { id: "3 mnt baca", en: "3 min read" },
    author: {
      id: "Sekretariat Kemitraan Natural Aceh",
      en: "Natural Aceh Partnerships Secretariat",
    },
    title: {
      id: "Forum Kolaborasi Pesisir Aceh: Menyelaraskan Indikator Konservasi Lokal dengan Target SDGs",
      en: "Aceh Coastal Collaboration Forum: Aligning Local Conservation Indicators With SDGs Targets",
    },
    summary: {
      id: "Pertemuan lintas pihak bersama akademisi, kelompok nelayan, dan mitra pembangunan untuk merumuskan standar dokumentasi dampak pesisir yang terbuka dan akuntabel.",
      en: "A multi-stakeholder dialogue convening researchers, fisher collectives, and development partners to co-design open, accountable coastal impact standards.",
    },
    body: [
      {
        id: "Natural Aceh mengundang perwakilan gampong pesisir, peneliti kelautan, pemerintah daerah, dan mitra filantropi untuk bergabung dalam Forum Kolaborasi Pesisir Aceh 2026 di Kota Banda Aceh.",
        en: "Natural Aceh invites coastal village representatives, marine researchers, local government agencies, and philanthropic partners to convene at the 2026 Aceh Coastal Collaboration Forum in Banda Aceh City.",
      },
      {
        id: "Agenda utama meliputi diskusi terbuka mengenai pemetaan 6 SDGs prioritas (SDG 5, 8, 12, 13, 14, dan 15), penerapan prinsip Evidence Before Claims pada indikator lapangan, serta penjajakan kemitraan riset karbon biru untuk tahun 2027.",
        en: "Key agenda items include open review of our 6 candidate priority SDGs (5, 8, 12, 13, 14, and 15), applying Evidence Before Claims standards to field metrics, and scoping 2027 blue-carbon research collaborations.",
      },
      {
        id: "Pendaftaran peserta dari unsur komunitas, kampus, dan mitra organisasi dibuka melalui formulir kontak resmi dengan memilih kategori Kemitraan Program atau Kolaborasi Riset.",
        en: "Registration for community representatives, universities, and institutional partners is open via our official Contact page by selecting Program Partnership or Research Collaboration.",
      },
    ],
    heroImage: "/images/activity-event.svg",
    altText: {
      id: "Ilustrasi balai diskusi pesisir Aceh dengan diagram kolaborasi 6 simpul warna SDGs prioritas.",
      en: "Editorial illustration of an open-air Aceh coastal pavilion framing a 6-node priority SDGs collaboration circle.",
    },
    caption: {
      id: "Agenda diskusi terbuka kolaborasi pesisir dan penyelarasan indikator SDGs Aceh.",
      en: "Open coastal collaboration dialogue on aligning Aceh field indicators with UN SDGs targets.",
    },
    photoCredit: {
      id: "Ilustrasi Editorial Natural Aceh",
      en: "Natural Aceh Editorial Visual",
    },
    consentStatus: "approved",
    relatedPrograms: ["pasar-laut-aceh", "eco-oyster"],
    relatedSdgs: [14, 15, 13],
  },
  {
    id: "art-04",
    slug: "eco-oyster-harvest-hygiene-story",
    category: "stories",
    status: "published",
    publishedAt: "2026-10-08",
    updatedAt: "2026-10-12",
    location: { id: "Banda Aceh & Aceh Besar", en: "Banda Aceh & Aceh Besar" },
    readTime: { id: "5 mnt baca", en: "5 min read" },
    author: {
      id: "Tim Penghidupan Berkelanjutan Natural Aceh",
      en: "Natural Aceh Sustainable Livelihoods Team",
    },
    title: {
      id: "Merawat Akar Mangrove Sambil Meningkatkan Mutu Panen: Catatan dari Kelompok Eco Oyster",
      en: "Protecting Mangrove Roots While Raising Harvest Quality: Notes From Eco Oyster Farmers",
    },
    summary: {
      id: "Bagaimana peralihan ke rak budidaya gantung membantu kelompok pencari tiram bekerja lebih aman sekaligus mengurangi kerusakan akar mangrove muda di muara.",
      en: "How shifting to suspended bamboo aquaculture racks helps coastal oyster harvesters work more safely while sparing young estuarine mangrove roots.",
    },
    body: [
      {
        id: "Selama puluhan tahun, mencari tiram di perairan muara berarti mengarungi lumpur dalam dan mencongkel tiram langsung dari akar mangrove. Metode ini kerap melukai tangan pekerja sekaligus mematahkan tunas akar muda yang menopang garis pantai.",
        en: "For decades, harvesting wild oysters in tidal creeks meant wading through deep silt and prying shells straight off mangrove roots—an arduous task that bruised harvesters' hands and damaged young prop roots stabilizing the shoreline.",
      },
      {
        id: "Melalui uji coba rak gantung Eco Oyster di Banda Aceh dan Aceh Besar, kelompok binaan dapat memanen tiram pada ketinggian kerja yang lebih aman, memudahkan pembersihan pasca-panen, dan menjaga kejernihan aliran air di sekitar sabuk mangrove.",
        en: "Through suspended Eco Oyster pilot racks in Banda Aceh and Aceh Besar, community groups can now harvest at safer heights, streamline post-harvest washing, and keep tidal water circulating cleanly around surrounding mangroves.",
      },
    ],
    heroImage: "/images/program-eco-oyster.svg",
    altText: {
      id: "Ilustrasi rak gantung budidaya Eco Oyster di perairan muara jernih dikelilingi ekosistem mangrove.",
      en: "Editorial illustration of suspended Eco Oyster cultivation racks in clear estuarine water bordered by mangroves.",
    },
    caption: {
      id: "Ilustrasi sistem rak gantung Eco Oyster yang ramah terhadap akar mangrove muda.",
      en: "Illustration of mangrove-safe suspended Eco Oyster cultivation racks.",
    },
    photoCredit: {
      id: "Ilustrasi Editorial Natural Aceh (Status Consent Narasumber: Approved)",
      en: "Natural Aceh Editorial Visual (Subject Informed Consent: Approved)",
    },
    consentStatus: "approved",
    relatedPrograms: ["eco-oyster", "pasar-laut-aceh"],
    relatedSdgs: [8, 12, 14],
  },
  {
    id: "art-05",
    slug: "media-release-sdgs-platform-launch",
    category: "media-releases",
    status: "published",
    publishedAt: "2026-09-28",
    location: { id: "Kota Banda Aceh", en: "Banda Aceh City" },
    readTime: { id: "3 mnt baca", en: "3 min read" },
    author: {
      id: "Humas & Komunikasi Publik Natural Aceh",
      en: "Natural Aceh Public Communications",
    },
    title: {
      id: "Siaran Pers: Natural Aceh Perkenalkan Kerangka Platform Dampak SDGs Berbasis Bukti",
      en: "Media Release: Natural Aceh Introduces Evidence-Based SDGs Impact Platform Framework",
    },
    summary: {
      id: "Natural Aceh mengumumkan inisiatif transformasi digital untuk menyajikan pemetaan target SDGs, definisi indikator, dan laporan publik secara transparan bagi donor dan masyarakat.",
      en: "Natural Aceh announces its digital transformation initiative delivering transparent SDGs target mapping, operational indicator definitions, and public reporting.",
    },
    body: [
      {
        id: "BANDA ACEH — Natural Aceh memperkenalkan kerangka transformasi website dan platform pelaporan dampak SDGs yang dirancang dengan prinsip Evidence Before Claims. Platform ini mengutamakan keterbukaan metodologi, status verifikasi data, serta perlindungan privasi komunitas.",
        en: "BANDA ACEH — Natural Aceh introduces its transformed website and SDGs impact platform framework anchored by Evidence Before Claims. The platform prioritizes methodological openness, explicit data verification status, and community privacy safeguards.",
      },
      {
        id: "Melalui standar baru ini, setiap angka capaian yang dipublikasikan wajib menyertakan satuan, periode pencatatan, dan sumber data. Indikator yang belum memiliki data lapangan tervalidasi akan secara jujur ditampilkan sebagai 'Data belum tersedia' tanpa pembulatan atau klaim sepihak.",
        en: "Under this standard, every published metric must declare its unit, reporting period, and source. Indicators lacking validated field data are transparently displayed as 'Data not yet available' rather than zeroed or estimated.",
      },
      {
        id: "Rekan media yang membutuhkan keterangan lanjutan, materi latar belakang program, atau wawancara narasumber dapat menghubungi tim komunikasi melalui halaman Kontak dengan memilih kategori Permintaan Media.",
        en: "Journalists requesting background dossiers, program briefings, or spokesperson interviews may contact our communications desk via the Contact page under Media Inquiry.",
      },
    ],
    heroImage: "/images/hero-mangrove-aceh.svg",
    altText: {
      id: "Ilustrasi lanskap pesisir mangrove Aceh pada pagi hari sebagai identitas visual Natural Aceh.",
      en: "Editorial landscape illustration of Aceh's coastal mangrove estuary at sunrise representing Natural Aceh.",
    },
    caption: {
      id: "Identitas visual lanskap pesisir Aceh untuk rilis publik kerangka platform dampak SDGs.",
      en: "Coastal Aceh landscape visual accompanying the public SDGs Impact Platform release.",
    },
    photoCredit: {
      id: "Komunikasi Publik Natural Aceh",
      en: "Natural Aceh Public Communications",
    },
    consentStatus: "approved",
    relatedPrograms: ["mangrove-restoration", "women-for-wetlands"],
    relatedSdgs: [13, 14, 5],
  },
  {
    id: "art-06",
    slug: "seagrass-community-outreach-sabang",
    category: "events",
    status: "published",
    publishedAt: "2026-09-10",
    eventDate: {
      id: "18 Januari 2027 · 08.30–12.30 WIB",
      en: "18 January 2027 · 08:30–12:30 WIB",
    },
    location: { id: "Kota Sabang (Pulau Weh)", en: "Sabang City (Weh Island)" },
    readTime: { id: "4 mnt baca", en: "4 min read" },
    author: {
      id: "Tim Ekosistem Pesisir Natural Aceh",
      en: "Natural Aceh Coastal Ecosystems Team",
    },
    title: {
      id: "Lokakarya Pesisir Sabang: Praktik Tambat Perahu Ramah Padang Lamun Bersama Nelayan Lokal",
      en: "Sabang Coastal Workshop: Seagrass-Friendly Boat Anchoring With Local Fishers",
    },
    summary: {
      id: "Sesi berbagi temuan fase pilot padang lamun 2024–2025 sekaligus menyepakati panduan praktis perlindungan habitat lamun bersama operator perahu di Sabang.",
      en: "Sharing 2024–2025 seagrass pilot findings while co-developing practical seagrass-protection anchoring guidelines with Sabang boat operators.",
    },
    body: [
      {
        id: "Sebagai tindak lanjut dari fase pilot pemetaan padang lamun di Sabang dan Aceh Besar, Natural Aceh bersama Kelompok Pemuda Bahari Sabang menggelar lokakarya terbuka bagi nelayan pesisir dan pengelola perahu wisata skala kecil.",
        en: "Building on our Sabang and Aceh Besar seagrass mapping pilot, Natural Aceh and Sabang marine youth partners are hosting an open workshop for nearshore fishers and small-scale boat operators.",
      },
      {
        id: "Peserta akan meninjau peta indikatif padang lamun pada tingkat zona umum serta mendiskusikan langkah sederhana menghindari gesekan jangkar di perairan dangkal yang menjadi tempat tumbuh ikan muda.",
        en: "Participants will review general seagrass zone summaries and discuss practical anchoring habits that prevent anchor scarring in shallow juvenile fish nurseries.",
      },
    ],
    heroImage: "/images/program-seagrass.svg",
    altText: {
      id: "Ilustrasi padang lamun hijau di perairan jernih dangkal Sabang dan Aceh Besar.",
      en: "Editorial illustration of shallow coastal seagrass meadows off Sabang and Aceh Besar.",
    },
    caption: {
      id: "Ilustrasi ekosistem padang lamun yang menjadi fokus lokakarya pesisir di Sabang.",
      en: "Illustration of nearshore seagrass habitats highlighted in the Sabang coastal workshop.",
    },
    photoCredit: {
      id: "Ilustrasi Editorial Natural Aceh",
      en: "Natural Aceh Editorial Visual",
    },
    consentStatus: "approved",
    relatedPrograms: ["seagrass-restoration"],
    relatedSdgs: [14, 13, 12],
  },
  // Sample Draft item (kept strictly hidden from public /news & /news/[slug]; ready for Prompt 05 Admin CRUD!)
  {
    id: "art-07-draft",
    slug: "draft-pasar-laut-scoping-notes",
    category: "news",
    status: "draft",
    publishedAt: "2026-11-28",
    location: { id: "Pesisir Timur Aceh", en: "East Coast of Aceh" },
    readTime: { id: "3 mnt baca", en: "3 min read" },
    author: {
      id: "Tim Ekonomi Biru Natural Aceh",
      en: "Natural Aceh Blue Economy Team",
    },
    title: {
      id: "[Draft Internal] Catatan Awal Pemetaan Rantai Pasok Pasar Laut Aceh",
      en: "[Internal Draft] Initial Pasar Laut Aceh Supply Chain Scoping Notes",
    },
    summary: {
      id: "Draf internal menunggu peninjauan tim program dan verifikasi consent sebelum dipublikasikan.",
      en: "Internal draft awaiting program team review and consent verification prior to publication.",
    },
    body: [
      {
        id: "Dokumen draf internal untuk pengujian alur kerja editorial.",
        en: "Internal draft entry reserved for editorial workflow testing.",
      },
    ],
    heroImage: "/images/program-pasar-laut.svg",
    altText: {
      id: "Ilustrasi draf Pasar Laut Aceh.",
      en: "Draft Pasar Laut Aceh illustration.",
    },
    caption: { id: "Draft internal.", en: "Internal draft." },
    photoCredit: { id: "Natural Aceh", en: "Natural Aceh" },
    consentStatus: "pending",
    relatedPrograms: ["pasar-laut-aceh"],
    relatedSdgs: [8, 12, 14],
  },
];

// Public-only filtered list strictly showing Published content
export const PUBLISHED_NEWS_ARTICLES = ALL_NEWS_ARTICLES.filter(
  (article) => article.status === "published"
);

export function getPublishedArticleBySlug(slug: string): NewsArticle | undefined {
  return PUBLISHED_NEWS_ARTICLES.find((article) => article.slug === slug);
}
