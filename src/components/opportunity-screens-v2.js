"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useApp, useTr } from "@/src/components/app-provider";
import { AppShell, DeadlineLabel, DemoNote, getOpportunityBadgeLabel, Icon, OpportunityCard, OpportunityList } from "@/src/components/ui";
import { EmailConsentModal } from "@/src/components/email-consent-modal";
import { getProfileDisplayName, getProfileInitials } from "@/src/lib/profile";
import { calendarFilterLabel, calendarFilters, categories, categoryLabel, demoDeadline, demoReminders, fieldLabel, filterCalendarOpportunities, formatDate, hasCategory, isOpportunityRecommended, isOpportunityVisibleForStudent, opportunities as staticOpportunities } from "@/src/data/opportunities";
import { evaluateMatch } from "@/src/lib/match";
import { MatchCard } from "@/src/components/opportunity/MatchCard";
import { TrackerCard, ConfirmDeleteModal } from "@/src/components/opportunity/TrackerCard";
import { CategoryTabs } from "@/src/components/opportunity/CategoryTabs";
import { Reveal } from "@/src/components/layout/MotionPrimitives";
import { OpportunityDetailHero } from "@/src/components/opportunity/OpportunityDetailHero";
import { OpportunityRequirements } from "@/src/components/opportunity/OpportunityRequirements";
import { StickyApplyCTA } from "@/src/components/opportunity/StickyApplyCTA";
import { CalendarStrip } from "@/src/components/calendar/CalendarStrip";
import { CalendarGrid } from "@/src/components/calendar/CalendarGrid";
import { AgendaList } from "@/src/components/calendar/AgendaList";
import { CalendarChips } from "@/src/components/calendar/CalendarChips";
const AGENDA_DATA = {
    "2026-09-08": [
        { warna: "hijau", judul: "Djarum Beasiswa Plus", jenis: "Buka pendaftaran", id: "djarum", kategori: "Beasiswa" }
    ],
    "2026-09-17": [
        { warna: "merah", judul: "Beasiswa Bank Indonesia", jenis: "Batas pendaftaran", id: "beasiswa-bi", kategori: "Deadline" },
        { warna: "pink", judul: "AI-Enhanced Full Stack Developer", jenis: "Buka pendaftaran", id: "hacktiv8", kategori: "Bootcamp" }
    ],
    "2026-10-12": [
        { warna: "hijau", judul: "Beasiswa KIP Kuliah", jenis: "Buka pendaftaran", id: "kip-kuliah", kategori: "Beasiswa" }
    ],
    "2026-10-13": [
        { warna: "merah", judul: "Magang Bakti BCA", jenis: "Batas pendaftaran", id: "magang-bakti", kategori: "Deadline" },
        { warna: "hitam", judul: "Djarum Beasiswa Plus", jenis: "Pengumuman", id: "djarum", kategori: "Umum" }
    ],
    "2026-10-14": [
        { warna: "pink", judul: "AI-Enhanced Full Stack Developer", jenis: "Seleksi berkas", id: "hacktiv8", kategori: "Bootcamp" }
    ],
    "2026-10-15": [
        { warna: "hijau", judul: "Beasiswa Bank Indonesia", jenis: "Seleksi berkas", id: "beasiswa-bi", kategori: "Beasiswa" }
    ],
    "2026-10-16": [
        { warna: "ungu", judul: "Magang Data Analyst", jenis: "Wawancara", id: "magang-telkom", kategori: "Disimpan" }
    ],
    "2026-10-18": [
        { warna: "pink", judul: "AI-Enhanced Full Stack Developer", jenis: "Buka pendaftaran", id: "hacktiv8", kategori: "Bootcamp" }
    ],
    "2026-10-19": [
        { warna: "ungu", judul: "Magang Generasi Bertalenta", jenis: "Batas unggah berkas", id: "magenta", kategori: "Disimpan" },
        { warna: "pink", judul: "AI-Enhanced Full Stack Developer", jenis: "Pengumuman", id: "hacktiv8", kategori: "Bootcamp" }
    ],
    "2026-10-20": [
        { warna: "hitam", judul: "Beasiswa KIP Kuliah", jenis: "Pengumuman", id: "kip-kuliah", kategori: "Umum" },
        { warna: "ungu", judul: "Magang Bakti BCA", jenis: "Wawancara", id: "magang-bakti", kategori: "Disimpan" }
    ],
    "2026-10-21": [
        { warna: "oranye", judul: "Magang Data Analyst", jenis: "Batas lamaran", id: "magang-telkom", kategori: "Magang" }
    ],
    "2026-10-23": [
        { warna: "oranye", judul: "Magang Generasi Bertalenta", jenis: "Batas lamaran", id: "magenta", kategori: "Magang" },
        { warna: "merah", judul: "Web Dev & UI/UX", jenis: "Batas pendaftaran", id: "vinix7", kategori: "Deadline" },
        { warna: "pink", judul: "AI-Enhanced Full Stack Developer", jenis: "Batas pendaftaran", id: "hacktiv8", kategori: "Bootcamp" }
    ],
    "2026-10-25": [
        { warna: "pink", judul: "AI-Enhanced Full Stack Developer", jenis: "Mulai kegiatan", id: "hacktiv8", kategori: "Bootcamp" }
    ],
    "2026-11-05": [
        { warna: "oranye", judul: "Web Dev & UI/UX", jenis: "Batas lamaran", id: "vinix7", kategori: "Magang" }
    ],
    "2026-11-12": [
        { warna: "hijau", judul: "Beasiswa KIP Kuliah", jenis: "Seleksi berkas", id: "kip-kuliah", kategori: "Beasiswa" },
        { warna: "merah", judul: "Magang Bakti BCA", jenis: "Batas pendaftaran", id: "magang-bakti", kategori: "Deadline" }
    ],
    "2026-11-19": [
        { warna: "ungu", judul: "Magang Data Analyst", jenis: "Wawancara", id: "magang-telkom", kategori: "Disimpan" }
    ],
    "2026-12-02": [
        { warna: "pink", judul: "AI-Enhanced Full Stack Developer", jenis: "Buka pendaftaran", id: "hacktiv8", kategori: "Bootcamp" }
    ],
    "2026-12-15": [
        { warna: "hijau", judul: "Djarum Beasiswa Plus", jenis: "Pengumuman", id: "djarum", kategori: "Beasiswa" }
    ],
    "2026-12-31": [
        { warna: "hitam", judul: "Beasiswa Bank Indonesia", jenis: "Pengumuman", id: "beasiswa-bi", kategori: "Umum" }
    ]
};

const AGENDA_KATEGORI = {
    hijau: "Beasiswa",
    merah: "Deadline",
    pink: "Bootcamp",
    oranye: "Magang",
    ungu: "Disimpan",
    hitam: "Umum"
};

function formatKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
}

function getDayAgenda(date, filter = "Semua", saved = [], profile = null, oppList = staticOpportunities) {
    const key = formatKey(date);
    const staticItems = AGENDA_DATA[key] || [];

    // Sertakan batas pendaftaran dan milestone dari data peluang aktif
    const oppEvents = [];
    const activeOpps = oppList.filter((item) => isOpportunityVisibleForStudent(item) && item.status !== "Ditutup" && item.status !== "Diarsipkan");

    for (const item of activeOpps) {
        const catClass = item.category.toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-");
        const deadline = demoDeadline(item.demoDays);
        if (sameDay(deadline, date)) {
            oppEvents.push({
                warna: "merah",
                judul: item.title,
                jenis: "Batas pendaftaran",
                id: item.id,
                kategori: "Deadline",
            });
        }
        // Milestone Buka Pendaftaran
        const buka = demoDeadline(item.demoDays - 14);
        if (sameDay(buka, date)) {
            oppEvents.push({
                warna: "hijau",
                judul: item.title,
                jenis: "Buka pendaftaran",
                id: item.id,
                kategori: item.category,
            });
        }
        // Milestone Seleksi Berkas
        const seleksi = demoDeadline(item.demoDays + 4);
        if (sameDay(seleksi, date)) {
            oppEvents.push({
                warna: catClass,
                judul: item.title,
                jenis: "Seleksi berkas",
                id: item.id,
                kategori: item.category,
            });
        }
        // Milestone Pengumuman
        const pengumuman = demoDeadline(item.demoDays + 10);
        if (sameDay(pengumuman, date)) {
            oppEvents.push({
                warna: "hitam",
                judul: item.title,
                jenis: "Pengumuman",
                id: item.id,
                kategori: "Umum",
            });
        }
    }

    // Gabungkan tanpa duplikasi judul
    const allItems = [...staticItems];
    for (const opp of oppEvents) {
        if (!allItems.some(it => it.judul.toLowerCase() === opp.judul.toLowerCase() || (it.id && it.id === opp.id && it.jenis === opp.jenis))) {
            allItems.push(opp);
        }
    }

    if (!filter || filter === "Semua") return allItems;
    if (filter === "Beasiswa") return allItems.filter(it => it.warna === "hijau" || it.warna === "beasiswa" || it.kategori === "Beasiswa");
    if (filter === "Deadline") return allItems.filter(it => it.warna === "merah" || it.warna === "deadline" || it.kategori === "Deadline");
    if (filter === "Bootcamp") return allItems.filter(it => it.warna === "pink" || it.warna === "bootcamp" || it.kategori === "Bootcamp");
    if (filter === "Magang") return allItems.filter(it => it.warna === "oranye" || it.warna === "magang" || it.kategori === "Magang");
    if (filter === "Disimpan") return allItems.filter(it => it.warna === "ungu" || it.warna === "disimpan" || (it.id && saved.includes(it.id)));
    if (filter === "Rekomendasi") {
        return allItems.filter(it => {
            if (!it.id) return false;
            const opp = oppList.find(o => o.id === it.id);
            return opp ? isOpportunityRecommended(opp, profile?.major) : false;
        });
    }
    const normFilter = filter.toLowerCase().replace(/[^a-z0-9]/g, "-");
    return allItems.filter(it => it.kategori === filter || it.warna === normFilter);
}

function getDayDots(date, filter = "Semua", saved = [], profile = null, oppList = staticOpportunities) {
    const items = getDayAgenda(date, filter, saved, profile, oppList);
    if (items.length > 3) {
        return [{ warna: "hitam", kategori: "Semua", judul: "Semua" }];
    }
    const seen = new Set();
    const dots = [];
    for (const it of items) {
        const dotColor = it.warna;
        if (!seen.has(dotColor)) {
            seen.add(dotColor);
            dots.push(it);
        }
    }
    if (dots.length > 3) {
        return [{ warna: "hitam", kategori: "Semua", judul: "Semua" }];
    }
    return dots;
}

function sameDay(a, b) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}
function dayDots(date, items) {
    return Array.from(new Set(items.filter((item) => sameDay(demoDeadline(item.demoDays), date)).map((item) => item.category)));
}

export function DashboardScreen() {
    const { profile, saved, locale, calendarFilter, setCalendarFilter, deadlineAlerts, notifications = [], isAdminLoggedIn, opportunities = staticOpportunities } = useApp();
    const unreadNotifications = notifications.filter((item) => !item.read_at).length;
    const tr = useTr();
    const today = useMemo(() => new Date(), []);
    const [viewMonth, setViewMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
    const [selected, setSelected] = useState(() => new Date(today.getFullYear(), today.getMonth(), today.getDate()));
    const selectedDayRef = useRef(null);
    const reminders = deadlineAlerts ? demoReminders(saved) : [];
    const displayName = getProfileDisplayName(profile, isAdminLoggedIn, tr);
    const initials = getProfileInitials(profile, isAdminLoggedIn);

    const currentYear = viewMonth.getFullYear();
    const currentMonth = viewMonth.getMonth();
    const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate();
    const monthDays = Array.from({ length: totalDays }, (_, i) => new Date(currentYear, currentMonth, i + 1));

    const shiftMonth = (delta) => {
        setViewMonth((prev) => {
            const next = new Date(prev.getFullYear(), prev.getMonth() + delta, 1);
            setSelected(new Date(next.getFullYear(), next.getMonth(), 1));
            return next;
        });
    };

    const goToToday = () => {
        const now = new Date();
        setSelected(new Date(now.getFullYear(), now.getMonth(), now.getDate()));
        setViewMonth(new Date(now.getFullYear(), now.getMonth(), 1));
    };

    const monthTitle = new Intl.DateTimeFormat(locale === "en" ? "en-US" : "id-ID", { month: "long", year: "numeric" }).format(viewMonth);
    const dayNames = locale === "en" ? ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] : ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

    const currentAgenda = getDayAgenda(selected, calendarFilter, saved, profile, opportunities);

    useEffect(() => {
        if (selectedDayRef.current) {
            const timer = setTimeout(() => {
                selectedDayRef.current?.scrollIntoView({
                    behavior: "smooth",
                    inline: "center",
                    block: "nearest"
                });
            }, 60);
            return () => clearTimeout(timer);
        }
    }, [selected, viewMonth]);

    const recommendedList = useMemo(() => {
        const active = opportunities.filter((item) => isOpportunityVisibleForStudent(item) && item.status !== "Ditutup" && item.status !== "Diarsipkan");
        const matches = active.filter((item) => isOpportunityRecommended(item, profile.major));
        const others = active.filter((item) => !matches.includes(item));
        return [...matches, ...others].slice(0, 8);
    }, [opportunities, profile.major]);

    return <AppShell>
    <EmailConsentModal />
    <header className="kepala top-header dashboard-header">
      <span className="avatar avatar-small" aria-hidden="true">{initials}</span>
      <div className="identitas greeting">
        <p className="hai"><span>{tr("Hai,", "Hi,")}</span></p>
        <h1 className="nama">{displayName}</h1>
      </div>
      <div className="aksi-kepala">
        <Link className="ikon-tombol icon-link dashboard-notification-link" href="/notifikasi" aria-label={unreadNotifications ? `${tr("Notifikasi", "Notifications")}, ${unreadNotifications} belum dibaca` : tr("Notifikasi", "Notifications")}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"/><path d="M10 21h4"/></svg>
          {unreadNotifications > 0 && <span className="notification-badge" aria-hidden="true">{unreadNotifications > 99 ? "99+" : unreadNotifications}</span>}
        </Link>
        <Link className="ikon-tombol icon-link" href="/peluang" aria-label={tr("Cari peluang", "Search opportunities")}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.8-3.8" />
          </svg>
        </Link>
        <Link className="ikon-tombol icon-link" href="/pengaturan" aria-label={tr("Filter peluang", "Filter opportunities")}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M3 8h18M3 16h18" />
            <circle cx="15" cy="8" r="2.5" fill="currentColor" />
            <circle cx="9" cy="16" r="2.5" fill="currentColor" />
          </svg>
        </Link>
      </div>
    </header>

    <main className="screen-main">
      <DemoNote />
      {reminders.length > 0 && <Link className="dashboard-reminder" href="/pengaturan/notifikasi">◷ {tr("Ada deadline tersimpan dalam 3 hari", "A saved deadline is within 3 days")} <span aria-hidden="true">›</span></Link>}

      <Reveal delay={40}>
        <CalendarStrip
          selected={selected}
          onSelectDate={setSelected}
          viewMonth={viewMonth}
          onShiftMonth={shiftMonth}
          onGoToToday={goToToday}
        />
      </Reveal>

      <Reveal as="section" delay={90} className="rekomendasi section-space" aria-labelledby="judul-rekomendasi">
        <div className="judul-bagian section-heading">
          <h2 id="judul-rekomendasi">
            {profile.major ? `${tr("Rekomendasi untuk", "Recommended for")} ${profile.major}` : tr("Rekomendasi untuk kamu", "Featured Opportunities")}
          </h2>
          <Link className="lihat-semua" href="/peluang">
            {tr("Lihat Semua", "See All")}{" "}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
        <OpportunityList items={recommendedList} />
      </Reveal>
    </main>
  </AppShell>;
}
export function CatalogScreen() {
    const { locale, profile, opportunities = staticOpportunities } = useApp();
    const tr = useTr();
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("Semua");
    const [field, setField] = useState("Semua bidang");
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        if (typeof window === "undefined") return;
        const param = new URLSearchParams(window.location.search).get("kategori");
        if (param && categories.includes(param)) {
            setCategory(param);
        }
    }, []);
    const fields = ["Semua bidang", ...Array.from(new Set(opportunities.map((item) => item.field)))];
    const filtered = useMemo(() => {
        const list = opportunities
            .filter((item) => isOpportunityVisibleForStudent(item) && item.status !== "Ditutup" && item.status !== "Diarsipkan")
            .filter((item) => {
                const text = `${item.title} ${item.organization} ${item.summary} ${item.summaryEn}`.toLocaleLowerCase();
                return (category === "Semua" || hasCategory(item, category)) && (field === "Semua bidang" || item.field === field) && text.includes(query.trim().toLocaleLowerCase());
            });
        return list.slice().sort((a, b) => {
            const aRec = isOpportunityRecommended(a, profile?.major) ? 1 : 0;
            const bRec = isOpportunityRecommended(b, profile?.major) ? 1 : 0;
            return bRec - aRec;
        });
    }, [opportunities, query, category, field, profile?.major]);
    const reset = () => { setQuery(""); setCategory("Semua"); setField("Semua bidang"); };
    return <AppShell><header className="top-header search-header"><Link href="/dashboard" className="back-link" aria-label={tr("Kembali ke dashboard", "Back to dashboard")}><svg width="18" height="14" viewBox="0 0 20 15" fill="currentColor" aria-hidden="true"><path d="M7.91901 1.94806C8.02954 1.84507 8.11819 1.72087 8.17968 1.58287C8.24117 1.44487 8.27423 1.2959 8.2769 1.14485C8.27956 0.993792 8.25178 0.843748 8.19519 0.703666C8.13861 0.563583 8.05439 0.436333 7.94757 0.329505C7.84074 0.222676 7.71349 0.13846 7.57341 0.081878C7.43332 0.0252965 7.28328 -0.00249009 7.13223 0.000175084C6.98117 0.00284026 6.8322 0.0359026 6.6942 0.0973905C6.5562 0.158878 6.432 0.247532 6.32901 0.358062L0.32901 6.35806C0.118334 6.569 0 6.85494 0 7.15306C0 7.45119 0.118334 7.73712 0.32901 7.94806L6.32901 13.9481C6.432 14.0586 6.5562 14.1472 6.6942 14.2087C6.8322 14.2702 6.98117 14.3033 7.13223 14.3059C7.28328 14.3086 7.43332 14.2808 7.57341 14.2242C7.71349 14.1677 7.84074 14.0834 7.94757 13.9766C8.05439 13.8698 8.13861 13.7425 8.19519 13.6025C8.25178 13.4624 8.27956 13.3123 8.2769 13.1613C8.27423 13.0102 8.24117 12.8613 8.17968 12.7233C8.11819 12.5853 8.02954 12.4611 7.91901 12.3581L3.83901 8.27806H18.374C18.6724 8.27806 18.9585 8.15954 19.1695 7.94856C19.3805 7.73758 19.499 7.45143 19.499 7.15306C19.499 6.85469 19.3805 6.56855 19.1695 6.35757C18.9585 6.14659 18.6724 6.02806 18.374 6.02806H3.83901L7.91901 1.94806Z"/></svg></Link><label className="search-box"><span className="sr-only">{tr("Cari peluang", "Search opportunities")}</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={tr("Cari beasiswa, magang...", "Search scholarships, internships...")}/><Icon name="search.svg"/></label><button type="button" className="icon-button" aria-label={tr("Tampilkan filter bidang", "Show field filter")} aria-expanded={showFilters} onClick={() => setShowFilters(!showFilters)}><Icon name="settings.jpg"/></button></header><main className="screen-main"><DemoNote /><div className="filter-row"><CategoryTabs selected={category} onSelect={setCategory}/></div>{showFilters && <div className="filter-panel"><label htmlFor="field-filter">{tr("Bidang", "Field")}</label><select id="field-filter" value={field} onChange={(event) => setField(event.target.value)}>{fields.map((item) => <option key={item} value={item}>{item === "Semua bidang" ? tr("Semua bidang", "All fields") : fieldLabel(item, locale)}</option>)}</select></div>}<p className="result-count">{filtered.length} {tr("peluang ditemukan", "opportunities found")}</p>{filtered.length ? <OpportunityList items={filtered} displayCategory={category === "Semua" ? undefined : category}/> : <div className="empty-state"><span aria-hidden="true">×</span><h1>{tr("Peluang Tidak Ditemukan", "No Opportunities Found")}</h1><p>{tr("Tidak ada peluang yang sesuai dengan kata kunci atau filter yang dipilih.", "No opportunities match your keyword or filters.")}</p><button type="button" className="primary-button" onClick={reset}>{tr("Hapus filter", "Clear Filters")}</button></div>}</main></AppShell>;
}
export function DetailScreen({ id }) {
    const { saved, toggleSaved, locale, profile, opportunities = staticOpportunities } = useApp();
    const tr = useTr();
    const item = opportunities.find((opportunity) => opportunity.id === id);
    if (!item)
        return <AppShell><main className="screen-main empty-state"><h1>{tr("Peluang tidak ditemukan", "Opportunity not found")}</h1><Link href="/peluang" className="primary-button">{tr("Kembali ke daftar", "Back to list")}</Link></main></AppShell>;
    
    if (!isOpportunityVisibleForStudent(item)) {
        return (
            <AppShell>
                <main className="screen-main empty-state" style={{ padding: "60px 16px", textAlign: "center" }}>
                    <div style={{ fontSize: "2.8rem", marginBottom: "14px" }} aria-hidden="true">⏳</div>
                    <h1 style={{ fontSize: "1.6rem", fontWeight: 800 }}>{tr("Pendaftaran Telah Ditutup", "Registration Closed")}</h1>
                    <p style={{ margin: "10px auto 24px", maxWidth: "440px", color: "var(--teks-redup)", lineHeight: 1.5 }}>
                        {tr(
                            "Program ini telah melewati batas waktu pendaftaran lebih dari 2 hari yang lalu dan tidak lagi aktif bagi pendaftar baru.",
                            "This opportunity has passed its application deadline by more than 2 days and is no longer active for new applicants."
                        )}
                    </p>
                    <Link href="/peluang" className="primary-button">{tr("Cari Peluang Lainnya", "Find Other Opportunities")}</Link>
                </main>
            </AppShell>
        );
    }

    const isSaved = saved.includes(id);
    const handleSave = () => toggleSaved(id);
    const isRecommended = isOpportunityRecommended(item, profile?.major);
    const catClass = item.category.toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-");
    const isUrgent = item.demoDays <= 3;
    const deadlineText =
        item.demoDays < 0
            ? `${Math.abs(item.demoDays)} ${tr("Hari Lalu", "Days Ago")}`
            : item.demoDays === 0
            ? tr("Hari Ini", "Today")
            : `${item.demoDays} ${tr("Hari", "Days")}`;

    return (
        <AppShell>
            <main className="detail-screen screen-main">
                <div className="detail-top">
                    <Link href="/peluang" className="text-back">
                        <span className="back-icon-box" aria-hidden="true">
                            <svg width="18" height="14" viewBox="0 0 20 15" fill="currentColor" aria-hidden="true">
                                <path d="M7.91901 1.94806C8.02954 1.84507 8.11819 1.72087 8.17968 1.58287C8.24117 1.44487 8.27423 1.2959 8.2769 1.14485C8.27956 0.993792 8.25178 0.843748 8.19519 0.703666C8.13861 0.563583 8.05439 0.436333 7.94757 0.329505C7.84074 0.222676 7.71349 0.13846 7.57341 0.081878C7.43332 0.0252965 7.28328 -0.00249009 7.13223 0.000175084C6.98117 0.00284026 6.8322 0.0359026 6.6942 0.0973905C6.5562 0.158878 6.432 0.247532 6.32901 0.358062L0.32901 6.35806C0.118334 6.569 0 6.85494 0 7.15306C0 7.45119 0.118334 7.73712 0.32901 7.94806L6.32901 13.9481C6.432 14.0586 6.5562 14.1472 6.6942 14.2087C6.8322 14.2702 6.98117 14.3033 7.13223 14.3059C7.28328 14.3086 7.43332 14.2808 7.57341 14.2242C7.71349 14.1677 7.84074 14.0834 7.94757 13.9766C8.05439 13.8698 8.13861 13.7425 8.19519 13.6025C8.25178 13.4624 8.27956 13.3123 8.2769 13.1613C8.27423 13.0102 8.24117 12.8613 8.17968 12.7233C8.11819 12.5853 8.02954 12.4611 7.91901 12.3581L3.83901 8.27806H18.374C18.6724 8.27806 18.9585 8.15954 19.1695 7.94856C19.3805 7.73758 19.499 7.45143 19.499 7.15306C19.499 6.85469 19.3805 6.56855 19.1695 6.35757C18.9585 6.14659 18.6724 6.02806 18.374 6.02806H3.83901L7.91901 1.94806Z"/>
                            </svg>
                        </span>
                        <span>{tr("Kembali", "Back")}</span>
                    </Link>
                    <button type="button" className={`detail-save-btn ${isSaved ? "saved" : ""}`} onClick={handleSave} aria-pressed={isSaved}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill={isSaved ? "#f43f5e" : "none"} stroke={isSaved ? "#f43f5e" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 20.3C10 18.6 3.5 13.9 3.5 9.2a4.7 4.7 0 0 1 8.5-2.9 4.7 4.7 0 0 1 8.5 2.9c0 4.7-6.5 9.4-8.5 11.1Z"/>
                        </svg>
                        <span>{isSaved ? tr("Tersimpan", "Saved") : tr("Simpan", "Save")}</span>
                    </button>
                </div>

                <DemoNote />

                <article>
                    <header className="detail-hero kartu-peluang">
                        <div className="card-badges meta-atas">
                            {isRecommended && (
                                <span className="badge badge-rekomendasi badge-blue">
                                    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                        <path d="M12 2.5c.6 4.7 4.8 8.9 9.5 9.5-4.7.6-8.9 4.8-9.5 9.5-.6-4.7-4.8-8.9-9.5-9.5 4.7-.6 8.9-4.8 9.5-9.5Z"/>
                                    </svg> {tr("REKOMENDASI", "FEATURED")}
                                </span>
                            )}
                            <span className={`badge kat-${catClass} badge-${catClass}`}>
                                {categoryLabel(item.category, locale)}
                            </span>
                            {item.alsoCategories?.map((extra) => {
                                const extraClass = extra.toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-");
                                return <span key={extra} className={`badge kat-${extraClass} badge-${extraClass}`}>{categoryLabel(extra, locale)}</span>;
                            })}
                            <span className={`badge badge-tenggat badge-time ${isUrgent ? "mendesak badge-time-urgent" : ""}`}>
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                                    <circle cx="12" cy="12" r="9"/><path d="M12 7.5v4.5l3 2"/>
                                </svg> {deadlineText}
                            </span>
                        </div>
                        <h1 className="detail-hero-title">{item.title}</h1>
                        <p className="organisasi card-org">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M3 21h18M8 8h3M8 12h3M8 16h3"/>
                            </svg> {item.organization}
                        </p>
                        <div className="detail-deadline-row">
                            <DeadlineLabel opportunity={item}/>
                        </div>
                    </header>

                    {/* Evaluasi Kecocokan (Match Engine) */}
                    <Reveal delay={60}>
                        <MatchCard opportunity={item} profile={profile} locale={locale} />
                    </Reveal>

                    <Reveal as="section" delay={110} className="detail-body">
                        <h2>{tr("DESKRIPSI", "DESCRIPTION")}</h2>
                        <p>{locale === "en" ? item.summaryEn : item.summary}</p>
                        {item.referenceOnly && (
                            <p className="form-hint">{tr("Periksa program dan jadwal pendaftaran terbaru pada situs resmi penyelenggara.", "Check current programs and schedules on the official provider site.")}</p>
                        )}
                        {item.requirements.length > 0 && (
                            <>
                                <h3>{tr("Persyaratan utama", "Main Requirements")}</h3>
                                <ul>{(locale === "en" ? item.requirementsEn : item.requirements).map((requirement) => <li key={requirement}>{requirement}</li>)}</ul>
                            </>
                        )}
                        {item.benefits && (
                            <>
                                <h3>{tr("Manfaat", "Benefits")}</h3>
                                <ul>{(locale === "en" ? item.benefitsEn : item.benefits)?.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul>
                            </>
                        )}
                        <p className="form-hint">{item.requirements.length > 0 ? tr("Syarat dan tanggal ini adalah contoh. Periksa informasi terkini pada situs penyelenggara.", "These requirements and dates are examples. Check current information on the provider's site.") : tr("Tanggal ini hanya contoh. Periksa jadwal terbaru pada situs penyelenggara.", "This date is only an example. Check the latest schedule on the provider's site.")}</p>
                    </Reveal>

                    <div className="detail-sticky-cta">
                        <a className="primary-button official-link" href={item.sourceUrl} target="_blank" rel="noopener noreferrer">
                            {tr("Kunjungi Website Resmi", "Visit Official Website")} ↗
                        </a>
                    </div>
                </article>
            </main>
        </AppShell>
    );
}

export function SavedScreen() {
    const { saved, savedStatuses = {}, updateApplicationStatus, toggleSaved, opportunities = staticOpportunities, locale } = useApp();
    const tr = useTr();
    const [category, setCategory] = useState("Semua");
    const [query, setQuery] = useState("");
    const [confirmDeleteOpp, setConfirmDeleteOpp] = useState(null);

    const items = opportunities.filter((item) =>
        saved.includes(item.id) &&
        isOpportunityVisibleForStudent(item) &&
        (category === "Semua" || hasCategory(item, category)) &&
        `${item.title} ${item.organization}`.toLocaleLowerCase().includes(query.toLocaleLowerCase())
    );

    const handleDeleteClick = (item) => {
        const currentStatus = savedStatuses[item.id] || "tertarik";
        if (currentStatus !== "tertarik") {
            setConfirmDeleteOpp(item);
        } else {
            toggleSaved(item.id);
        }
    };

    const confirmDelete = () => {
        if (confirmDeleteOpp) {
            toggleSaved(confirmDeleteOpp.id);
            setConfirmDeleteOpp(null);
        }
    };

    return (
        <AppShell>
            <header className="top-header title-header">
                <h1>{tr("Tersimpan & Tracker", "Saved & Tracker")}</h1>
                <label className="saved-search">
                    <span className="sr-only">{tr("Cari peluang tersimpan", "Search saved opportunities")}</span>
                    <Icon name="search.svg"/>
                    <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={tr("Cari", "Search")}/>
                </label>
            </header>
            <main className="screen-main">
                <DemoNote />
                <CategoryTabs selected={category} onSelect={setCategory}/>
                {items.length ? (
                    <div className="saved-grid">
                        {items.map((item) => (
                            <TrackerCard
                                key={item.id}
                                opportunity={item}
                                currentStatus={savedStatuses[item.id] || "tertarik"}
                                onStatusChange={updateApplicationStatus}
                                onDeleteRequest={handleDeleteClick}
                                locale={locale}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <h2>{tr("Belum ada peluang tersimpan", "No Saved Opportunities")}</h2>
                        <p>{tr("Simpan peluang dari daftar untuk memantau status dan deadline-nya di sini.", "Save opportunities from the catalog to track status and deadlines here.")}</p>
                        <Link className="primary-button" href="/peluang">{tr("Cari peluang", "Find Opportunities")}</Link>
                    </div>
                )}
            </main>

            {confirmDeleteOpp && (
                <ConfirmDeleteModal
                    opportunity={confirmDeleteOpp}
                    onCancel={() => setConfirmDeleteOpp(null)}
                    onConfirm={confirmDelete}
                />
            )}
        </AppShell>
    );
}
export function CalendarScreen() {
    const { locale } = useApp();
    const tr = useTr();
    const today = useMemo(() => new Date(), []);
    const [viewMonth, setViewMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
    const [selected, setSelected] = useState(() => new Date(today.getFullYear(), today.getMonth(), today.getDate()));

    const shiftMonth = (delta) => {
        setViewMonth((prev) => {
            const next = new Date(prev.getFullYear(), prev.getMonth() + delta, 1);
            setSelected(new Date(next.getFullYear(), next.getMonth(), 1));
            return next;
        });
    };

    const goToToday = () => {
        const now = new Date();
        setSelected(new Date(now.getFullYear(), now.getMonth(), now.getDate()));
        setViewMonth(new Date(now.getFullYear(), now.getMonth(), 1));
    };

    const selectDate = (date) => {
        setSelected(date);
        if (date.getMonth() !== viewMonth.getMonth() || date.getFullYear() !== viewMonth.getFullYear()) {
            setViewMonth(new Date(date.getFullYear(), date.getMonth(), 1));
        }
    };

    return (
        <AppShell>
            <header className="kepala top-header">
                <Link href="/dashboard" className="ikon-tombol icon-link back-link" aria-label={tr("Kembali ke dashboard", "Back to dashboard")}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m15 18-6-6 6-6" />
                    </svg>
                </Link>
                <h1 className="judul-kepala title-header">{tr("Kalender", "Calendar")}</h1>
                <Link href="/peluang" className="ikon-tombol icon-link" aria-label={tr("Cari", "Search")}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-3.8-3.8" />
                    </svg>
                </Link>
            </header>

            <main className="screen-main">
                <DemoNote />

                {/* Grid kalender bulanan modular */}
                <Reveal delay={40}>
                    <CalendarGrid
                        selected={selected}
                        onSelectDate={selectDate}
                        viewMonth={viewMonth}
                        onShiftMonth={shiftMonth}
                        onGoToToday={goToToday}
                    />
                </Reveal>

                {/* Chip filter kategori */}
                <Reveal delay={80}>
                    <CalendarChips />
                </Reveal>

                {/* Agenda tanggal terpilih modular */}
                <Reveal delay={120}>
                    <AgendaList selected={selected} mode="cards" />
                </Reveal>
            </main>
        </AppShell>
    );
}
