import type { LocalizedText } from "./mockData";

export interface ApproachPillar {
  number: string;
  tag: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
}

export interface TimelineMilestone {
  year: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface GeographicRegion {
  id: string;
  name: LocalizedText;
  focus: LocalizedText;
  note: LocalizedText;
}

export interface TeamMember {
  id: string;
  name: string;
  role: LocalizedText;
  bio: LocalizedText;
  photo: string;
  photoAlt: LocalizedText;
  consentStatus: LocalizedText;
}

export interface GovernancePolicy {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  status: LocalizedText;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export const ABOUT_PAGE_DATA = {
  breadcrumbCurrent: { id: "Tentang Kami", en: "About Us" },
  eyebrow: {
    id: "TENTANG KAMI • NATURAL ACEH",
    en: "ABOUT US • NATURAL ACEH",
  },
  title: {
    id: "AKSI LOKAL UNTUK ALAM, MANUSIA, DAN DAMPAK SDGS.",
    en: "LOCAL ACTION FOR NATURE, PEOPLE, AND SDGS IMPACT.",
  },
  mandate: {
    id: "Natural Aceh adalah organisasi konservasi lingkungan dan pemberdayaan komunitas pesisir yang bekerja bersama masyarakat gampong, perempuan lahan basah, akademisi, dan mitra lintas sektor di Aceh untuk memulihkan ekosistem pesisir secara berbasis bukti.",
    en: "Natural Aceh is an environmental conservation and coastal community empowerment organization collaborating with villages, women wetland stewards, researchers, and cross-sector partners in Aceh to restore coastal ecosystems with verifiable evidence.",
  },
  draftNotice: {
    id: "Catatan: Profil organisasi, lini masa, tim, dan dokumen tata kelola di bawah ini adalah struktur konten contoh yang menunggu validasi final internal Natural Aceh.",
    en: "Note: The organizational profile, timeline, team entries, and governance notes below are sample structured drafts awaiting final internal validation by Natural Aceh.",
  },
  visionMissionHeading: {
    id: "Visi, Misi & Nilai Organisasi",
    en: "Vision, Mission & Core Values",
  },
  visionLabel: { id: "Visi", en: "Vision" },
  visionText: {
    id: "Terwujudnya ekosistem pesisir dan lahan basah Aceh yang pulih, tangguh terhadap perubahan iklim, serta menopang penghidupan masyarakat yang adil dan berkelanjutan.",
    en: "Restored, climate-resilient coastal and wetland ecosystems across Aceh that sustain equitable and thriving community livelihoods.",
  },
  missionLabel: { id: "Misi", en: "Mission" },
  missions: [
    {
      id: "Memulihkan ekosistem mangrove, padang lamun, dan lahan basah pesisir bersama komunitas lokal melalui pendekatan ekologis yang tepat tapak.",
      en: "Restore mangrove forests, seagrass meadows, and coastal wetlands with local communities through site-appropriate ecological practices.",
    },
    {
      id: "Memperkuat kepemimpinan perempuan pesisir dan unit usaha biru ramah ekosistem agar manfaat konservasi dirasakan langsung oleh keluarga desa.",
      en: "Strengthen coastal women's leadership and nature-positive blue enterprises so conservation benefits reach village households directly.",
    },
    {
      id: "Menyajikan pelaporan kontribusi SDGs secara terbuka dengan prinsip Evidence Before Claims—berbasis definisi indikator, metodologi, dan bukti lapangan.",
      en: "Deliver transparent SDGs contribution reporting grounded in Evidence Before Claims—backed by operational definitions, methodology, and field evidence.",
    },
  ] as LocalizedText[],
  valuesLabel: { id: "Nilai Kerja", en: "Core Values" },
  values: [
    {
      title: { id: "Berbasis Bukti", en: "Evidence First" },
      detail: {
        id: "Tidak ada klaim dampak tanpa definisi, sumber data, dan status verifikasi yang jelas.",
        en: "No impact claims without transparent definitions, data sources, and verification status.",
      },
    },
    {
      title: { id: "Kepemimpinan Lokal", en: "Local Stewardship" },
      detail: {
        id: "Masyarakat gampong dan perempuan pesisir menjadi penentu arah, bukan sekadar penerima manfaat.",
        en: "Coastal villages and women stewards lead decisions rather than acting as passive recipients.",
      },
    },
    {
      title: { id: "Etika & Persetujuan", en: "Ethics & Consent" },
      detail: {
        id: "Menghormati privasi komunitas, persetujuan dokumentasi (consent), serta perlindungan lokasi ekologis sensitif.",
        en: "Upholding community privacy, informed media consent, and protection of ecologically sensitive sites.",
      },
    },
    {
      title: { id: "Kolaborasi Terbuka", en: "Open Collaboration" },
      detail: {
        id: "Menjembatani pengetahuan lokal, riset universitas, pemerintah daerah, dan mitra pembangunan.",
        en: "Bridging local knowledge, university research, local government, and development partners.",
      },
    },
  ],
  approachHeading: {
    id: "Empat Pilar Pendekatan Kerja",
    en: "Four Work Approach Pillars",
  },
  approachPillars: [
    {
      number: "01",
      tag: { id: "COMMUNITY-CENTERED", en: "COMMUNITY-CENTERED" },
      title: {
        id: "Berpusat pada Masyarakat",
        en: "Community-Centered Stewardship",
      },
      description: {
        id: "Setiap program dirancang secara partisipatif bersama perangkat gampong, nelayan, perempuan pesisir, dan pemuda agar kepemilikan jangka panjang tumbuh dari dalam desa.",
        en: "Every program is co-designed with village institutions, fishers, coastal women, and youth so long-term ownership takes root from within each village.",
      },
    },
    {
      number: "02",
      tag: { id: "EVIDENCE-LED", en: "EVIDENCE-LED" },
      title: {
        id: "Berbasis Bukti & Metodologi",
        en: "Evidence-Led Monitoring",
      },
      description: {
        id: "Pencatatan lapangan mencakup pemantauan tingkat tumbuh pasca-tanam, audit sosial-ekonomi, dan transparansi status data termasuk indikator yang masih dikumpulkan.",
        en: "Field tracking pairs post-planting survival monitoring with socio-economic audits and transparent reporting of indicators still under collection.",
      },
    },
    {
      number: "03",
      tag: { id: "ECOSYSTEM RESTORATION", en: "ECOSYSTEM RESTORATION" },
      title: {
        id: "Pemulihan Ekosistem Terpadu",
        en: "Integrated Ecosystem Restoration",
      },
      description: {
        id: "Mengembalikan fungsi alami sabuk mangrove, muara, dan padang lamun dengan memperhatikan hidrologi pasang surut dan kesesuaian spesies asli Aceh.",
        en: "Restoring natural functions across mangrove belts, estuaries, and seagrass beds with attention to tidal hydrology and native Aceh species.",
      },
    },
    {
      number: "04",
      tag: { id: "LOCAL-TO-GLOBAL SDGS", en: "LOCAL-TO-GLOBAL SDGS" },
      title: {
        id: "Aksi Lokal ke Target SDGs Global",
        en: "Local Action to Global SDGs Targets",
      },
      description: {
        id: "Menerjemahkan capaian di tingkat gampong ke dalam pemetaan target SDGs (5, 8, 12, 13, 14, 15) yang terklasifikasi jelas antara kontribusi langsung, tidak langsung, dan keselarasan strategis.",
        en: "Translating village-level progress into structured SDGs target mapping (5, 8, 12, 13, 14, 15) clearly classified across direct, indirect, and strategic alignment.",
      },
    },
  ] as ApproachPillar[],
  historyHeading: {
    id: "Perjalanan Singkat & Cakupan Geografis",
    en: "Brief History & Geographic Scope",
  },
  timelineLabel: {
    id: "Lini Masa Perjalanan",
    en: "Organizational Timeline",
  },
  timeline: [
    {
      year: "2019",
      title: {
        id: "Inisiatif Konservasi Pesisir Berbasis Pemuda & Gampong",
        en: "Youth & Village Coastal Conservation Beginnings",
      },
      description: {
        id: "Dimulai dari kolaborasi relawan lingkungan dan masyarakat pesisir Banda Aceh untuk merawat kembali area mangrove yang terdampak abrasi.",
        en: "Started as a grassroots collaboration between environmental volunteers and Banda Aceh coastal residents rehabilitating eroding mangrove strips.",
      },
    },
    {
      year: "2021",
      title: {
        id: "Perluasan Pembibitan & Keterlibatan Perempuan Lahan Basah",
        en: "Nursery Expansion & Women for Wetlands Leadership",
      },
      description: {
        id: "Pembentukan kelompok pembibitan berbasis perempuan pesisir dan integrasi pendekatan ekonomi biru ramah mangrove bersama warga Aceh Besar.",
        en: "Established women-led coastal mangrove nurseries and integrated mangrove-friendly blue livelihood pilots with Aceh Besar communities.",
      },
    },
    {
      year: "2024",
      title: {
        id: "Penguatan Riset Ekosistem Lamun & Ekonomi Pesisir",
        en: "Seagrass Piloting & Sustainable Coastal Enterprise",
      },
      description: {
        id: "Memulai uji pemetaan padang lamun, pendampingan budidaya Eco Oyster, serta perancangan ekosistem pemasaran hasil laut berkelanjutan.",
        en: "Launched seagrass meadow mapping pilots, Eco Oyster facilitation, and design of traceable sustainable coastal seafood market links.",
      },
    },
    {
      year: "2026",
      title: {
        id: "Transformasi Platform Dampak SDGs Berbasis Bukti",
        en: "Evidence-Based SDGs Impact Platform Transformation",
      },
      description: {
        id: "Membangun standar dokumentasi dampak dan keterbukaan informasi publik yang menghubungkan aksi lokal Aceh dengan kerangka SDGs global.",
        en: "Establishing open impact documentation standards linking local coastal restoration in Aceh directly to global SDGs frameworks.",
      },
    },
  ] as TimelineMilestone[],
  geographyLabel: {
    id: "Cakupan Wilayah Administratif",
    en: "Administrative Geographic Scope",
  },
  geographyDisclaimer: {
    id: "Demi keamanan ekologis dan privasi masyarakat, seluruh lokasi ditampilkan pada tingkat wilayah administratif kabupaten/kota (tanpa koordinat GPS sensitif).",
    en: "To safeguard sensitive habitats and community privacy, all work areas are presented at district/municipality administrative level without sensitive GPS coordinates.",
  },
  regions: [
    {
      id: "banda-aceh",
      name: { id: "Kota Banda Aceh", en: "Banda Aceh City" },
      focus: {
        id: "Mangrove muara, Women for Wetlands, Eco Oyster, & Pasar Laut Aceh",
        en: "Estuarine mangroves, Women for Wetlands, Eco Oyster & Pasar Laut Aceh",
      },
      note: {
        id: "Wilayah pesisir perkotaan dan sekretariat koordinasi lintas mitra.",
        en: "Urban coastal zone and multi-stakeholder coordination hub.",
      },
    },
    {
      id: "aceh-besar",
      name: { id: "Kabupaten Aceh Besar", en: "Aceh Besar District" },
      focus: {
        id: "Rehabilitasi sabuk mangrove, budidaya Eco Oyster, & uji padang lamun",
        en: "Mangrove greenbelt rehabilitation, Eco Oyster & seagrass pilots",
      },
      note: {
        id: "Koridor pesisir utara dan barat dengan ketergantungan tinggi pada ekosistem muara.",
        en: "Northern and western coastal corridors closely tied to estuarine health.",
      },
    },
    {
      id: "pesisir-timur",
      name: { id: "Pesisir Timur Aceh (Pidie & Sekitarnya)", en: "East Coast of Aceh (Pidie & Surrounding)" },
      focus: {
        id: "Penguatan kelompok perempuan lahan basah & rantai nilai perikanan lestari",
        en: "Women wetland collectives & sustainable coastal fisheries value chains",
      },
      note: {
        id: "Kawasan tambak-mangrove dan sentra pendaratan nelayan skala kecil.",
        en: "Silvofishery zones and small-scale artisanal landing communities.",
      },
    },
    {
      id: "sabang",
      name: { id: "Kota Sabang (Pulau Weh)", en: "Sabang City (Weh Island)" },
      focus: {
        id: "Pemetaan partisipatif & edukasi perlindungan padang lamun",
        en: "Participatory mapping & seagrass protection outreach",
      },
      note: {
        id: "Ekosistem pesisir kepulauan dengan keanekaragaman hayati laut tinggi.",
        en: "Island coastal waters supporting rich nearshore marine biodiversity.",
      },
    },
  ] as GeographicRegion[],
  teamHeading: {
    id: "Tim & Tata Kelola",
    en: "Team & Governance",
  },
  teamIntro: {
    id: "Seluruh profil tim publik hanya menampilkan informasi yang telah mendapat persetujuan (Approved) tanpa data pribadi sensitif.",
    en: "Public team profiles display only approved organizational roles and imagery without exposing sensitive personal contact data.",
  },
  teamMembers: [
    {
      id: "member-1",
      name: "Cut Nadia Rahma",
      role: {
        id: "Direktur Eksekutif",
        en: "Executive Director",
      },
      bio: {
        id: "Memimpin strategi konservasi pesisir berbasis komunitas dan kemitraan lintas sektor Natural Aceh bersama pemerintah gampong serta jejaring filantropi.",
        en: "Leads community-based coastal conservation strategy and cross-sector partnerships alongside village institutions and philanthropic partners.",
      },
      photo: "/images/team-2.svg",
      photoAlt: {
        id: "Ilustrasi potret profil disetujui untuk Direktur Eksekutif Natural Aceh.",
        en: "Approved portrait illustration for the Executive Director of Natural Aceh.",
      },
      consentStatus: { id: "Foto: Approved", en: "Photo: Approved" },
    },
    {
      id: "member-2",
      name: "Teuku Rizal Maulana",
      role: {
        id: "Manajer Program Ekosistem Pesisir",
        en: "Coastal Ecosystem Program Manager",
      },
      bio: {
        id: "Mengoordinasikan rehabilitasi mangrove, survei kesesuaian tapak hidrologi, dan pemetaan partisipatif padang lamun di pesisir Aceh.",
        en: "Coordinates mangrove rehabilitation, tidal hydrology site assessments, and participatory seagrass mapping across Aceh's coastline.",
      },
      photo: "/images/team-1.svg",
      photoAlt: {
        id: "Ilustrasi potret profil disetujui untuk Manajer Program Ekosistem Pesisir Natural Aceh.",
        en: "Approved portrait illustration for the Coastal Ecosystem Program Manager.",
      },
      consentStatus: { id: "Foto: Approved", en: "Photo: Approved" },
    },
    {
      id: "member-3",
      name: "Siti Aisyah Putri",
      role: {
        id: "Koordinator Gender & Penghidupan Berkelanjutan",
        en: "Gender & Sustainable Livelihoods Lead",
      },
      bio: {
        id: "Mendampingi kelompok Women for Wetlands, unit usaha Eco Oyster, dan penguatan kapasitas tata kelola ekonomi kolektif perempuan desa.",
        en: "Facilitates Women for Wetlands groups, Eco Oyster enterprises, and village-level women's collective economic governance.",
      },
      photo: "/images/team-4.svg",
      photoAlt: {
        id: "Ilustrasi potret profil disetujui untuk Koordinator Gender dan Penghidupan Berkelanjutan Natural Aceh.",
        en: "Approved portrait illustration for the Gender & Sustainable Livelihoods Lead.",
      },
      consentStatus: { id: "Foto: Approved", en: "Photo: Approved" },
    },
    {
      id: "member-4",
      name: "Fajar Hidayatullah",
      role: {
        id: "Spesialis Monitoring, Evaluasi & SDGs",
        en: "Monitoring, Evaluation & SDGs Specialist",
      },
      bio: {
        id: "Menjaga penerapan prinsip Evidence Before Claims, validasi metadata indikator dampak, serta pemetaan bukti target SDGs.",
        en: "Oversees the Evidence Before Claims protocol, indicator metadata validation, and target-level SDGs evidence mapping.",
      },
      photo: "/images/team-3.svg",
      photoAlt: {
        id: "Ilustrasi potret profil disetujui untuk Spesialis Monitoring, Evaluasi, dan SDGs Natural Aceh.",
        en: "Approved portrait illustration for the Monitoring, Evaluation & SDGs Specialist.",
      },
      consentStatus: { id: "Foto: Approved", en: "Photo: Approved" },
    },
  ] as TeamMember[],
  governanceHeading: {
    id: "Tata Kelola & Kebijakan Organisasi",
    en: "Governance & Organizational Policies",
  },
  governanceLegalNote: {
    id: "Catatan Validasi: Ringkasan kebijakan dan referensi dokumen legalitas final (akta pendirian, SK badan hukum, dan laporan audit) sedang dalam tahap verifikasi internal Natural Aceh sebelum tautan unduhan resmi dipublikasikan.",
    en: "Validation Notice: Policy summaries and final legal registration references (deed of establishment, ministry decree, and audit filings) are awaiting final internal validation by Natural Aceh before official downloads are published.",
  },
  policies: [
    {
      id: "safeguarding",
      title: {
        id: "Kebijakan Safeguarding & Perlindungan Komunitas",
        en: "Safeguarding & Community Protection Policy",
      },
      summary: {
        id: "Menjamin seluruh kegiatan lapangan menerapkan prinsip tidak merugikan (do no harm), keselamatan peserta, serta mekanisme umpan balik yang aman bagi masyarakat.",
        en: "Ensures all field operations uphold do-no-harm principles, participant safety, and safe community feedback channels.",
      },
      status: { id: "Menunggu Validasi Final", en: "Awaiting Final Validation" },
    },
    {
      id: "privacy-consent",
      title: {
        id: "Privasi Komunitas & Persetujuan Media (Consent)",
        en: "Community Privacy & Media Consent Protocol",
      },
      summary: {
        id: "Setiap foto, kutipan cerita perubahan, dan penyebutan mitra wajib melalui persetujuan tertulis/tercatat serta menghindari publikasi koordinat lokasi rentan.",
        en: "Every photograph, community quote, and partner mention requires recorded informed consent while omitting sensitive site coordinates.",
      },
      status: { id: "Menunggu Validasi Final", en: "Awaiting Final Validation" },
    },
    {
      id: "transparency",
      title: {
        id: "Transparansi Data & Akuntabilitas Bukti",
        en: "Data Transparency & Evidence Accountability",
      },
      summary: {
        id: "Setiap angka dampak wajib menampilkan definisi, periode, sumber data, dan status verifikasi. Indikator tanpa data terverifikasi ditampilkan sebagai 'Data belum tersedia'.",
        en: "Every published impact figure includes operational definitions, period, source, and verification status. Unverified metrics are shown as 'Data not yet available'.",
      },
      status: { id: "Aktif di Platform v1", en: "Active in Platform v1" },
    },
  ] as GovernancePolicy[],
  faqHeading: {
    id: "Pertanyaan yang Sering Diajukan (FAQ)",
    en: "Frequently Asked Questions (FAQ)",
  },
  faqSubtitle: {
    id: "Jawaban ringkas mengenai pendekatan kerja, transparansi data, dan peluang kolaborasi bersama Natural Aceh.",
    en: "Concise answers regarding our conservation approach, data transparency standards, and collaboration pathways.",
  },
  faqs: [
    {
      id: "faq-1",
      question: {
        id: "Bagaimana Natural Aceh memastikan klaim dampak program dapat dipertanggungjawabkan?",
        en: "How does Natural Aceh ensure program impact claims are accountable?",
      },
      answer: {
        id: "Kami menerapkan prinsip Evidence Before Claims. Setiap indikator pada website wajib memuat definisi indikator, satuan, periode pencatatan, sumber data, dan status verifikasi. Jika suatu indikator masih dalam tahap pengumpulan baseline, kami menampilkannya sebagai 'Data belum tersedia'—bukan angka 0 atau perkiraan tanpa dasar.",
        en: "We apply an Evidence Before Claims standard. Every indicator displayed on the platform carries an operational definition, unit, reporting period, data source, and verification status. When an indicator is still undergoing baseline collection, we explicitly display 'Data not yet available' rather than 0 or unverified estimates.",
      },
    },
    {
      id: "faq-2",
      question: {
        id: "Mengapa pemetaan SDGs Natural Aceh menyertakan nomor target spesifik dan klasifikasi kontribusi?",
        en: "Why does Natural Aceh's SDGs mapping include specific target numbers and contribution classifications?",
      },
      answer: {
        id: "Menempelkan ikon SDGs saja tidak menjelaskan kontribusi nyata sebuah program. Karena itu kami memetakan relasi hingga tingkat target (misalnya Target 14.2 atau Target 5.5) dengan membedakan Direct Contribution, Indirect Contribution, dan Strategic Alignment beserta penjelasan alasan dan bukti pendukungnya.",
        en: "Displaying SDG logos alone does not explain real-world contribution. We map each program to specific targets (such as Target 14.2 or Target 5.5), distinguishing between Direct Contribution, Indirect Contribution, and Strategic Alignment alongside clear rationale and supporting evidence.",
      },
    },
    {
      id: "faq-3",
      question: {
        id: "Mengapa lokasi program hanya menampilkan wilayah administratif kabupaten/kota?",
        en: "Why do program pages display district or municipality names instead of exact GPS coordinates?",
      },
      answer: {
        id: "Untuk melindungi habitat pesisir yang rentan (seperti pembibitan muda atau zona padang lamun tertentu) serta menjaga privasi kelompok masyarakat dampingan, tampilan publik difokuskan pada wilayah administratif. Data spasial rinci dapat dibagikan secara bertanggung jawab melalui perjanjian kemitraan riset atau donor.",
        en: "To protect sensitive coastal habitats (such as young restoration plots or vulnerable seagrass zones) and respect community privacy, public views remain at administrative district level. Detailed spatial datasets can be shared responsibly under formal research or donor agreements.",
      },
    },
    {
      id: "faq-4",
      question: {
        id: "Bagaimana lembaga donor, perusahaan, atau kampus dapat berkolaborasi dengan Natural Aceh?",
        en: "How can donors, corporate organizations, or universities collaborate with Natural Aceh?",
      },
      answer: {
        id: "Kolaborator dapat memulai diskusi melalui halaman Kolaborator atau Kontak dengan menyampaikan minat tema program (ekosistem pesisir, pemberdayaan perempuan, ekonomi biru, atau riset karbon biru). Tim kami akan menjadwalkan sesi penjajakan untuk menyelaraskan kebutuhan komunitas, indikator SDGs, dan rencana pemantauan.",
        en: "Prospective collaborators can reach out via our Collaborators or Contact page describing areas of interest (coastal ecosystems, women's leadership, blue livelihoods, or blue-carbon research). Our team arranges an alignment session to connect community priorities, SDGs indicators, and monitoring plans.",
      },
    },
  ] as FaqItem[],
};
