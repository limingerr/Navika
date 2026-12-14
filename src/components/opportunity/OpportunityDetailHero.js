"use client";
import { useApp, useTr } from "@/src/components/app-provider";
import { categoryLabel, isOpportunityRecommended } from "@/src/data/opportunities";
import { DeadlineLabel } from "@/src/components/ui";

export function OpportunityDetailHero({ opportunity }) {
  const { profile, locale } = useApp();
  const tr = useTr();

  const isRecommended = isOpportunityRecommended(opportunity, profile?.major);
  const catClass = opportunity.category.toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-");
  const isUrgent = opportunity.demoDays <= 3;
  const deadlineText =
    opportunity.demoDays < 0
      ? `${Math.abs(opportunity.demoDays)} ${tr("Hari Lalu", "Days Ago")}`
      : opportunity.demoDays === 0
      ? tr("Hari Ini", "Today")
      : `${opportunity.demoDays} ${tr("Hari", "Days")}`;

  return (
    <header className="detail-hero kartu-peluang">
      <div className="card-badges meta-atas">
        {isRecommended && (
          <span className="badge badge-rekomendasi badge-blue">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2.5c.6 4.7 4.8 8.9 9.5 9.5-4.7.6-8.9 4.8-9.5 9.5-.6-4.7-4.8-8.9-9.5-9.5Z" />
            </svg>{" "}
            {tr("REKOMENDASI", "FEATURED")}
          </span>
        )}
        <span className={`badge kat-${catClass} badge-${catClass}`}>
          {categoryLabel(opportunity.category, locale)}
        </span>
        {opportunity.alsoCategories?.map((extra) => {
          const extraClass = extra.toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-");
          return (
            <span key={extra} className={`badge kat-${extraClass} badge-${extraClass}`}>
              {categoryLabel(extra, locale)}
            </span>
          );
        })}
        <span className={`badge badge-tenggat badge-time ${isUrgent ? "mendesak badge-time-urgent" : ""}`}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7.5v4.5l3 2" />
          </svg>{" "}
          {deadlineText}
        </span>
      </div>

      <h1 className="detail-hero-title">{opportunity.title}</h1>

      <p className="organisasi card-org">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M3 21h18M8 8h3M8 12h3M8 16h3" />
        </svg>{" "}
        {opportunity.organization}
      </p>

      <div className="detail-deadline-row">
        <DeadlineLabel opportunity={opportunity} />
      </div>
    </header>
  );
}
