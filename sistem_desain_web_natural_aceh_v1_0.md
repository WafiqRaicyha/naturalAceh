# Sistem Desain Web — Natural Aceh
**Produk:** Website Natural Aceh – Website Transformation & SDGs Impact Platform  
**Tagline:** *Nature. People. Impact. — Local Action, Global Impact Through the SDGs.*  
**Versi Dokumen:** 1.0 (Adaptasi Gaya Editorial Konservasi × PRD Natural Aceh)  
**Tanggal:** 29 November 2026  
**Stack Target:** Next.js (App Router), TypeScript, Tailwind CSS  

---

## 1. Tujuan & Filosofi Desain

Dokumen ini menjadi panduan tunggal (*Single Source of Truth*) bagi desain antarmuka dan implementasi *frontend* Website Natural Aceh. Gaya visual mengadaptasi pendekatan **editorial konservasi berkelas internasional**—memadukan narasi visual yang kuat, ruang kosong (*whitespace*) yang lega, dan struktur navigasi panel kiri—namun disesuaikan 100% dengan identitas merek, prinsip **Evidence Before Claims**, serta kebutuhan fitur pada **PRD Natural Aceh**.

### Karakter Utama Desain
1. **Latar Krem Hangat & Teks Hijau Hutan:** Menggunakan permukaan krem hangat (`#FAF7F2`) dengan teks hijau hutan gelap (`#1B4332`) agar lebih lembut, organik, dan elegan dibandingkan kombinasi putih–hitam murni.
2. **Tipografi Editorial & Berwibawa:** Judul kampanye dan angka dampak menggunakan font *condensed* kapital yang tegas, dipadukan dengan font *sans-serif* modern yang bersih untuk keterbacaan laporan dan data.
3. **Alur Baca Terstruktur:** Setiap halaman dirancang mengikuti alur *Isu → Bukti & Metodologi → Cerita Komunitas → Ajakan Kolaborasi (CTA)*.
4. **Navigasi Panel Kiri (Desktop):** Menyediakan orientasi cepat antar halaman utama, *language switcher* (`ID | EN`), dan CTA kemitraan yang selalu mudah dijangkau tanpa mengganggu foto lanskap.
5. **Disiplin 3 Warna Brand:** Menjaga antarmuka tetap tenang dan bersih agar foto dokumentasi lapangan serta warna resmi ikon SDGs (yang beragam) tetap menjadi pusat perhatian.
6. **Aksesibel & Bertanggung Jawab (WCAG 2.2 AA):** Kontras tinggi, fokus *keyboard* selalu terlihat jelas, dukungan *reduced motion*, serta perlindungan privasi dan persetujuan narasumber (*consent*) pada setiap media.

---

## 2. Sistem Warna (Aturan 60–30–10)

Untuk menjaga tampilan tetap profesional dan tidak bertabrakan dengan warna ikon resmi SDGs, antarmuka dibatasi pada **3 warna inti merek** disertai warna fungsional standar.

### 2.1 Palet Inti Merek (Brand Tokens)

| Proporsi | Token CSS | HEX | Peran Utama |
| :--- | :--- | :--- | :--- |
| **60% Dominan (Surface)** | `--color-surface-cream` | `#FAF7F2` | Latar belakang utama halaman, teks pada bidang gelap |
| **60% Dominan (Sub-surface)** | `--color-surface-white` | `#FFFFFF` | Latar kartu konten, panel modal, area form |
| **60% Dominan (Border/Muted)** | `--color-surface-sand` | `#EFEAE1` | Latar cadangan sebelum media dimuat, garis pemisah lembut |
| **30% Primer (Brand)** | `--color-forest` | `#1B4332` | Identitas utama, teks heading, garis/border, ikon, *hover* tombol utama |
| **30% Primer (Shade/Hover)** | `--color-forest-hover` | `#2D6A4F` | Variasi *hover* elemen hijau, aksen sekunder halus |
| **10% Aksen (CTA)** | `--color-ocean` | `#1D4E89` | Isi tombol CTA utama (*Partner With Us*), tautan aktif, sorotan fokus |

### 2.2 Warna Fungsional & Teks

| Token CSS | HEX / RGBA | Fungsi |
| :--- | :--- | :--- |
| `--color-text-primary` | `#1B4332` | Judul utama, teks berprioritas tinggi, label penting |
| `--color-text-body` | `#334155` | Teks paragraf utama (*body copy*) agar nyaman dibaca panjang |
| `--color-text-muted` | `#64748B` | Caption gambar, metadata indikator, tanggal, *placeholder* |
| `--color-border-subtle` | `#E2DFD7` | Garis pemisah antar seksi, batas kartu, *divider* tabel |
| `--color-overlay-dark` | `rgba(27, 67, 50, 0.55)` | Lapisan gelap di atas foto *hero* agar teks putih/krem memenuhi rasio kontras ≥ 4.5:1 |
| `--color-focus-ring` | `#1D4E89` | Garis *outline* fokus *keyboard* (2px solid + 2px offset) |
| `--color-status-success` | `#15803D` | Status program aktif / terverifikasi / notifikasi sukses |
| `--color-status-warning` | `#B45309` | Label *Draft / Contoh Data* atau peringatan *In Review* |
| `--color-status-error` | `#B91C1C` | Validasi form gagal / pesan *error* |

### 2.3 Aturan Warna SDGs
- Warna resmi 17 SDGs **hanya** digunakan pada ikon resmi SDG, *badge* target SDG, atau garis penanda tipis (`border-b-2`) pada kartu program/berita terkait.
- Jangan mengubah bentuk, proporsi, atau warna resmi ikon SDGs.
- 6 SDGs Prioritas Kandidat (untuk divalidasi tim program): **SDG 5, SDG 8, SDG 12, SDG 13, SDG 14, dan SDG 15**.

---

## 3. Tipografi (Google Fonts — Gratis & Optimal)

Menggunakan kombinasi 2 keluarga font dari `next/font/google` yang ringan, tajam, dan mendekati karakter editorial konservasi:

| Peran | Keluarga Font | Bobot (*Weight*) | Penggunaan |
| :--- | :--- | :--- | :--- |
| **Campaign & Impact Heading** | `Barlow Condensed` | `700`, `800` | Judul *Hero*, *statement* kampanye, angka besar *Impact Snapshot*, label tombol CTA utama |
| **UI, Body & Data** | `Plus Jakarta Sans` | `400`, `500`, `600`, `700` | Teks paragraf, navigasi, judul artikel, label form, tabel data, metadata indikator |

### 3.1 Skala & Hierarki Ukuran

| Elemen | Mobile (< 768px) | Desktop (≥ 1200px) | Gaya & Properti |
| :--- | :--- | :--- | :--- |
| **Hero Headline** | `48px` (`3rem`) | `clamp(4rem, 7vw, 6.5rem)` | `Barlow Condensed`, `800`, `uppercase`, `line-height: 0.95`, `tracking: -0.02em`, `text-wrap: balance` |
| **Impact Statement** | `32px` (`2rem`) | `64px` (`4rem`) | `Barlow Condensed`, `800`, `uppercase`, `line-height: 1.0` |
| **Impact KPI Number** | `48px` (`3rem`) | `72px` (`4.5rem`) | `Barlow Condensed`, `800`, `tabular-nums`, `line-height: 1.0` |
| **Section Heading (H2)** | `24px` (`1.5rem`) | `40px` (`2.5rem`) | `Plus Jakarta Sans`, `700`, `line-height: 1.15`, `tracking: -0.01em` |
| **Card / Sub-heading (H3)** | `18px` (`1.125rem`) | `24px` (`1.5rem`) | `Plus Jakarta Sans`, `600`, `line-height: 1.25` |
| **Body Copy Global** | `16px` (`1rem`) | `17px–18px` | `Plus Jakarta Sans`, `400`, `line-height: 1.6` (minimal 16px untuk WCAG) |
| **Article Long-form** | `16px` (`1rem`) | `18px` (`1.125rem`) | Lebar baca maksimal `660px` (`max-w-[660px]`) |
| **Label Kategori / Eyebrow** | `12px` (`0.75rem`) | `12px` (`0.75rem`) | `Plus Jakarta Sans`, `600`, `uppercase`, `tracking: 0.08em` |
| **Caption & Metadata** | `13px–14px` | `14px` (`0.875rem`) | `Plus Jakarta Sans`, `400`, `line-height: 1.45`, `--color-text-muted` |

### 3.2 Perlakuan Tipografi Khusus
- **Highlight Kata Penting:** Gunakan pita warna halus di belakang bagian bawah teks (misal tinggi `0.28em` di posisi bawah `0.12em`) dengan warna aksen lembut, bukan garis bawah tebal yang memotong huruf.
- **Angka Data (`tabular-nums`):** Semua angka pada *Impact Snapshot*, *Dashboard*, dan tabel wajib mengaktifkan `font-variant-numeric: tabular-nums` agar kolom angka sejajar rapi.

---

## 4. Tata Letak, Grid & Responsivitas

### 4.1 Breakpoint Standar
Sistem dirancang *mobile-first* mulai lebar **360px** tanpa *horizontal overflow*:

| Breakpoint | Lebar Minimum | Perubahan Komposisi Utama |
| :--- | :--- | :--- |
| `xs` (Mobile Kecil) | `360px` | 1 kolom penuh, *top bar* mobile `64px`, padding horizontal `16px` |
| `sm` (Tablet Portrait) | `768px` | Grid kartu 2 kolom, blok media-teks mulai mendatar, padding `32px` |
| `lg` (Desktop + Top Navbar) | `1024px` | **Top Navigation Bar horizontal (`80px`) aktif**, konten utama penuh simetris dengan padding horizontal `64px` |
| `xl` (Desktop Lebar) | `1280px` | Grid kartu 3 kolom, padding vertikal seksi `80px`, tipografi *body* `18px` |
| `2xl` (Layar Besar) | `1440px` | Container konten utama dibatasi `max-w-[1440px]` terpusat simetris |

### 4.2 Sistem Navigasi Desktop & Mobile (Top Navigation Bar)

#### Desktop (`≥ 1024px`)
- **Posisi & Dimensi:** `sticky top-0 z-50 w-full h-20` (`80px`), latar `#FAF7F2/95` (`--color-surface-cream/95`) dengan `backdrop-blur-md` dan garis bawah tipis `border-b border-[#E2DFD7]`. Container isi menggunakan `max-w-[1440px] mx-auto px-8 xl:px-16 flex items-center justify-between`.
- **Struktur Isi Header (kiri ke kanan):**
  1. **Sisi Kiri:** Logo resmi `/images/logo_natural_aceh.png` (proporsi terjaga, tautan menuju `/`).
  2. **Bagian Tengah (Navigasi Utama & Dropdown Aksesibel):**
     - *Home* (`/`)
     - *Our Work* (`/programs`)
     - *SDGs Impact* (`/sdgs`)
     - *Dropdown Insights / Wawasan:* *Impact & Reports* (`/reports`), *Knowledge Hub* (`/knowledge`), *News & Stories* (`/news`)
     - *Dropdown Organization / Organisasi:* *About Us* (`/about`), *Partnerships* (`/partnerships`), *Get Involved* (`/get-involved`), *Contact* (`/contact`)
  3. **Sisi Kanan:** *Language Switcher* (`ID | EN`) dan tombol CTA utama **"Bermitra / Partner With Us"** berwarna *Ocean Blue* (`#1D4E89`, *hover* `#1B4332`, `rounded-[2px]`, mengarah ke `/partnerships`).
- **Aturan Interaksi & Aksesibilitas Dropdown:** Dapat dibuka via klik maupun keyboard (`Enter` / `Space`), ditutup dengan tombol `Esc` atau klik di luar menu (*click outside*), otomatis tertutup saat berpindah halaman, menyertakan `aria-expanded`, `aria-haspopup="true"`, indikator *active state* (`#1B4332` tebal + garis bawah aksen `#1D4E89`), dan *focus ring* `#1D4E89`.
- **Catatan Keamanan PRD:** **Dilarang** menempatkan tautan, ikon, atau tombol "Login Admin" di *navbar* publik maupun *footer*, dan *navbar/footer* publik tidak dirender pada rute privat `/portal-internal-na/*`.

#### Mobile (`< 1024px`)
- **Top Bar Sticky:** Tinggi `64px` (`h-16`), padding horizontal `16px`, latar `--color-surface-cream/95` dengan `backdrop-blur-md` dan border bawah `#E2DFD7`.
- **Susunan:** Logo `/images/logo_natural_aceh.png` di kiri, tombol `ID | EN` + ikon menu (*Hamburger*) di kanan.
- **Drawer Menu:** Membuka daftar navigasi vertikal yang dikelompokkan (*Main*, *Insights*, *Organization*) dengan tombol CTA *"Bermitra dengan Kami"* di bagian bawah.

### 4.3 Container & Ritme Spasi (Spacing)
- **Tata Letak Simetris Full-Width:** Tanpa *sidebar allowance* di kiri; seluruh konten publik mengalir penuh secara simetris di bawah *sticky Top Navbar* (`80px` desktop / `64px` mobile), dan `<main id="main-content">` menggunakan `scroll-mt-16 lg:scroll-mt-20` agar tautan *"Skip to main content"* tidak tertutup *navbar*.
- **Container Seksi Utama:**
  ```css
  .na-section {
    width: 100%;
    max-width: 1440px;
    margin-inline: auto;
    padding: 48px 16px;
  }

  @media (min-width: 768px) {
    .na-section {
      padding: 64px 32px;
    }
  }

  @media (min-width: 1024px) {
    .na-section {
      padding: 80px 64px;
    }
  }
  ```
- **Skala Jarak (Basis 4px):** Gunakan kelipatan `8, 12, 16, 24, 32, 40, 48, 64, 80px`.
- **Hero Full-Width:** Bagian *Hero* pada beranda membentang penuh (`w-full`) tepat di bawah *Top Navbar* dengan container teks internal `max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16`.

---

## 5. Komponen Antarmuka Utama

Semua komponen kontrol menggunakan sudut tegas yang modern (`border-radius: 2px` hingga `4px`) untuk menjaga kesan editorial yang rapi.

### 5.1 Sistem Tombol & Tautan
1. **Primary Button (CTA Utama):**
   - Latar: `--color-ocean` (`#1D4E89`), teks: `--color-surface-cream` (`#FAF7F2`).
   - Font: `Barlow Condensed`, `800`, `uppercase`, `18px–20px`, *tracking* `0.04em`.
   - Padding: `14px 28px`, `border-radius: 2px`.
   - *Hover/Active:* Berubah halus (`300ms`) menjadi `--color-forest` (`#1B4332`).
   - *Disabled:* Opacity `45%`, `cursor: not-allowed`.
2. **Secondary Button (Bingkai Berlapis / Offset Border):**
   - Latar: `--color-surface-cream`, teks & border `1px`: `--color-forest`.
   - Memiliki lapisan bingkai belakang (*pseudo-element*) bergeser `6px` ke kanan dan bawah.
   - *Hover:* Bidang depan berubah menjadi `--color-forest` dengan teks krem, bingkai belakang merapat secara halus.
3. **Tertiary / Full-Width Action Link:**
   - Garis atas `1px solid var(--color-border-subtle)`, lebar penuh, teks kapital di kiri, ikon panah di kanan (`justify-between`, padding vertikal `16px`).
   - *Hover:* Teks bergaris bawah dan ikon panah bergeser/berputar `45°` (hanya jika `prefers-reduced-motion` tidak aktif).

### 5.2 Komponen Khusus Sesuai PRD Natural Aceh
1. **Hero Section (Editorial Full-Bleed):**
   - Foto lanskap pesisir/mangrove Aceh asli (`object-fit: cover`) dengan lapisan `--color-overlay-dark` agar teks kontras.
   - Transisi bagian bawah menggunakan pembatas organik tipis (SVG bertangga/gelombang halus berwarna `#FAF7F2`) yang menyatu ke seksi berikutnya.
   - Di bawah `768px`, susunan *hero* disesuaikan agar subjek foto tidak terpotong dan CTA langsung terlihat di layar pertama.
2. **Program Card:**
   - Gambar rasio `3:2` (*lazy loading* + `alt` deskriptif), label status program (*Active / Completed / Draft Contoh*), wilayah administratif (bukan koordinat sensitif), judul, ringkasan 2–3 baris, dan deretan **SDG Badges** terkait.
3. **SDGs Mapping & Contribution Card:**
   - Menampilkan ikon resmi SDG, nomor & nama target (misal `Target 14.2`), teks penjelasan kontribusi (*rationale*), serta label klasifikasi yang tegas:
     - `Direct Contribution` (Latar hijau lembut)
     - `Indirect Contribution` (Latar biru lembut)
     - `Strategic Alignment` (Latar abu netral — tidak menampilkan klaim pencapaian target)
4. **Impact KPI Card (Prinsip *Evidence Before Claims*):**
   - Angka besar (`Barlow Condensed`, `48–72px`, `tabular-nums`) + satuan jelas (hektare, kelompok, unit usaha).
   - **Blok Metadata Wajib di bawah angka:** Periode data, sumber data, status verifikasi (`Verified` / `Contoh Placeholder`), dan tombol/accordion *"Lihat Definisi & Metodologi"*.
   - **Aturan Nilai Kosong:** Jika data belum tersedia, tampilkan teks *"Data belum tersedia"* — **dilarang** menampilkan angka `0`.
5. **Publication / Knowledge Hub Card:**
   - Menampilkan kategori (*Annual Report, Policy Brief, Case Study, Toolkit*), tahun, bahasa (`ID` / `EN`), ukuran & format file (misal `PDF • 2.4 MB`), ringkasan, dan tombol unduh aksesibel.
6. **Interactive Map + Accessible List Toggle (Fase 4):**
   - Dilengkapi tombol *toggle* jelas di kanan atas: `[ Peta Interaktif | Daftar Lokasi ]` sehingga pengguna *keyboard* atau *screen reader* tetap dapat mengakses seluruh informasi wilayah tanpa peta.
7. **Formulir Inquiry & Kontak (Minimalis Editorial):**
   - Input menggunakan latar transparan/krem dengan garis bawah `1px solid var(--color-forest)` (tanpa kotak bulat tebal).
   - Label `14px–16px` jelas di atas *field* (bukan sekadar *placeholder*).
   - Wajib menyertakan *checkbox* persetujuan privasi (*consent*) beserta tautan ke Kebijakan Privasi.
   - **Wajib Aksesibilitas:** Indikator fokus (`outline: 2px solid #1D4E89; outline-offset: 2px`) **tidak boleh dihilangkan** saat input aktif.
8. **State Antarmuka (Wajib Ada di Setiap Modul):**
   - **Loading State:** *Skeleton loader* bernuansa `--color-surface-sand` (`#EFEAE1`).
   - **Empty State:** Pesan ramah saat filter program/publikasi tidak menemukan hasil + tombol *"Reset Filter"*.
   - **Error State:** Pesan kesalahan spesifik yang dapat dibaca *screen reader* (`aria-live="polite"`).

### 5.3 Footer Dua Lapis
1. **Lapisan 1 — Area Informasi (`#FAF7F2` dengan garis atas tegas):**
   - Logo Natural Aceh, ringkasan singkat, grid tautan 4 kolom pada desktop (2 kolom pada mobile): *Our Work*, *SDGs & Impact*, *Organization*, *Connect*.
   - Alamat publik, email resmi, tautan Kebijakan Privasi & Aksesibilitas, ikon media sosial, serta hak cipta.
2. **Lapisan 2 — Penutup Visual Gelap (`#1B4332` dengan tekstur/foto alam halus):**
   - Menggunakan **`logo_natural_aceh_putih.png`**.
   - Pernyataan penutup berukuran besar (*"Local Action, Global Impact"*) dan tombol CTA kolaborasi menuju halaman *Partnerships / Contact*.

---

## 6. Fotografi, Aset Media & Etika Visual

1. **Aset Logo Resmi:**
   - Permukaan terang / *top navbar* (desktop & mobile): `/images/logo_natural_aceh.png`
   - Permukaan gelap / *footer* penutup: `/images/logo_natural_aceh_putih.png`
2. **Autentisitas & Persetujuan (*Consent*):**
   - Prioritaskan foto dokumentasi lapangan asli yang telah memiliki izin pakai (*consent*) dari masyarakat/narasumber.
   - Setiap foto pada artikel/cerita menyediakan ruang *caption* (`14px`) untuk konteks dan kredit fotografer.
   - Gambar informatif wajib memiliki `alt` text deskriptif; gambar dekoratif menggunakan `alt=""`.
3. **Focal Point & Crop:**
   - Pada *hero* desktop, jaga subjek utama dan tipografi tetap terpusat atau seimbang dalam container `max-w-[1440px]` agar terbaca jelas di bawah *sticky Top Navbar*.

---

## 7. Animasi, Aksesibilitas & Panel Admin

### 7.1 Animasi Halus & Reduced Motion
- Transisi *hover* tombol/tautan: `250ms–300ms ease-out`.
- Munculnya elemen *hero* / kartu: durasi singkat (`450ms–650ms`) dengan pergeseran halus (`16px–20px`).
- **Wajib:** Bungkus seluruh animasi gerakan dalam `@media (prefers-reduced-motion: reduce)` agar otomatis nonaktif bagi pengguna yang sensitif terhadap gerakan.

### 7.2 Checklist Aksesibilitas (WCAG 2.2 AA)
- Rasio kontras teks normal minimal `4.5:1`; teks besar minimal `3:1`.
- Seluruh navigasi, filter, tab bahasa, *accordion*, dan form dapat dioperasikan 100% menggunakan *keyboard* (`Tab`, `Enter`, `Space`, `Esc`).
- Sediakan tautan *"Skip to main content"* tersembunyi di awal halaman yang muncul saat difokuskan dengan `Tab`.
- Grafik di *Impact Dashboard* wajib disertai ringkasan teks/tabel alternatif.

### 7.3 Catatan UI Halaman Khusus Admin (Privat)
- Halaman admin berada pada rute privat terpisah (`noindex, nofollow`) dan tidak menggunakan *top navbar* maupun *footer* publik.
- Menggunakan *layout* kerja yang bersih (latar `#F8FAFC`, kartu putih, aksen `#1B4332` dan `#1D4E89`) untuk kenyamanan pengelolaan konten kegiatan, validasi *consent* media, *preview* bilingual, dan alur *Draft → In Review → Approved → Published*.

---

## 8. Token CSS Siap Pakai (`globals.css`)

```css
:root {
  /* 60% Surface / Warm Neutral */
  --color-surface-cream: #faf7f2;
  --color-surface-white: #ffffff;
  --color-surface-sand: #efeae1;

  /* 30% Primary Brand */
  --color-forest: #1b4332;
  --color-forest-hover: #2d6a4f;

  /* 10% Accent / CTA */
  --color-ocean: #1d4e89;

  /* Functional Text & Borders */
  --color-text-primary: #1b4332;
  --color-text-body: #334155;
  --color-text-muted: #64748b;
  --color-border-subtle: #e2dfd7;
  --color-overlay-dark: rgba(27, 67, 50, 0.55);

  /* Typography */
  --font-heading: var(--font-barlow-condensed), Arial, sans-serif;
  --font-body: var(--font-plus-jakarta-sans), system-ui, sans-serif;

  /* Layout & Controls */
  --desktop-nav-height: 80px;
  --mobile-nav-height: 64px;
  --radius-control: 2px;
}

body {
  margin: 0;
  background-color: var(--color-surface-cream);
  color: var(--color-text-body);
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.6;
}

.na-campaign-heading {
  font-family: var(--font-heading);
  font-weight: 800;
  text-transform: uppercase;
  line-height: 0.95;
  letter-spacing: -0.02em;
  color: var(--color-text-primary);
  text-wrap: balance;
}

:focus-visible {
  outline: 2px solid var(--color-ocean);
  outline-offset: 2px;
}
```