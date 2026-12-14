"use client";
import Link from "next/link";
import { useApp, useTr } from "@/src/components/app-provider";
import { formatDate } from "@/src/data/opportunities";
import { getOpportunityBadgeLabel, OpportunityCard } from "@/src/components/opportunity/OpportunityCard";
import { AGENDA_KATEGORI, getDayAgenda, sameDay } from "./calendar-utils";

export function AgendaList({ selected, mode = "cards" }) {
  const { locale, calendarFilter, saved, toggleSaved, profile, opportunities } = useApp();
  const tr = useTr();
  const today = new Date();

  const currentAgenda = getDayAgenda(selected, calendarFilter, saved, profile, opportunities);
  const isToday = sameDay(selected, today);

  const agendaTitle = isToday
    ? tr("Agenda Hari Ini", "Today's Agenda")
    : `${selected.getDate()} ${new Intl.DateTimeFormat(locale === "en" ? "en-US" : "id-ID", {
        month: "long",
      }).format(selected)} ${selected.getFullYear()}`;

  if (mode === "simple") {
    // Mode strip di Dashboard
    return (
      <div className="agenda date-agenda" id="agenda-tanggal" aria-live="polite">
        {currentAgenda.length > 0 ? (
          <ul className="agenda-daftar">
            {currentAgenda.map((item, idx) => (
              <li key={idx} className="agenda-baris">
                <span
                  className={`titik titik-${item.warna} dot-${item.warna}`}
                  aria-hidden="true"
                />
                <div className="agenda-teks">
                  <span className="agenda-judul">
                    {item.id ? (
                      <Link href={`/peluang/${item.id}`}>{item.judul}</Link>
                    ) : (
                      item.judul
                    )}
                  </span>
                  <span className="agenda-meta">
                    {AGENDA_KATEGORI[item.warna] || item.kategori} · {item.jenis}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="agenda-kosong">
            {tr("Belum ada agenda pada", "No agenda on")} {formatDate(selected, locale)}.
          </p>
        )}
      </div>
    );
  }

  // Mode kartu penuh di /kalender
  return (
    <section className="bagian-agenda calendar-agenda" aria-labelledby="judul-agenda">
      <h2 className="judul-agenda" id="judul-agenda">
        {agendaTitle}
      </h2>
      <div id="isi-agenda" className="agenda-konten" aria-live="polite">
        {currentAgenda.length > 0 ? (
          <div className="agenda-daftar-kartu opportunity-grid">
            {currentAgenda.map((item, idx) => {
              const opp =
                opportunities.find((o) => o.id === item.id) ||
                opportunities.find((o) => o.title.toLowerCase() === item.judul.toLowerCase());

              if (opp) {
                return (
                  <OpportunityCard
                    key={opp.id + "-" + idx}
                    opportunity={opp}
                    displayCategory={item.kategori || AGENDA_KATEGORI[item.warna]}
                  />
                );
              }

              const isSaved = item.id && saved.includes(item.id);
              const titleLen = (item.judul || "").length;
              const titleClass =
                titleLen <= 20
                  ? "judul-xl"
                  : titleLen <= 32
                  ? "judul-lg"
                  : titleLen > 44
                  ? "judul-sm"
                  : "judul-md";

              return (
                <article key={idx} className="kartu-agenda kartu-peluang opportunity-card">
                  <div className="meta-atas card-badges">
                    <span className="badge badge-rekomendasi badge-blue">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 2.5c.6 4.7 4.8 8.9 9.5 9.5-4.7.6-8.9 4.8-9.5 9.5-.6-4.7-4.8-8.9-9.5-9.5Z" />
                      </svg>{" "}
                      {tr("REKOMENDASI", "FEATURED")}
                    </span>
                    <span className={`badge kat-${item.warna} badge-${item.warna}`}>
                      {getOpportunityBadgeLabel(item.kategori || AGENDA_KATEGORI[item.warna] || "Umum", item.judul, locale)}
                    </span>
                    <span className="badge badge-tenggat badge-time">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7.5v4.5l3 2" />
                      </svg>{" "}
                      1 {tr("Hari", "Day")}
                    </span>
                  </div>
                  <h3 className={`judul-peluang ${titleClass}`}>{item.judul}</h3>
                  <p className="organisasi card-org">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M3 21h18" />
                    </svg>{" "}
                    {item.jenis}
                  </p>
                  <div className="aksi-kartu card-actions">
                    <button
                      type="button"
                      className={`simpan heart-button ${isSaved ? "tersimpan saved" : ""}`}
                      onClick={() => item.id && toggleSaved(item.id)}
                      aria-label={`${isSaved ? tr("Hapus dari", "Remove from") : tr("Simpan ke", "Save to")} ${tr("Tersimpan", "Saved")}: ${item.judul}`}
                      aria-pressed={isSaved}
                    >
                      <svg width="26" height="26" viewBox="0 0 24 24" fill={isSaved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 20.3C10 18.6 3.5 13.9 3.5 9.2a4.7 4.7 0 0 1 8.5-2.9 4.7 4.7 0 0 1 8.5 2.9c0 4.7-6.5 9.4-8.5 11.1Z" />
                      </svg>
                    </button>
                    <Link
                      href={item.id ? `/peluang/${item.id}` : "/peluang"}
                      className="tombol-detail detail-pill"
                    >
                      {tr("Cek detail", "View details")}{" "}
                      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                        <circle cx="10" cy="10" r="10" fill="currentColor" />
                        <path d="m8 5.8 4.2 4.2L8 14.2" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="agenda-kosong no-agenda">
            {tr("Belum ada agenda pada tanggal ini.", "No agenda on this date.")}
          </p>
        )}
      </div>
    </section>
  );
}
