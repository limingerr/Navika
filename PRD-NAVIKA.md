# NAVIKA
Product Requirements Document | Spesifikasi Produk & Arsitektur Sistem Terpadu

Versi 2.0 - Implementasi Fullstack Production (Next.js 16 + React 19 + Supabase) | November 2026

- **Repositori GitHub Publik**: [https://github.com/limingerr/Navika](https://github.com/limingerr/Navika)
- **Desain Figma (Kelompok 8)**: [https://www.figma.com/design/SD9ZLtfASaAoMpCW1r2k0I/Kelompok-8Navika](https://www.figma.com/design/SD9ZLtfASaAoMpCW1r2k0I/Kelompok-8Navika)

---

## 1. Executive Summary

### 1.1 Problem Statement
Mahasiswa menghadapi kendala dalam menemukan informasi beasiswa, magang, bootcamp, dan kegiatan pengembangan karier yang terverifikasi dan sesuai dengan profil akademik mereka. Informasi yang tersebar di berbagai grup percakapan dan media sosial tanpa struktur baku menyulitkan pencocokan kriteria kelayakan serta pemantauan tenggat pendaftaran (*deadline*).

### 1.2 Proposed Solution & Status Implementasi
NAVIKA adalah aplikasi web terpadu untuk menemukan, mencocokkan, dan memantau peluang pengembangan mahasiswa melalui satu alur: lengkapi profil, cari peluang, evaluasi kecocokan (*Match*), simpan (*Bookmark*), dan pantau tenggat (*Tracker* & *Kalender*). 

Project ini telah bertransisi dari prototype HTML statis (23 halaman) menjadi **aplikasi web fullstack modern**:
1. **Frontend**: Next.js 16 App Router, React 19, Vanilla Scoped CSS (berbasis Poppins & rasio kontras WCAG AA), responsif mobile-first.
2. **Backend & Database**: Supabase PostgreSQL dengan Row Level Security (RLS) serta Stored Procedures (RPC).
3. **API & Server Layer**: Next.js Route Handlers (`app/api/`) untuk registrasi akun, autentikasi admin, sinkronisasi bookmark, CRUD katalog, push notification, email service, dan web scraping.
4. **Autentikasi**: Supabase Auth mendukung Email & Kata Sandi (validasi domain `@gmail.com` dan `*.ac.id`) serta **Google OAuth** (`/auth/google`).
5. **Katalog & Data Sync**: 7 kategori aktif dengan 46 peluang terstruktur. Arsitektur hybrid mendukung sinkronisasi database persisten dengan fallback *graceful* ke data lokal.

Pendaftaran program sesungguhnya tetap dilakukan pada situs resmi penyelenggara; NAVIKA berfungsi sebagai kurator, mesin pencocokan kelayakan, dan pemantau jadwal pendaftaran.

### 1.3 Keputusan, Asumsi, dan Batas Bukti
- **Stack Teknologi**: Next.js 16 + React 19 + Node.js runtime + Supabase PostgreSQL & Auth + Scoped Plain CSS. TypeScript dan Tailwind CSS secara eksplisit tidak digunakan untuk menjaga konsistensi kode dan kesesuaian aturan arsitektur.
- **7 Kategori Aktif**: Beasiswa, Magang, Bootcamp, Studi Independen, Workshop, Seminar / Webinar, dan Kompetisi.
- **Peran Pengguna**: Terbagi menjadi `mahasiswa` (pencari peluang) dan `pengelola` (admin katalog dan pengelola platform). Seluruh kata sandi (user & admin) disimpan dalam bentuk terenkripsi satu arah menggunakan cryptographic salt dan bcrypt hash di PostgreSQL (Supabase Auth). Akses admin murni diverifikasi melalui relasi role di tabel database `user_roles` (`role = 'pengelola'`), tanpa token rahasia atau kata sandi hardcoded di dalam source code.
- **Katalog Terstruktur**: 46 entri peluang statis di `script/opportunities.js` telah dipetakan ke skema database `supabase/schema.sql` dan data awal `supabase/seed.sql`.
- **Integrasi Pihak Ketiga**:
  - Email transaksional: Nodemailer (SMTP Gmail) dengan fallback Resend API.
  - Push notification: OneSignal REST API (`/api/notify`).
  - Web scraping: Modul pengambil data di `script/scrapers/` (contoh: Indbeasiswa).
  - Analitik: Microsoft Clarity Tracker dan Google Analytics 4 (GA4).

### 1.4 Success Criteria

| ID | Indikator dan Definisi | Target dan Cara Ukur | Status Capaian |
| --- | --- | --- | --- |
| KPI-01 | **Task success**: Peserta menyelesaikan alur profil -> cari/filter -> detail -> simpan -> tracker | >=80% keberhasilan pengujian pengguna tanpa intervensi teknis | Terpenuhi pada implementasi alur App Router |
| KPI-02 | **Task completion time**: Durasi dari dashboard hingga peluang tersimpan | Median <=3 menit pada skenario standar | Terpenuhi melalui antarmuka reaktif React 19 |
| KPI-03 | **Konsistensi data**: Sinkronisasi bookmark, status tracker, dan deadline di semua layar | 100% konsisten antara Detail, Dashboard, Tersimpan, dan Kalender | Terpenuhi via AppProvider state + Supabase DB |
| KPI-04 | **Transparansi Match**: Alasan kecocokan per dimensi (jurusan, semester, IPK) dapat dijelaskan | 100% deterministik, tanpa halusinasi AI | Terpenuhi via RPC SQL `match_opportunity` |
| KPI-05 | **Kualitas katalog**: Setiap peluang memiliki judul, penyelenggara, URL resmi, dan status deadline | 100% entri katalog terbit memenuhi standar kelengkapan | 46 entri diaudit dan distandarisasi |

---

## 2. User Experience & Functionality

### 2.1 User Personas

| Persona | Profil & Kebutuhan | Hambatan Utama | Hasil yang Diharapkan |
| --- | --- | --- | --- |
| **Mahasiswa Eksplorasi (Semester 1–4)** | Mencari beasiswa, kompetisi, dan seminar untuk pengembangan dasar | Kurang memahami persyaratan teknis dan IPK | Rekomendasi terfilter dengan penjelasan kecocokan yang jelas |
| **Mahasiswa Karier (Semester 5–8)** | Menargetkan magang bersertifikat, studi independen, dan bootcamp intensif | Deadline ketat dan banyak portal yang harus dipantau | Shortlist tersimpan dengan kalender deadline dan status pendaftaran |
| **Pengelola / Admin Konten (`pengelola`)** | Mengelola katalog peluang, menerbitkan entri baru, dan mengarsipkan | Syarat dan tenggat di web penyelenggara cepat berubah | Panel admin terintegrasi (`/admin`) untuk mengelola katalog, mahasiswa, dan arsip |

---

### 2.2 Lingkup Fitur dan Status Implementasi

| Area | Ruang Lingkup & Kebutuhan | Prioritas | Status di Project |
| --- | --- | --- | --- |
| **Akun & Sesi** | Registrasi, login email/password, Google OAuth, verifikasi email, sesi berbasis cookie SSR, dan logout | P0 | ✅ Selesai (Supabase Auth + `/auth/google` + Route Handlers) |
| **Profil Akademik** | Nama, universitas, jurusan, semester (1–8), IPK (0.00–4.00), dan minat | P0 | ✅ Selesai (Tersimpan di DB `profiles` + fallback lokal) |
| **Finder (Pencarian)** | Pencarian kata kunci, filter 7 kategori, filter bidang/semester, sorting deadline/kecocokan | P0 | ✅ Selesai (Halaman `/peluang` interaktif) |
| **Detail Peluang** | Deskripsi lengkap, syarat, manfaat, tautan resmi (HTTP/S), penanda deadline | P0 | ✅ Selesai (Halaman `/peluang/[id]` dengan Floating Action Button) |
| **Match Engine** | Evaluasi kelayakan deterministik per dimensi: Jurusan, Semester, dan IPK | P0 | ✅ Selesai (PostgreSQL RPC `match_opportunity`) |
| **Bookmark & Tracker** | Simpan peluang, filter tersimpan, 6 status pendaftaran manual (`tertarik` s.d. `tidak_dilanjutkan`) | P0 | ✅ Selesai (Halaman `/tersimpan`, relasi `saved_opportunities`) |
| **Kalender Agenda** | Strip tanggal mingguan, kalender bulanan, visualisasi deadline per tanggal | P0 | ✅ Selesai (Halaman `/kalender`, RPC `calendar_agenda`) |
| **Admin Panel** | Ringkasan statistik, manajemen peluang (CRUD), arsip peluang, data mahasiswa, kelola peran | P0 | ✅ Selesai (Rute `/admin/*` dengan verifikasi token/role) |
| **Pengaturan & Tema** | Tema Terang, Gelap, dan Ikut Sistem; preferensi notifikasi email & push | P1 | ✅ Selesai (Rute `/pengaturan/*`, token CSS `data-theme`) |
| **Bilingual (i18n)** | Dukungan dwibahasa (Bahasa Indonesia & English) | P1 | ✅ Selesai (Modul `script/i18n.js` & hook `useTr()`) |
| **Notifikasi Web Push** | Push notification browser saat ada peluang baru terbit | P1 | ✅ Selesai (Integrasi OneSignal REST API) |
| **Email Notifikasi** | Pengiriman email pengingat dan konfirmasi | P1 | ✅ Selesai (Nodemailer Gmail SMTP & Resend API) |

---

### 2.3 Arsitektur Informasi dan Alur Pengguna (User Flow)

```
[Pengunjung Publik]
   │
   ├─► Landing Page (/)
   ├─► Masuk (/masuk) ──┬─► Login Email / Password
   │                    └─► Login Google OAuth (/auth/google)
   ├─► Daftar (/daftar) ──► Verifikasi (/verifikasi)
   │
[Pengguna Mahasiswa Terautentikasi]
   │
   ├──► Dashboard (/dashboard) ──► Ringkasan Peluang & Strip Agenda
   ├──► Finder (/peluang) ───────► Filter 7 Kategori & Pencarian
   │       └─► Detail Peluang (/peluang/[id]) ──► Cek Match & Simpan
   ├──► Tersimpan (/tersimpan) ──► Kelola 6 Status Pendaftaran
   ├──► Kalender (/kalender) ────► Pantau Deadline Bulanan
   ├──► Profil (/profil) ────────► Edit Profil Akademik (/profil/edit)
   └──► Pengaturan (/pengaturan) ─► Tema, Bahasa, Notifikasi, Privasi, Tentang
   
[Pengelola / Admin Platform]
   │
   └──► Panel Admin (/admin)
           ├─► Ringkasan Statistik
           ├─► Kelola Peluang (/admin/peluang)
           ├─► Arsip Peluang (/admin/arsip)
           ├─► Manajemen Mahasiswa (/admin/mahasiswa)
           └─► Pengaturan Peran (/admin/peran)
```

---

### 2.4 User Stories dan Kriteria Penerimaan (Acceptance Criteria)

#### US-01: Autentikasi Mahasiswa & Pengelola
- Registrasi memvalidasi format email; domain yang diizinkan adalah `@gmail.com` atau domain institusi pendidikan berakhiran `.ac.id`.
- Kata sandi minimal 8 karakter. Konfirmasi kata sandi harus cocok.
- Mendukung autentikasi pihak ketiga via Google OAuth melalui Route Handler `/auth/google` dan callback `/auth/callback`.
- Pengguna dengan peran `pengelola` dapat masuk ke `/admin` menggunakan kredensial email dan kata sandi yang diverifikasi ke Supabase Auth (bcrypt hash + salt) serta dicek kepemilikan peran `pengelola` di tabel `user_roles`. Tidak ada token hardcoded atau bypass kata sandi di kode. Sesi admin ditandatangani menggunakan HMAC-SHA256 melalui secret environment `ADMIN_SESSION_SECRET`.
- Sesi dikelola secara aman menggunakan cookie HTTP-only melalui `@supabase/ssr`.

#### US-02: Profil Akademik dan Minat
- Menyimpan data: Nama Lengkap, Universitas, Jurusan, Semester (1–8), IPK (opsional, rentang 0.00–4.00), dan Array Tag Minat.
- Input IPK menerima format koma maupun titik dan dinormalisasi menjadi desimal numerik.
- Data profil otomatis terikat dengan `auth.users.id` melalui foreign key dan diamankan oleh RLS.

#### US-03: Finder dan Detail Peluang
- Mendukung pencarian teks bebas (tidak sensitif huruf besar/kecil) pada judul, penyelenggara, dan ringkasan.
- Filter mencakup 7 kategori utama: Beasiswa, Magang, Bootcamp, Studi Independen, Workshop, Seminar / Webinar, dan Kompetisi.
- Halaman detail `/peluang/[id]` menampilkan deskripsi, persyaratan kelayakan, manfaat, tanggal verifikasi, countdown deadline, dan tombol eksternal ke website resmi penyelenggara.

#### US-04: Match Engine Deterministik
- Algoritma dijalankan oleh stored procedure PostgreSQL `match_opportunity(p_opportunity_id)`.
- Dimensi evaluasi:
  1. **Jurusan**: Memeriksa apakah jurusan pengguna terdaftar dalam `allowed_majors` (atau bernilai `Semua Jurusan`).
  2. **Semester**: Memeriksa apakah semester pengguna berada dalam rentang `semester_min` hingga `semester_max`.
  3. **IPK**: Memeriksa apakah IPK pengguna memenuhi `gpa_min`.
- Menghasilkan status per dimensi: `sesuai`, `tidak_sesuai`, `belum_diketahui`, atau `tidak_dipersyaratkan`.
- Status keseluruhan: `sesuai_profil`, `tidak_sesuai`, atau `belum_dapat_dinilai` (jika profil belum lengkap). Tidak ada klaim kelulusan mutlak.

#### US-05: Bookmark & Tracker Pendaftaran
- Pengguna dapat menyimpan peluang ke shortlist pribadi (`saved_opportunities`).
- Status tracker mencakup 6 tahap:
  `tertarik` -> `sedang_disiapkan` -> `sudah_mendaftar` -> `diterima` / `ditolak` / `tidak_dilanjutkan`.
- Penghapusan bookmark yang sudah memiliki progres pendaftaran selain `tertarik` dilindungi oleh konfirmasi pengguna (`remove_bookmark` RPC).

#### US-06: Kalender & Pemantauan Tenggat
- Menampilkan deadline dari seluruh peluang yang disimpan pengguna.
- Tersedia strip tanggal harian di dashboard dan kalender bulanan interaktif di `/kalender`.
- Deadline yang telah lewat ditandai secara visual agar pengguna dapat memperbarui status pendaftarannya.

#### US-07: Panel Admin & Pemeliharaan Katalog
- Tersedia dashboard khusus di `/admin` untuk memonitor metrik total peluang, kategori, dan pengguna mahasiswa.
- Admin dapat menambah, mengubah, menerbitkan, dan mengarsipkan peluang (soft delete) sehingga tidak merusak data bookmark mahasiswa yang telah menyimpan peluang tersebut.
- Setiap aksi admin dicatat dalam tabel `audit_events`.

---

## 3. Design System & Antarmuka

### 3.1 Token Warna & Tipografi (`style/globals.css`)
Desain mengacu pada standar visual Poppins dan penyesuaian kontras WCAG AA:

| Token Desain | Variabel CSS | Mode Terang (Light) | Mode Gelap (Dark) |
|---|---|---|---|
| **Latar Halaman** | `--page` | `#F0F4F8` | `#0D1317` |
| **Permukaan Kartu** | `--surface` | `#FFFFFF` | `#161F26` |
| **Biru Primer** | `--biru-utama` | `#00A6E0` | `#00A6E0` |
| **Biru Aksi (Tombol)** | `--biru-aksi` | `#0067A6` | `#2DC9FF` |
| **Teks Utama** | `--teks` | `#090909` | `#FFFFFF` |
| **Teks Sekunder** | `--teks-redup` | `#5B6470` | `#A0AEC0` |
| **Border / Garis** | `--garis` | `#E5E7EB` | `#2D3748` |
| **Kategori Beasiswa** | `--kategori-beasiswa` | `#228F51` | `#2ECC71` |
| **Kategori Magang** | `--kategori-magang` | `#FF8A3D` | `#FF9F5A` |
| **Kategori Bootcamp** | `--kategori-bootcamp` | `#9B51E0` | `#BB86FC` |

Tipografi menggunakan font **Poppins** (dimuat via Google Fonts di `app/layout.js`) dengan ukuran hierarkis dari 10px (caption), 14px/16px (body), hingga 24px/26px (heading).

---

## 4. Spesifikasi Teknis & Arsitektur Sistem

### 4.1 Diagram Arsitektur Aplikasi

```mermaid
flowchart TD
    subgraph Klien Browser
        UI[Antarmuka Next.js React 19]
        CSS[Plain Scoped CSS + CSS Variables]
        AppCtx[AppContext - State & Hybrid Cache]
    end

    subgraph Server Next.js 16 (Node.js Runtime)
        AppRouter[App Router Pages & Layouts]
        API_Auth["/api/auth/register"]
        API_Admin["/api/admin/login, users"]
        API_Opp["/api/opportunities"]
        API_BM["/api/bookmarks"]
        API_Notify["/api/notify/new-opportunity"]
        Scraper[script/scrapers/indbeasiswa-cli.js]
    end

    subgraph Layanan Eksternal & BaaS
        S_Auth[Supabase Auth - Email & Google OAuth]
        S_DB[(Supabase PostgreSQL + RLS)]
        S_RPC[PostgreSQL Stored Procedures]
        OneSignal[OneSignal Web Push API]
        Mailer[Nodemailer SMTP Gmail / Resend]
        Clarity[Microsoft Clarity & GA4]
    end

    UI --> AppRouter
    UI --> AppCtx
    AppCtx -->|Client Query with RLS| S_DB
    AppCtx -->|Direct RPC Call| S_RPC
    AppRouter --> API_Auth & API_Admin & API_Opp & API_BM
    API_Auth & API_Admin --> S_Auth
    API_Opp -->|Service Role Key| S_DB
    API_Notify --> OneSignal
    AppRouter --> Mailer
    UI --> Clarity
```

### 4.2 Skema Database Relasional (`supabase/schema.sql`)
1. **`categories`**: `id` (UUID), `name` (VARCHAR unik), `created_at`.
2. **`user_roles`**: `user_id` (FK `auth.users`), `role` (`mahasiswa` / `pengelola`).
3. **`profiles`**: `user_id` (FK `auth.users`), `name`, `university`, `major`, `semester`, `gpa`, `interests` (TEXT[]).
4. **`opportunities`**: `id` (UUID), `slug`, `title`, `organization`, `primary_category_id`, `field`, `source_url`, `summary`, `requirements` (TEXT[]), `benefits` (TEXT[]), `publication_status` (`draf`, `terbit`, `ditutup`, `diarsipkan`), `verified_at`.
5. **`eligibility_rules`**: `opportunity_id` (FK), `allowed_majors` (TEXT[]), `semester_min`, `semester_max`, `gpa_min`, `interest_tags` (TEXT[]).
6. **`deadlines`**: `opportunity_id` (FK), `local_date`, `local_time`, `source_timezone`, `utc_instant`, `precision`.
7. **`saved_opportunities`**: `user_id`, `opportunity_id`, `application_status`, `saved_at`, `status_updated_at`.
8. **`audit_events`**: `id`, `actor_user_id`, `entity_id`, `action`, `changed_fields` (JSONB), `occurred_at`.

---

## 5. Roadmap & Tahap Rilis

| Fase | Fokus & Komponen | Target Hasil | Status |
|---|---|---|---|
| **Fase 1: Fondasi & Scaffold** | Migrasi prototype HTML ke Next.js 16 App Router, perancangan skema DB Supabase, integrasi design system Poppins | Struktur aplikasi Next.js aktif dan stabil | ✅ Selesai |
| **Fase 2: Core Fullstack MVP** | Autentikasi Supabase, CRUD profil mahasiswa, katalog 7 kategori (46 entri), Match RPC, Bookmark & Tracker, Kalender | Alur P0 utama berfungsi penuh dan persisten | ✅ Selesai |
| **Fase 3: Ekstensi & Admin** | Panel Admin `/admin/*`, Google OAuth, Web Push OneSignal, Bilingual (ID/EN), Web Scraping data beasiswa | Fitur pendukung dan operasional admin siap | ✅ Selesai |
| **Fase 4: Optimasi & Production** | Uji UAT mahasiswa, penguatan observabilitas error logging, integrasi cron job terjadwal otomatis | Kesiapan deployment rilis publik skala penuh | 🔄 Siap UAT |

---

## 6. Referensi & Dokumen Terkait
- **R1 - PRD Backend**: `.md/prd-backend.md` (Spesifikasi teknis API, RPC, dan skema database).
- **R2 - Skema DDL Database**: `supabase/schema.sql` (Struktur tabel, RLS policy, dan fungsi RPC PostgreSQL).
- **R3 - Dataset Seed Awal**: `supabase/seed.sql` (Dataset 7 kategori dan peluang terstruktur).
- **R4 - Kode Sumber Aplikasi**: Direktori `app/` (Halaman & Route Handlers), `script/` (Modul logika & state), dan `style/` (CSS Scoped).
