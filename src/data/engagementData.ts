import { OFFICIAL_SOCIAL_LINKS, OFFICIAL_WHATSAPP, type LocalizedText } from "./mockData";

export type InquiryCategoryKey =
  | "partnership"
  | "funding"
  | "research"
  | "media"
  | "volunteer"
  | "general";

export interface PartnershipModel {
  id: string;
  title: LocalizedText;
  audienceTag: LocalizedText;
  description: LocalizedText;
  benefits: LocalizedText[];
  ctaLabel: LocalizedText;
  contactCategory: InquiryCategoryKey;
}

export interface ApprovedPartnerPlaceholder {
  id: string;
  name: LocalizedText;
  type: LocalizedText;
}

export interface InvolvementPathway {
  id: string;
  title: LocalizedText;
  status: "open" | "closed" | "ongoing";
  statusLabel: LocalizedText;
  description: LocalizedText;
  expectations: LocalizedText;
  ctaLabel: LocalizedText;
  href: string | null;
  disabledNote?: LocalizedText;
}

export const PARTNERSHIPS_PAGE_DATA = {
  breadcrumbCurrent: { id: "Kolaborator", en: "Collaborators" },
  eyebrow: {
    id: "KOLABORATOR • KOLABORASI BERBASIS BUKTI",
    en: "COLLABORATORS • EVIDENCE-BASED COLLABORATION",
  },
  title: {
    id: "KOLABORATOR UNTUK DAMPAK PESISIR ACEH YANG TERUKUR.",
    en: "COLLABORATORS FOR MEASURABLE COASTAL IMPACT IN ACEH.",
  },
  intro: {
    id: "Natural Aceh membuka ruang kolaborasi jangka menengah dan panjang bersama donor, pemerintah, sektor swasta, serta akademisi. Setiap kolaborasi ditopang oleh kepemimpinan masyarakat lokal, definisi indikator yang jelas, dan pelaporan kontribusi SDGs tanpa greenwashing.",
    en: "Natural Aceh builds transparent, lasting collaborations with funders, government institutions, responsible businesses, and researchers—grounded in village stewardship, clear operational metrics, and greenwashing-free SDGs reporting.",
  },
  modelsHeading: {
    id: "Empat Model Kolaborasi Strategis",
    en: "Four Strategic Collaboration Models",
  },
  models: [
    {
      id: "funders",
      title: {
        id: "Donor & Lembaga Pendanaan (Funders)",
        en: "Donors & Philanthropic Funders",
      },
      audienceTag: { id: "FILANTROPI & HIBAH", en: "PHILANTHROPY & GRANTS" },
      description: {
        id: "Dukungan pendanaan multi-tahun untuk restorasi mangrove, rumah pembibitan perempuan, serta penguatan sistem monitoring berbasis prinsip Evidence Before Claims.",
        en: "Multi-year grant support for mangrove rehabilitation, women-led nurseries, and rigorous Evidence Before Claims monitoring systems.",
      },
      benefits: [
        {
          id: "Pelaporan Baseline, Target, dan Actual yang transparan serta terdokumentasi.",
          en: "Transparent Baseline, Target, and Actual reporting with documented methodologies.",
        },
        {
          id: "Pemetaan SDGs hingga tingkat target spesifik dan klasifikasi kontribusi.",
          en: "Target-level SDGs mapping with explicit Direct/Indirect/Strategic classifications.",
        },
      ],
      ctaLabel: { id: "Diskusikan Pendanaan", en: "Discuss Grant Funding" },
      contactCategory: "funding",
    },
    {
      id: "government",
      title: {
        id: "Pemerintah & Institusi Publik",
        en: "Government & Public Institutions",
      },
      audienceTag: { id: "SINERGI KEBIJAKAN", en: "POLICY SYNERGY" },
      description: {
        id: "Kolaborasi bersama pemerintah gampong, kabupaten/kota, dan instansi teknis dalam penyelarasan perlindungan pesisir, rehabilitasi mangrove, serta target SDGs daerah.",
        en: "Collaborating with village, district, and provincial institutions to align coastal protection, mangrove rehabilitation, and regional SDGs priorities.",
      },
      benefits: [
        {
          id: "Pendekatan partisipatif yang memperkuat tata kelola perlindungan pesisir tingkat gampong.",
          en: "Participatory planning strengthening village-level coastal governance.",
        },
        {
          id: "Data agregat wilayah administratif yang mendukung pelaporan pembangunan daerah.",
          en: "Administrative-level aggregated summaries supporting regional sustainability tracking.",
        },
      ],
      ctaLabel: { id: "Ajukan Sinergi Institusi", en: "Explore Institutional Synergy" },
      contactCategory: "partnership",
    },
    {
      id: "corporate",
      title: {
        id: "Sektor Swasta (Corporate / ESG)",
        en: "Private Sector (Corporate / ESG)",
      },
      audienceTag: { id: "ESG TANPA GREENWASHING", en: "NO-GREENWASHING ESG" },
      description: {
        id: "Kolaborasi keberlanjutan dan CSR yang berfokus pada ketangguhan ekosistem pesisir dan penguatan unit usaha biru lokal—lengkap dengan pemantauan pasca-tanam.",
        en: "Credible corporate sustainability and CSR collaborations focused on coastal resilience and local blue enterprises—backed by post-planting survival monitoring.",
      },
      benefits: [
        {
          id: "Komunikasi dampak yang jujur tanpa klaim berlebihan atau label kosong.",
          en: "Honest impact communication free of inflated metrics or superficial logo placement.",
        },
        {
          id: "Keterlibatan langsung yang menghormati protokol safeguarding komunitas lokal.",
          en: "Responsible engagement upholding community safeguarding and media consent protocols.",
        },
      ],
      ctaLabel: { id: "Rancang Kolaborasi ESG", en: "Design an ESG Collaboration" },
      contactCategory: "partnership",
    },
    {
      id: "academic",
      title: {
        id: "Akademisi & Peneliti",
        en: "Academia & Researchers",
      },
      audienceTag: { id: "RISET & PENGETAHUAN", en: "RESEARCH & KNOWLEDGE" },
      description: {
        id: "Kerja sama riset lapangan karbon biru, ekologi padang lamun, uji kualitas air Eco Oyster, serta publikasi terbuka di Knowledge Hub Natural Aceh.",
        en: "Joint field research on blue carbon, seagrass ecology, Eco Oyster water quality, and open-access publications via Natural Aceh's Knowledge Hub.",
      },
      benefits: [
        {
          id: "Akses kolaborasi lapangan yang etis bersama kelompok komunitas dampingan.",
          en: "Ethical field research partnerships co-hosted with local coastal collectives.",
        },
        {
          id: "Diseminasi bersama dalam bentuk policy brief, studi kasus, dan panduan praktis.",
          en: "Co-dissemination through accessible policy briefs, case studies, and toolkits.",
        },
      ],
      ctaLabel: { id: "Ajukan Kolaborasi Riset", en: "Propose Research Collaboration" },
      contactCategory: "research",
    },
  ] as PartnershipModel[],
  partnersStripHeading: {
    id: "Kolaborator & Jejaring Kami",
    en: "Our Collaborators & Networks",
  },
  partnersStripSubtitle: {
    id: "Lembaga, universitas, yayasan, dan jejaring yang berkolaborasi bersama Natural Aceh dalam aksi konservasi pesisir, riset, dan pemberdayaan masyarakat.",
    en: "Organizations, universities, foundations, and networks collaborating with Natural Aceh on coastal conservation, applied research, and community empowerment.",
  },
  emptyLogosNote: {
    id: "Logo kolaborator akan tampil di sini secara otomatis saat aset logo tersedia.",
    en: "Collaborator logos will appear here automatically once logo assets are added.",
  },
  partnersStripNote: {
    id: "Catatan: Seluruh logo yang ditampilkan merupakan kolaborator dan jejaring yang mendukung atau bekerja sama dalam inisiatif Natural Aceh.",
    en: "Note: Logos displayed represent collaborators and networks supporting or working alongside Natural Aceh initiatives.",
  },
  approvedPartners: [
    {
      id: "p-1",
      name: {
        id: "Kelompok Pengelola Mangrove Gampong",
        en: "Village Mangrove Stewardship Groups",
      },
      type: { id: "Kolaborator Komunitas", en: "Community Collaborator" },
    },
    {
      id: "p-2",
      name: {
        id: "Jaringan Perempuan Lahan Basah Aceh",
        en: "Aceh Women for Wetlands Network",
      },
      type: { id: "Kolaborator Komunitas", en: "Community Collaborator" },
    },
    {
      id: "p-3",
      name: {
        id: "Laboratorium Ekologi Pesisir Mitra",
        en: "Coastal Ecology Research Lab",
      },
      type: { id: "Kolaborator Riset", en: "Research Collaborator" },
    },
    {
      id: "p-4",
      name: {
        id: "Koalisi Pemuda Bahari Sabang",
        en: "Sabang Marine Youth Coalition",
      },
      type: { id: "Kolaborator Jejaring", en: "Network Collaborator" },
    },
  ] as ApprovedPartnerPlaceholder[],
  ctaBanner: {
    eyebrow: { id: "MULAI DISKUSI", en: "START A CONVERSATION" },
    heading: {
      id: "Siap Menjajaki Kolaborasi Berdampak Bersama Natural Aceh?",
      en: "Ready to Explore an Impact Collaboration With Natural Aceh?",
    },
    description: {
      id: "Hubungi tim kami untuk menyelaraskan tujuan kolaborasi dengan kebutuhan masyarakat pesisir Aceh, atau tinjau terlebih dahulu laporan dan kerangka indikator kami.",
      en: "Connect with our team to align collaboration goals with Aceh coastal community priorities, or review our transparent impact framework and reports first.",
    },
    primaryCta: { id: "Ajukan Kolaborasi Sekarang", en: "Start Collaboration Inquiry" },
    secondaryCta: { id: "Tinjau Impact & Reports", en: "Review Impact & Reports" },
  },
};

export const GET_INVOLVED_PAGE_DATA = {
  breadcrumbCurrent: { id: "Terlibat", en: "Get Involved" },
  eyebrow: {
    id: "GET INVOLVED • PARTISIPASI PUBLIK",
    en: "GET INVOLVED • PUBLIC PARTICIPATION",
  },
  title: {
    id: "TERLIBAT SECARA BERTANGGUNG JAWAB BERSAMA KOMUNITAS PESISIR.",
    en: "GET INVOLVED RESPONSIBLY WITH COASTAL COMMUNITIES.",
  },
  intro: {
    id: "Kami membuka ruang partisipasi publik yang jujur dan sesuai kapasitas operasional organisasi. Setiap bentuk keterlibatan mengutamakan keselamatan lapangan, penghargaan terhadap kearifan lokal gampong, serta manfaat nyata bagi masyarakat dampingan.",
    en: "We offer transparent participation pathways matched to our operational capacity. Every involvement prioritizes field safety, respect for local village leadership, and meaningful value for partner communities.",
  },
  pathwaysHeading: {
    id: "Jalur Keterlibatan Publik",
    en: "Public Involvement Pathways",
  },
  pathways: [
    {
      id: "volunteer",
      title: { id: "Relawan (Volunteer)", en: "Volunteer" },
      status: "open",
      statusLabel: { id: "Dibuka / Open", en: "Open" },
      description: {
        id: "Bergabung mendukung kegiatan edukasi pesisir, dokumentasi etis, penerjemahan konten bilingual, atau dukungan aksi pembersihan serta pembibitan berkala.",
        en: "Support coastal education workshops, ethical documentation, bilingual translation, or scheduled nursery and shoreline stewardship sessions.",
      },
      expectations: {
        id: "Komitmen fleksibel sesuai jadwal kegiatan resmi dan wajib mengikuti pengarahan safeguarding sebelum turun ke lapangan.",
        en: "Flexible commitment aligned with official schedules; safeguarding briefing required prior to any field activity.",
      },
      ctaLabel: { id: "Daftar Minat Relawan", en: "Express Volunteer Interest" },
      href: "/contact?category=volunteer",
    },
    {
      id: "internship",
      title: { id: "Magang (Internship)", en: "Internship" },
      status: "closed",
      statusLabel: { id: "Pendaftaran Ditutup / Closed", en: "Applications Closed" },
      description: {
        id: "Program pembelajaran terstruktur bagi mahasiswa kelautan, lingkungan, komunikasi pembangunan, dan studi gender bersama tim program Natural Aceh.",
        en: "Structured learning placements for university students in marine science, environmental studies, development communication, and gender studies.",
      },
      expectations: {
        id: "Kuota pembimbingan dibatasi agar setiap peserta magang mendapat supervisi substansial dari manajer program.",
        en: "Cohort size is capped to guarantee substantive mentorship from Natural Aceh program leads.",
      },
      ctaLabel: { id: "Pendaftaran Ditutup", en: "Applications Closed" },
      href: null,
      disabledNote: {
        id: "Pendaftaran magang hanya dibuka pada periode resmi yang diumumkan di halaman News & Stories dan media sosial Natural Aceh.",
        en: "Internship applications open only during official intake windows announced on News & Stories and Natural Aceh's official channels.",
      },
    },
    {
      id: "research",
      title: { id: "Kolaborasi Riset (Research Collaboration)", en: "Research Collaboration" },
      status: "open",
      statusLabel: { id: "Dibuka / Open", en: "Open" },
      description: {
        id: "Terbuka bagi dosen, peneliti, dan mahasiswa tingkat akhir yang ingin menyusun riset terapan tentang mangrove, padang lamun, karbon biru, atau ekonomi biru pesisir.",
        en: "Open to faculty, researchers, and thesis students pursuing applied research in mangroves, seagrass, blue carbon, or coastal blue economies.",
      },
      expectations: {
        id: "Peneliti wajib membagikan ringkasan temuan yang dapat diakses kembali oleh masyarakat gampong dan mematuhi etika lokasi sensitif.",
        en: "Researchers agree to share accessible findings back with partner villages and honor sensitive-site privacy protocols.",
      },
      ctaLabel: { id: "Ajukan Proposal Riset", en: "Propose Research" },
      href: "/contact?category=research",
    },
    {
      id: "events",
      title: {
        id: "Partisipasi Kegiatan (Events & Field Actions)",
        en: "Events & Field Actions",
      },
      status: "ongoing",
      statusLabel: { id: "Agenda Berkala", en: "Periodic Schedule" },
      description: {
        id: "Ikuti forum dialog pesisir, lokakarya pelestarian lamun, dan agenda aksi lapangan terbuka yang diselenggarakan bersama gampong serta mitra lokal.",
        en: "Join coastal resilience forums, seagrass protection workshops, and open community field actions hosted alongside villages and local partners.",
      },
      expectations: {
        id: "Pantau jadwal resmi terbaru, kuota peserta, dan lokasi administratif pada kanal News & Stories kategori Events.",
        en: "Check upcoming official dates, seat availability, and administrative venues under News & Stories (Events).",
      },
      ctaLabel: { id: "Pantau Agenda Kegiatan", en: "Browse Upcoming Events" },
      href: "/news?category=events",
    },
  ] as InvolvementPathway[],
  safeguarding: {
    eyebrow: {
      id: "PRINSIP & SAFEGUARDING KOMUNITAS",
      en: "COMMUNITY SAFEGUARDING & CODE OF ETHICS",
    },
    heading: {
      id: "Kode Etik Keterlibatan Lapangan Natural Aceh",
      en: "Natural Aceh Field Engagement Code of Ethics",
    },
    rules: [
      {
        title: {
          id: "Menghormati Masyarakat & Adat Gampong",
          en: "Respect Local Communities & Village Leadership",
        },
        detail: {
          id: "Seluruh relawan dan peneliti tamu wajib menghormati norma sosial, kearifan lokal, serta kesepakatan perangkat gampong di setiap lokasi kegiatan.",
          en: "All volunteers and visiting researchers must honor local norms, village customs, and community agreements at every site.",
        },
      },
      {
        title: {
          id: "Etika Dokumentasi & Informed Consent",
          en: "Ethical Documentation & Informed Consent",
        },
        detail: {
          id: "Dilarang mengambil atau menyebarkan foto wajah masyarakat, terutama anak-anak dan kelompok rentan, tanpa persetujuan jelas serta pendampingan tim komunikasi.",
          en: "Never photograph or share identifiable community members—especially children or vulnerable groups—without explicit consent and team guidance.",
        },
      },
      {
        title: {
          id: "Keselamatan Lapangan & Do No Harm",
          en: "Field Safety & Do No Harm",
        },
        detail: {
          id: "Mematuhi standar keselamatan perairan pasang surut, menjaga kebersihan area tanpa meninggalkan sampah, dan tidak menginjak bibit mangrove/lamun muda.",
          en: "Follow tidal safety briefings, maintain zero-waste field habits, and protect young mangrove and seagrass restoration zones.",
        },
      },
    ],
  },
};

export const CONTACT_PAGE_DATA = {
  breadcrumbCurrent: { id: "Kontak", en: "Contact" },
  eyebrow: {
    id: "CONTACT • KONTAK RESMI NATURAL ACEH",
    en: "CONTACT • OFFICIAL NATURAL ACEH DESK",
  },
  title: {
    id: "HUBUNGI TIM NATURAL ACEH.",
    en: "CONTACT THE NATURAL ACEH TEAM.",
  },
  intro: {
    id: "Sampaikan pertanyaan kemitraan, peluang pendanaan, rencana riset, permintaan media, atau minat relawan melalui formulir resmi di bawah ini.",
    en: "Reach out regarding program partnerships, grant funding, research collaborations, media inquiries, or volunteer interest using our official inquiry form.",
  },
  officeInfo: {
    heading: { id: "Informasi Kontak Resmi", en: "Official Contact Details" },
    addressLabel: { id: "Alamat Kantor Publik", en: "Public Office Address" },
    addressValue: {
      id: "Banda Aceh, Provinsi Aceh, Indonesia",
      en: "Banda Aceh, Aceh Province, Indonesia",
    },
    emailLabel: { id: "Email Resmi", en: "Official Email" },
    emailValue: "info@naturalaceh.org",
    whatsappLabel: OFFICIAL_WHATSAPP.label,
    whatsappValue: OFFICIAL_WHATSAPP.display,
    whatsappHref: OFFICIAL_WHATSAPP.href,
    whatsappCtaLabel: OFFICIAL_WHATSAPP.ctaLabel,
    socials: OFFICIAL_SOCIAL_LINKS,
    hoursLabel: { id: "Jam Operasional", en: "Operating Hours" },
    hoursValue: {
      id: "Senin – Jumat, 09.00 – 17.00 WIB",
      en: "Monday – Friday, 09:00 – 17:00 WIB",
    },
    privacyNote: {
      id: "Catatan Privasi: Demi keamanan data pribadi, Natural Aceh tidak menampilkan nomor telepon pribadi staf di halaman publik. Seluruh komunikasi awal diterima melalui saluran resmi organisasi.",
      en: "Privacy Note: To protect personal data, Natural Aceh does not publish personal staff phone numbers publicly. All initial communications are routed through official organizational channels.",
    },
  },
  categories: [
    {
      key: "partnership" as InquiryCategoryKey,
      label: { id: "Kemitraan Program", en: "Program Partnership" },
    },
    {
      key: "funding" as InquiryCategoryKey,
      label: { id: "Pendanaan / Donor", en: "Funding / Donor" },
    },
    {
      key: "research" as InquiryCategoryKey,
      label: { id: "Kolaborasi Riset", en: "Research Collaboration" },
    },
    {
      key: "media" as InquiryCategoryKey,
      label: { id: "Permintaan Media", en: "Media Inquiry" },
    },
    {
      key: "volunteer" as InquiryCategoryKey,
      label: { id: "Relawan / Magang", en: "Volunteer / Internship" },
    },
    {
      key: "general" as InquiryCategoryKey,
      label: { id: "Pertanyaan Umum", en: "General Inquiry" },
    },
  ],
  privacyModal: {
    title: {
      id: "Ringkasan Kebijakan Privasi Inquiry",
      en: "Inquiry Privacy Policy Summary",
    },
    points: [
      {
        id: "Data yang Anda kirimkan (nama, organisasi, email, kategori, dan isi pesan) hanya digunakan oleh tim Natural Aceh untuk menanggapi pertanyaan atau penjajakan kolaborasi Anda.",
        en: "The details you submit (name, organization, email, category, and message) are used solely by the Natural Aceh team to respond to your inquiry or partnership request.",
      },
      {
        id: "Natural Aceh tidak menjual, menyewakan, atau membagikan alamat email Anda kepada pihak ketiga untuk tujuan pemasaran.",
        en: "Natural Aceh never sells, rents, or shares your email address with third parties for marketing purposes.",
      },
      {
        id: "Pada prototipe versi 1 (frontend only) ini, pengiriman formulir disimulasikan secara lokal di peramban Anda dan tidak disimpan ke basis data eksternal.",
        en: "In this Version 1 frontend-only prototype, form submission is simulated locally in your browser and is not transmitted to an external database.",
      },
    ],
  },
};
