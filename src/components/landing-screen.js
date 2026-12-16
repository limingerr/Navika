"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useApp, useTr } from "@/src/components/app-provider";
import { Brand } from "@/src/components/layout/Brand";
import { Reveal, ScrollProgressBar, useScrolled } from "@/src/components/layout/MotionPrimitives";
import { categories, categoryLabel, opportunities as staticOpportunities } from "@/src/data/opportunities";
import { evaluateMatch } from "@/src/lib/match";
import { resolveTheme } from "@/src/lib/i18n";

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

const matchProfiles = [
  {
    id: "informatika",
    label: "Informatika · Sem 5 · IPK 3,60",
    labelEn: "Informatics · Sem 5 · GPA 3.60",
    profile: { major: "Informatika", semester: 5, gpa: "3.60", interest: "Software Engineering" },
  },
  {
    id: "manajemen",
    label: "Manajemen · Sem 3 · IPK 3,10",
    labelEn: "Management · Sem 3 · GPA 3.10",
    profile: { major: "Manajemen", semester: 3, gpa: "3.10", interest: "Bisnis" },
  },
  {
    id: "kosong",
    label: "Profil belum diisi",
    labelEn: "Empty profile",
    profile: { major: "", semester: "", gpa: "", interest: "" },
  },
];

export function LandingScreen() {
  const { locale, theme, setTheme, opportunities = staticOpportunities } = useApp();
  const tr = useTr();
  const year = new Date().getFullYear();
  const scrolled = useScrolled(20);
  const resolvedTheme = resolveTheme(theme);

  const catalogCategories = useMemo(
    () => categories.filter((c) => c !== "Semua"),
    []
  );
  const [activeCategory, setActiveCategory] = useState("Beasiswa");
  const [activeProfileId, setActiveProfileId] = useState("informatika");
  const [activeOppIndex, setActiveOppIndex] = useState(0);

  const activeCategoryItems = useMemo(
    () =>
      opportunities
        .filter((item) => item.category === activeCategory)
        .slice(0, 3),
    [opportunities, activeCategory]
  );

  const sampleOpportunities = useMemo(() => {
    const picked = [
      opportunities.find((o) => o.id === "djarum"),
      opportunities.find((o) => o.id === "bangkit-academy"),
      opportunities.find((o) => o.id === "vinix7"),
    ].filter(Boolean);
    return picked.length ? picked : opportunities.slice(0, 3);
  }, [opportunities]);

  const activePreset =
    matchProfiles.find((p) => p.id === activeProfileId) || matchProfiles[0];
  const activeOpp =
    sampleOpportunities[activeOppIndex] || sampleOpportunities[0];
  const evaluation = useMemo(
    () => evaluateMatch(activeOpp, activePreset.profile, locale),
    [activeOpp, activePreset, locale]
  );

  const statusBadgeText = {
    sesuai_profil: tr("Sesuai profil", "Matches profile"),
    tidak_sesuai: tr("Perlu cek syarat", "Check requirements"),
    belum_dapat_dinilai: tr("Profil belum lengkap", "Incomplete profile"),
    tanpa_syarat_terstruktur: tr("Terbuka untuk semua", "Open for all"),
  }[evaluation.overallStatus];

  const dimStatusLabel = (status) => {
    if (status === "sesuai") return tr("Sesuai", "Matches");
    if (status === "tidak_sesuai") return tr("Belum sesuai", "Mismatch");
    if (status === "belum_diketahui") return tr("Belum diisi", "Missing");
    return tr("Terbuka", "Open");
  };

  const toggleThemeMode = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <main className="landing-page" id="konten">
      <ScrollProgressBar label={tr("Progres gulir halaman", "Page scroll progress")} />

      <header className={`landing-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="page-width landing-header-inner">
          <Brand />
          <nav className="landing-nav" aria-label={tr("Navigasi halaman", "Page navigation")}>
            <a href="#kategori">{tr("Kategori", "Categories")}</a>
            <a href="#fitur">{tr("Alur fitur", "Features")}</a>
            <a href="#cara-kerja">{tr("Cara kerja Match", "How Match works")}</a>
          </nav>
          <div className="landing-header-actions">
            <button
              type="button"
              className="landing-theme-toggle"
              onClick={toggleThemeMode}
              aria-label={
                resolvedTheme === "dark"
                  ? tr("Ganti ke mode terang", "Switch to light mode")
                  : tr("Ganti ke mode gelap", "Switch to dark mode")
              }
            >
              {resolvedTheme === "dark" ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2m-7.07-15.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2m-15.07 7.07 1.41-1.41m11.32-11.32 1.41-1.41" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
              <span className="landing-theme-label">
                {resolvedTheme === "dark" ? tr("Terang", "Light") : tr("Gelap", "Dark")}
              </span>
            </button>
            <Link className="landing-login" href="/masuk">
              {tr("Masuk", "Sign In")}
            </Link>
            <Link className="landing-header-cta" href="/daftar">
              {tr("Daftar", "Sign Up")}
            </Link>
          </div>
        </div>
      </header>

      <section className="landing-hero page-width" aria-labelledby="landing-title">
        <div className="landing-hero-copy landing-enter-copy">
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
              {tr("Buat akun gratis", "Create free account")}
            </Link>
            <Link className="landing-secondary" href="/peluang">
              {tr("Lihat katalog peluang", "Browse catalog")}
            </Link>
          </div>
          <p className="landing-hero-note">
            {tr(
              `Tersedia ${opportunities.length} peluang terkurasi dalam ${catalogCategories.length} kategori. Pendaftaran tetap di situs resmi penyelenggara.`,
              `Includes ${opportunities.length} curated opportunities across ${catalogCategories.length} categories. Applications happen on official organizer sites.`
            )}
          </p>
        </div>

        <div className="landing-hero-visual landing-enter-visual">
          <div className="landing-art">
            <img
              src="/asset/asset-ilustrasi-belajar.png"
              width={700}
              height={800}
              fetchPriority="high"
              alt={tr(
                "Ilustrasi mahasiswa membaca buku di kursi sambil mencari peluang",
                "Illustration of a student reading while exploring opportunities"
              )}
            />
          </div>
          <div className="landing-art-note">
            <span>{tr("Match Engine deterministik", "Deterministic Match Engine")}</span>
            <strong>{tr("Menilai jurusan, semester, dan IPK", "Evaluates major, semester, and GPA")}</strong>
          </div>
        </div>
      </section>

      <section className="landing-catalog" id="kategori" aria-labelledby="kategori-title">
        <div className="page-width">
          <Reveal className="landing-catalog-head">
            <div>
              <p className="landing-section-label">{tr("Katalog terkurasi", "Curated catalog")}</p>
              <h2 id="kategori-title">
                {tr(
                  `${opportunities.length} peluang di ${catalogCategories.length} kategori aktif.`,
                  `${opportunities.length} opportunities across ${catalogCategories.length} active categories.`
                )}
              </h2>
            </div>
            <Link className="landing-text-link" href={`/peluang?kategori=${encodeURIComponent(activeCategory)}`}>
              {tr(`Buka kategori ${categoryLabel(activeCategory, locale)}`, `Open ${categoryLabel(activeCategory, locale)} catalog`)}
            </Link>
          </Reveal>

          <Reveal delay={80}>
            <div className="landing-category-tabs" role="tablist" aria-label={tr("Pilih kategori peluang", "Choose opportunity category")}>
              {catalogCategories.map((cat) => {
                const count = opportunities.filter((item) => item.category === cat).length;
                const active = cat === activeCategory;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`landing-cat-tab ${active ? "is-active" : ""}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    <span>{categoryLabel(cat, locale)}</span>
                    <span className="landing-cat-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="landing-preview-grid" aria-live="polite">
            {activeCategoryItems.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 55}>
                <article className="landing-preview-card">
                  <div className="landing-preview-meta">
                    <span className="landing-preview-org">{item.organization}</span>
                    <span className="landing-preview-field">{item.field}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{locale === "en" ? item.summaryEn : item.summary}</p>
                  <Link className="landing-preview-link" href={`/peluang/${item.id}`}>
                    {tr("Periksa syarat & detail", "Check requirements & details")}
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="landing-features" id="fitur" aria-labelledby="fitur-title">
        <div className="page-width landing-features-layout">
          <Reveal className="landing-section-intro">
            <p className="landing-section-label">{tr("Alur produk", "Product flow")}</p>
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
          </Reveal>

          <ol className="landing-feature-list">
            {featureItems.map((item, idx) => (
              <Reveal as="li" key={item.number} delay={idx * 60}>
                <span className="landing-feature-number" aria-hidden="true">
                  {item.number}
                </span>
                <div>
                  <h3>{tr(item.title, item.titleEn)}</h3>
                  <p>{tr(item.body, item.bodyEn)}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="landing-match page-width" id="cara-kerja" aria-labelledby="match-title">
        <Reveal className="landing-match-copy">
          <p className="landing-section-label">{tr("Cara kerja Match", "How Match works")}</p>
          <h2 id="match-title">
            {tr(
              "Tiga syarat. Tiga jawaban yang bisa kamu periksa.",
              "Three requirements. Three answers you can check."
            )}
          </h2>
          <p>
            {tr(
              "Match di NAVIKA memakai aturan deterministik yang sama untuk semua peluang. Coba ubah profil simulasi di sebelah kanan untuk melihat hasilnya secara langsung.",
              "Match in NAVIKA applies the same deterministic rules to every opportunity. Switch the sample profile beside this to see live results."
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
        </Reveal>

        <Reveal delay={90} className="landing-match-demo" as="aside" aria-labelledby="match-demo-title">
          <div className="landing-demo-head">
            <div>
              <p className="landing-demo-label">{tr("Simulasi langsung", "Live simulation")}</p>
              <h3 id="match-demo-title">{activeOpp?.title || tr("Contoh evaluasi", "Sample evaluation")}</h3>
            </div>
            <span className={`landing-demo-tag status-${evaluation.overallStatus}`}>
              {statusBadgeText}
            </span>
          </div>

          <div className="landing-demo-controls">
            <div className="landing-demo-group">
              <span className="landing-control-title">{tr("Profil mahasiswa:", "Student profile:")}</span>
              <div className="landing-pill-row" role="group" aria-label={tr("Pilih profil simulasi", "Select sample profile")}>
                {matchProfiles.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    className={`landing-preset-btn ${activeProfileId === preset.id ? "is-active" : ""}`}
                    onClick={() => setActiveProfileId(preset.id)}
                    aria-pressed={activeProfileId === preset.id}
                  >
                    {tr(preset.label, preset.labelEn)}
                  </button>
                ))}
              </div>
            </div>

            <div className="landing-demo-group">
              <span className="landing-control-title">{tr("Program yang diuji:", "Opportunity tested:")}</span>
              <div className="landing-pill-row" role="group" aria-label={tr("Pilih program simulasi", "Select sample opportunity")}>
                {sampleOpportunities.map((opp, idx) => (
                  <button
                    key={opp.id}
                    type="button"
                    className={`landing-preset-btn ${activeOppIndex === idx ? "is-active" : ""}`}
                    onClick={() => setActiveOppIndex(idx)}
                    aria-pressed={activeOppIndex === idx}
                  >
                    {opp.title}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <dl className="landing-demo-rows" aria-live="polite">
            {[evaluation.dimensions.major, evaluation.dimensions.semester, evaluation.dimensions.gpa].map((dim) => (
              <div key={dim.label}>
                <dt>
                  <strong>{dim.label}</strong>
                  <small>{dim.reason}</small>
                </dt>
                <dd className={`dim-state-${dim.status}`}>
                  <span className="landing-demo-check" aria-hidden="true">
                    {dim.status === "tidak_sesuai" ? (
                      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="m4 4 8 8M12 4l-8 8" />
                      </svg>
                    ) : dim.status === "belum_diketahui" ? (
                      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M8 5v3.5M8 11.2h.01" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m3.2 8.4 3 3 6.6-7" />
                      </svg>
                    )}
                  </span>
                  {dimStatusLabel(dim.status)}
                </dd>
              </div>
            ))}
          </dl>

          <p className="landing-demo-note">
            {tr(
              "Dievaluasi langsung oleh fungsi evaluateMatch() sesuai aturan syarat di katalog NAVIKA.",
              "Evaluated live by evaluateMatch() using the requirements listed in the NAVIKA catalog."
            )}
          </p>
        </Reveal>
      </section>

      <section className="landing-final" aria-labelledby="landing-final-title">
        <Reveal className="page-width landing-final-layout">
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
        </Reveal>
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
