"use client";
import { useApp, useTr } from "@/src/components/app-provider";
import { calendarFilterLabel, calendarFilters } from "@/src/data/opportunities";

export function CalendarChips() {
  const { calendarFilter, setCalendarFilter, locale } = useApp();
  const tr = useTr();

  const onWheel = (e) => {
    if (e.deltaY !== 0 && !e.deltaX) {
      e.currentTarget.scrollLeft += e.deltaY;
    }
  };

  return (
    <div
      className="calendar-chips chip-baris"
      role="group"
      aria-label={tr("Filter agenda", "Agenda filters")}
      onWheel={onWheel}
    >
      {calendarFilters.map((filter) => {
        const chipClass = filter.toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-");
        const isSelected = calendarFilter === filter;
        const label =
          filter === "Rekomendasi"
            ? `✧ ${calendarFilterLabel(filter, locale)}`
            : calendarFilterLabel(filter, locale);

        return (
          <button
            key={filter}
            type="button"
            className={
              `chip calendar-chip chip-${chipClass}` + (isSelected ? " terpilih selected" : "")
            }
            aria-pressed={isSelected}
            onClick={() =>
              setCalendarFilter(isSelected && filter !== "Semua" ? "Semua" : filter)
            }
          >
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
