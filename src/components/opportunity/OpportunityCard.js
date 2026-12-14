"use client";
import Link from "next/link";
import { useApp, useTr } from "@/src/components/app-provider";
import { categoryLabel, isOpportunityRecommended } from "@/src/data/opportunities";

export function getOpportunityBadgeLabel(catName, title, locale) {
  if (!catName) return "";
  const cleanCat = String(catName).trim();
  if (
    cleanCat.toLowerCase() === "studi independen" ||
    cleanCat.toLowerCase() === "studi-independen" ||
    cleanCat.toLowerCase() === "stupen"
  ) {
    return "Stupen";
  }
  if (
    cleanCat.toLowerCase() === "seminar / webinar" ||
    cleanCat.toLowerCase() === "seminar/webinar" ||
    cleanCat.toLowerCase() === "seminar" ||
    cleanCat.toLowerCase() === "webinar"
  ) {
    const titleLower = (title || "").toLowerCase();
    if (titleLower.includes("webinar")) return "Webinar";
    if (titleLower.includes("seminar")) return "Seminar";
    return "Webinar";
  }
  return categoryLabel(catName, locale);
}

export function OpportunityCard({ opportunity, displayCategory }) {
  const { profile, saved, toggleSaved, locale } = useApp();
  const tr = useTr();

  const isSaved = saved.includes(opportunity.id);
  const isRecommended = isOpportunityRecommended(opportunity, profile?.major);
  const catName = displayCategory ?? opportunity.category;
  const catClass = catName.toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-");
  const badgeLabel = getOpportunityBadgeLabel(catName, opportunity.title, locale);
  const badgeClass = badgeLabel.toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-");
  const isUrgent = opportunity.demoDays <= 3;
  const deadlineText =
    opportunity.demoDays < 0
      ? `${Math.abs(opportunity.demoDays)} ${tr("Hari Lalu", "Days Ago")}`
      : opportunity.demoDays === 0
      ? tr("Hari Ini", "Today")
      : `${opportunity.demoDays} ${tr("Hari", "Days")}`;

  const titleLength = (opportunity.title || "").length;
  let titleSizeClass = "judul-md";
  if (titleLength <= 20) {
    titleSizeClass = "judul-xl";
  } else if (titleLength <= 32) {
    titleSizeClass = "judul-lg";
  } else if (titleLength > 44) {
    titleSizeClass = "judul-sm";
  }

  return (
    <article className="kartu-peluang opportunity-card">
      <div className="meta-atas card-badges">
        {isRecommended && (
          <span className="badge badge-rekomendasi badge-blue">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2.5c.6 4.7 4.8 8.9 9.5 9.5-4.7.6-8.9 4.8-9.5 9.5-.6-4.7-4.8-8.9-9.5-9.5 4.7-.6 8.9-4.8 9.5-9.5Z" />
            </svg>{" "}
            {tr("REKOMENDASI", "FEATURED")}
          </span>
        )}
        <span className={`badge kat-${catClass} badge-${catClass} kat-${badgeClass} badge-${badgeClass}`}>
          {badgeLabel}
        </span>
        <span className={`badge badge-tenggat badge-time ${isUrgent ? "mendesak badge-time-urgent" : ""}`}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7.5v4.5l3 2" />
          </svg>{" "}
          {deadlineText}
        </span>
      </div>

      <h3 className={`judul-peluang ${titleSizeClass}`}>{opportunity.title}</h3>

      <p className="organisasi card-org">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M3 21h18M8 8h3M8 12h3M8 16h3" />
        </svg>{" "}
        {opportunity.organization}
      </p>

      <div className="aksi-kartu card-actions">
        <button
          type="button"
          className={`simpan heart-button ${isSaved ? "tersimpan saved" : ""}`}
          onClick={() => toggleSaved(opportunity.id)}
          aria-label={`${isSaved ? tr("Hapus dari", "Remove from") : tr("Simpan ke", "Save to")} ${tr("Tersimpan", "Saved")}: ${opportunity.title}`}
          aria-pressed={isSaved}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill={isSaved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 20.3C10 18.6 3.5 13.9 3.5 9.2a4.7 4.7 0 0 1 8.5-2.9 4.7 4.7 0 0 1 8.5 2.9c0 4.7-6.5 9.4-8.5 11.1Z" />
          </svg>
        </button>

        <Link className="tombol-detail detail-pill" href={`/peluang/${opportunity.id}`}>
          {tr("Cek detail", "View details")}{" "}
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="10" cy="10" r="10" fill="currentColor" />
            <path d="m8 5.8 4.2 4.2L8 14.2" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </article>
  );
}

export function OpportunityList({ items, displayCategory }) {
  return (
    <div className="opportunity-grid">
      {items.map((item) => (
        <OpportunityCard key={item.id} opportunity={item} displayCategory={displayCategory} />
      ))}
    </div>
  );
}
