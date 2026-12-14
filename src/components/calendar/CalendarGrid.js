"use client";
import { useApp, useTr } from "@/src/components/app-provider";
import { formatDate } from "@/src/data/opportunities";
import { getDayDots, sameDay } from "./calendar-utils";

export function CalendarGrid({
  selected,
  onSelectDate,
  viewMonth,
  onShiftMonth,
  onGoToToday,
}) {
  const { locale, calendarFilter, saved, profile, opportunities } = useApp();
  const tr = useTr();
  const today = new Date();

  const currentYear = viewMonth.getFullYear();
  const currentMonth = viewMonth.getMonth();

  const monthTitle = new Intl.DateTimeFormat(locale === "en" ? "en-US" : "id-ID", {
    month: "long",
    year: "numeric",
  }).format(viewMonth);

  const awal = new Date(currentYear, currentMonth, 1).getDay();
  const total = new Date(currentYear, currentMonth + 1, 0).getDate();

  const rows = [];
  let tgl = 1 - awal;
  for (let baris = 0; baris < 6; baris++) {
    if (tgl > total) break;
    const row = [];
    for (let kol = 0; kol < 7; kol++, tgl++) {
      const cellDate = new Date(currentYear, currentMonth, tgl);
      const inMonth = tgl >= 1 && tgl <= total;
      row.push({
        date: cellDate,
        dayNumber: cellDate.getDate(),
        inMonth,
      });
    }
    rows.push(row);
  }

  const weekdays =
    locale === "en"
      ? [
          { abbr: "Sun", full: "Sunday" },
          { abbr: "Mon", full: "Monday" },
          { abbr: "Tue", full: "Tuesday" },
          { abbr: "Wed", full: "Wednesday" },
          { abbr: "Thu", full: "Thursday" },
          { abbr: "Fri", full: "Friday" },
          { abbr: "Sat", full: "Saturday" },
        ]
      : [
          { abbr: "Min", full: "Minggu" },
          { abbr: "Sen", full: "Senin" },
          { abbr: "Sel", full: "Selasa" },
          { abbr: "Rab", full: "Rabu" },
          { abbr: "Kam", full: "Kamis" },
          { abbr: "Jum", full: "Jumat" },
          { abbr: "Sab", full: "Sabtu" },
        ];

  return (
    <section className="kartu-kalender calendar-panel" aria-labelledby="bulan-kalender">
      <nav className="nav-bulan calendar-heading" aria-label={tr("Navigasi bulan", "Month navigation")}>
        <button
          className="ikon-bulan"
          id="btn-prev"
          type="button"
          onClick={() => onShiftMonth(-1)}
          aria-label={tr("Bulan sebelumnya", "Previous month")}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m15 5-7 7 7 7" />
          </svg>
        </button>

        <div className="judul-bulan-wrap">
          <h2 className="judul-bulan" id="bulan-kalender" aria-live="polite">
            {monthTitle}
          </h2>
          <button
            type="button"
            className="tombol-hari-ini"
            onClick={onGoToToday}
            aria-label={tr("Kembali ke hari ini", "Go to today")}
          >
            {tr("Hari Ini", "Today")}
          </button>
        </div>

        <button
          className="ikon-bulan"
          id="btn-next"
          type="button"
          onClick={() => onShiftMonth(1)}
          aria-label={tr("Bulan berikutnya", "Next month")}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 5 7 7-7 7" />
          </svg>
        </button>
      </nav>

      <table className="grid-kalender" role="grid" aria-labelledby="bulan-kalender">
        <thead>
          <tr>
            {weekdays.map((w) => (
              <th key={w.abbr} scope="col" abbr={w.full}>
                {w.abbr}
              </th>
            ))}
          </tr>
        </thead>
        <tbody id="badan-kalender">
          {rows.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((cell) => {
                const dots = getDayDots(cell.date, calendarFilter, saved, profile, opportunities);
                const isSelected = sameDay(cell.date, selected);
                const isDayToday = sameDay(cell.date, today);

                let cellClass = "sel-hari";
                if (!cell.inMonth) cellClass += " luar-bulan not-in-month";
                if (isSelected) cellClass += " terpilih selected";
                if (isDayToday && !isSelected) cellClass += " hari-ini today";

                return (
                  <td key={cell.date.getTime()}>
                    <button
                      type="button"
                      className={cellClass}
                      onClick={() => onSelectDate(cell.date)}
                      aria-label={formatDate(cell.date, locale)}
                      aria-current={isSelected ? "date" : undefined}
                    >
                      <span className="angka">{cell.dayNumber}</span>
                      <span className="titik-baris" aria-hidden="true">
                        {dots.map((item, idx) => (
                          <span
                            key={idx}
                            className={`titik titik-${item.warna} dot-${item.warna}`}
                          />
                        ))}
                      </span>
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
