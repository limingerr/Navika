"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { useApp, useTr } from "@/src/components/app-provider";
import { formatDate } from "@/src/data/opportunities";
import { CalendarChips } from "./CalendarChips";
import { AgendaList } from "./AgendaList";
import { getDayDots, sameDay } from "./calendar-utils";

export function CalendarStrip({
  selected,
  onSelectDate,
  viewMonth,
  onShiftMonth,
  onGoToToday,
}) {
  const { locale, calendarFilter, saved, profile, opportunities } = useApp();
  const tr = useTr();
  const selectedDayRef = useRef(null);
  const today = new Date();

  const currentYear = viewMonth.getFullYear();
  const currentMonth = viewMonth.getMonth();
  const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate();
  const monthDays = Array.from(
    { length: totalDays },
    (_, i) => new Date(currentYear, currentMonth, i + 1)
  );

  const monthTitle = new Intl.DateTimeFormat(locale === "en" ? "en-US" : "id-ID", {
    month: "long",
    year: "numeric",
  }).format(viewMonth);

  const dayNames =
    locale === "en"
      ? ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
      : ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

  useEffect(() => {
    if (selectedDayRef.current) {
      const timer = setTimeout(() => {
        selectedDayRef.current?.scrollIntoView({
          behavior: "smooth",
          inline: "center",
          block: "nearest",
        });
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [selected, viewMonth]);

  return (
    <section className="kartu-kalender date-panel" aria-labelledby="judul-bulan">
      <div className="nav-bulan date-panel-head">
        <button
          className="ikon-bulan"
          type="button"
          onClick={() => onShiftMonth(-1)}
          aria-label={tr("Bulan sebelumnya", "Previous month")}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m15 5-7 7 7 7" />
          </svg>
        </button>

        <div className="judul-bulan-wrap">
          <h2 className="judul-bulan" id="judul-bulan" aria-live="polite">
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

        <Link className="ikon-bulan" href="/kalender" aria-label={tr("Buka kalender penuh", "Open full calendar")}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="16" rx="3" />
            <path d="M8 3v4M16 3v4M3 10.5h18" />
          </svg>
        </Link>

        <button
          className="ikon-bulan"
          type="button"
          onClick={() => onShiftMonth(1)}
          aria-label={tr("Bulan berikutnya", "Next month")}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 5 7 7-7 7" />
          </svg>
        </button>
      </div>

      <CalendarChips />

      <ol className="strip-hari date-strip" aria-label={tr("Tanggal kalender", "Calendar dates")}>
        {monthDays.map((day) => {
          const isFirst = day.getDate() === 1;
          const isSelected = sameDay(day, selected);
          const isDayToday = sameDay(day, today);
          const dots = getDayDots(day, calendarFilter, saved, profile, opportunities);

          return (
            <li key={day.getTime()} className={isFirst ? "awal-bulan" : ""}>
              <button
                ref={isSelected ? selectedDayRef : null}
                type="button"
                className={`hari ${isSelected ? "terpilih selected" : ""}${isDayToday && !isSelected ? " hari-ini today" : ""}`}
                onClick={() => onSelectDate(day)}
                aria-label={formatDate(day, locale)}
                aria-current={isSelected ? "date" : undefined}
              >
                <span className="angka">{day.getDate()}</span>
                <span className="nama-hari">{dayNames[day.getDay()]}</span>
                <span className="titik-baris" aria-hidden="true">
                  {dots.map((item, idx) => (
                    <span key={idx} className={`titik titik-${item.warna} dot-${item.warna}`} />
                  ))}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <AgendaList mode="simple" selected={selected} />
    </section>
  );
}
