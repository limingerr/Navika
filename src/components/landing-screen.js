"use client";
import Link from "next/link";
import { useTr } from "@/src/components/app-provider";
import { Brand } from "@/src/components/layout/Brand";

const featureItems = [
  {
    number: "01",
    title: "Temukan dengan konteks",
    titleEn: "Find with context",
    body: "Cari lewat kata kunci, kategori, bidang, dan semester. Katalognya merangkum beasiswa, magang, bootcamp, studi independen, workshop, seminar, dan kompetisi.",
    bodyEn: "Search by keyword, category, field, and semester. The catalog covers scholarships, internships, bootcamps, independent study, workshops, seminars, and competitions.",
  },
  {
    number: "02",
    title: "Periksa kecocokan",
    titleEn: "Check the fit",
    body: "Jurusan, semester, dan IPK dinilai satu per satu. Setiap hasil disertai alasan, jadi kamu tahu apa yang sudah sesuai dan apa yang perlu dicek.",
    bodyEn: "Major, semester, and GPA are assessed one by one. Every result comes with a reason, so you know what fits and what needs a closer look.",
  },
  {
    number: "03",
    title: "Simpan dan beri status",
    titleEn: "Save and track progress",
    body: "Tandai peluang yang menarik, lalu catat progresnya dari tertarik sampai diterima atau tidak dilanjutkan.",
    bodyEn: "Mark opportunities worth pursuing, then track progress from interested to accepted or discontinued.",
  },
  {
    number: "04",
    title: "Pantau tenggat",
    titleEn: "Watch the deadlines",
    body: "Deadline tersusun di kalender bulanan dan mingguan. Atur juga pengingat agar tidak bergantung pada catatan terpisah.",
    bodyEn: "Deadlines sit in monthly and weekly calendar views. Set reminders so nothing depends on a separate note.",
  },
];

const matchRows = [
  {
    label: "Jurusanmu",
    labelEn: "Your major",
    status: "Sesuai",
    statusEn: "Matches",
  },
  {
    label: "Semestermu",
    labelEn: "Your semester",
    status: "Dalam rentang",
    statusEn: "In range",
  },
  {
    label: "IPK-mu",
    labelEn: "Your GPA",
    status: "Memenuhi",
    statusEn: "Meets minimum",
  },
];

export function LandingScreen() {
  const tr = useTr();
  const year = new Date().getFullYear();

  return (
    <main className="landing-page" id="konten">
      <header className="landing-header page-width">
        <Brand />
        <nav className="landing-nav" aria-label={tr("Navigasi halaman", "Page navigation")}>
          <a href="#fitur">{tr("Fitur", "Features")}</a>
          <a href="#cara-kerja">{tr("Cara kerja", "How it works")}</a>
        </nav>
        <div className="landing-header-actions">
          <Link className="landing-login" href="/masuk">
            {tr("Masuk", "Sign In")}
          </Link>
          <Link className="landing-header-cta" href="/daftar">
            {tr("Daftar", "Sign Up")}
          </Link>
        </div>
      </header>

      <section className="landing-hero page-width" aria-labelledby="landing-title">
        <div className="landing-hero-copy">
          <p className="landing-kicker">
            {tr(
              "Untuk beasiswa, magang, bootcamp, dan kompetisi",
              "For scholarships, internships, bootcamps, and competitions"
            )}
          </p>
          <h1 id="landing-title">
            {tr(
              "Peluang yang cocok, bukan sekadar yang ramai.",
              "Opportunities that fit, not just the loudest ones."
            )}
          </h1>
          <p className="landing-lead">
            {tr(
              "Isi jurusan, semester, dan IPK di profilmu. NAVIKA memakai data itu untuk menunjukkan peluang yang relevan, lengkap dengan alasan kecocokannya.",
              "Add your major, semester, and GPA to your profile. NAVIKA uses that to surface relevant opportunities, with the reason behind every match."
            )}
          </p>
          <div className="landing-actions">
            <Link className="landing-primary" href="/daftar">
              {tr("Daftar gratis", "Sign Up Free")}
            </Link>
            <Link className="landing-secondary" href="/masuk">
              {tr("Masuk", "Sign In")}
            </Link>
          </div>
          <p className="landing-hero-note">
            {tr(
              "Gratis untuk mahasiswa. Profil bisa diubah kapan saja.",
              "Free for students. Update your profile whenever you need."
            )}
          </p>
        </div>

        <div className="landing-hero-visual">
          <div className="landing-art">
            <img
              src="/asset/asset-ilustrasi-belajar.png"
              alt={tr(
                "Ilustrasi mahasiswa membaca buku",
                "Illustration of a student reading a book"
              )}
            />
          </div>
          <div className="landing-art-note">
            <span>{tr("Match engine", "Match engine")}</span>
            <strong>{tr("Jurusan, semester, IPK", "Major, semester, GPA")}</strong>
          </div>
        </div>
      </section>

      <section className="landing-features" id="fitur" aria-labelledby="fitur-title">
        <div className="page-width landing-features-layout">
          <div className="landing-section-intro">
            <p className="landing-section-label">{tr("Fitur", "Features")}</p>
            <h2 id="fitur-title">
              {tr(
                "Dari mencari sampai menindaklanjuti.",
                "From search to follow-through."
              )}
            </h2>
            <p>
              {tr(
                "NAVIKA mengikuti alur keputusanmu, bukan menambah daftar tautan baru.",
                "NAVIKA follows how you decide, instead of adding another pile of links."
              )}
            </p>
          </div>

          <ol className="landing-feature-list">
            {featureItems.map((item) => (
              <li key={item.number}>
                <span className="landing-feature-number" aria-hidden="true">
                  {item.number}
                </span>
                <div>
                  <h3>{tr(item.title, item.titleEn)}</h3>
                  <p>{tr(item.body, item.bodyEn)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="landing-match page-width" id="cara-kerja" aria-labelledby="match-title">
        <div className="landing-match-copy">
          <p className="landing-section-label">{tr("Cara kerja Match", "How Match works")}</p>
          <h2 id="match-title">
            {tr(
              "Tiga syarat. Tiga jawaban yang bisa kamu periksa.",
              "Three requirements. Three answers you can check."
            )}
          </h2>
          <p>
            {tr(
              "Match di NAVIKA bekerja dengan aturan yang sama untuk semua peluang. Tidak ada skor yang datang dari tebakan.",
              "Match in NAVIKA applies the same rules to every opportunity. No score comes from guesswork."
            )}
          </p>
          <ul className="landing-match-points">
            <li>
              <strong>{tr("Jurusan", "Major")}</strong>
              <span>
                {tr(
                  "Program terbuka untuk jurusanmu atau khusus bidang tertentu.",
                  "The program is open to your major or limited to a specific field."
                )}
              </span>
            </li>
            <li>
              <strong>{tr("Semester", "Semester")}</strong>
              <span>
                {tr(
                  "Posisimu berada di dalam rentang yang diminta.",
                  "Your position falls within the requested range."
                )}
              </span>
            </li>
            <li>
              <strong>{tr("IPK", "GPA")}</strong>
              <span>
                {tr(
                  "Nilaimu memenuhi ambang minimum yang tercantum.",
                  "Your grade meets the listed minimum threshold."
                )}
              </span>
            </li>
          </ul>
          <Link className="landing-text-link" href="/peluang">
            {tr("Buka katalog peluang", "Open the opportunity catalog")}
          </Link>
        </div>

        <aside className="landing-match-demo" aria-labelledby="match-demo-title">
          <div className="landing-demo-head">
            <div>
              <p className="landing-demo-label">{tr("Ilustrasi", "Illustration")}</p>
              <h3 id="match-demo-title">{tr("Contoh evaluasi", "Sample evaluation")}</h3>
            </div>
            <span className="landing-demo-tag">{tr("Tanpa AI", "No AI")}</span>
          </div>

          <dl className="landing-demo-rows">
            {matchRows.map((row) => (
              <div key={row.labelEn}>
                <dt>{tr(row.label, row.labelEn)}</dt>
                <dd>
                  <span className="landing-demo-check" aria-hidden="true">
                    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m3.2 8.4 3 3 6.6-7" />
                    </svg>
                  </span>
                  {tr(row.status, row.statusEn)}
                </dd>
              </div>
            ))}
          </dl>

          <p className="landing-demo-note">
            {tr(
              "Setiap status mengikuti syarat yang tercantum di halaman peluang.",
              "Each status follows the requirements listed on the opportunity page."
            )}
          </p>
        </aside>
      </section>

      <section className="landing-final" aria-labelledby="landing-final-title">
        <div className="page-width landing-final-layout">
          <div>
            <h2 id="landing-final-title">
              {tr(
                "Mulai dari profil yang kamu punya.",
                "Start with the profile you already have."
              )}
            </h2>
            <p>
              {tr(
                "Satu akun untuk mencari, menilai, menyimpan, dan memantau peluang. Gratis untuk mahasiswa.",
                "One account to find, evaluate, save, and track opportunities. Free for students."
              )}
            </p>
          </div>
          <div className="landing-final-actions">
            <Link className="landing-final-cta" href="/daftar">
              {tr("Buat akun gratis", "Create a free account")}
            </Link>
            <Link className="landing-final-login" href="/masuk">
              {tr("Sudah punya akun? Masuk", "Already have an account? Sign in")}
            </Link>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="page-width landing-footer-layout">
          <div className="landing-footer-brand">
            <Brand />
            <p>
              {tr(
                "Pencari peluang mahasiswa. Pendaftaran tetap dilakukan di situs resmi penyelenggara.",
                "An opportunity finder for students. Applications are still submitted on the organizer's official site."
              )}
            </p>
          </div>
          <div className="landing-footer-links">
            <Link href="/peluang">{tr("Katalog", "Catalog")}</Link>
            <Link href="/masuk">{tr("Masuk", "Sign In")}</Link>
            <Link href="/daftar">{tr("Daftar", "Sign Up")}</Link>
          </div>
          <p className="landing-footer-copy">
            {tr(`Hak cipta ${year} NAVIKA`, `Copyright ${year} NAVIKA`)}
          </p>
        </div>
      </footer>
    </main>
  );
}
