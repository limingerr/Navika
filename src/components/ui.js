"use client";
import { useApp, useTr } from "@/src/components/app-provider";
import { demoDeadline, formatDate } from "@/src/data/opportunities";

export { Icon, ActionIcon } from "@/src/components/layout/Icon";
export { Brand, DemoNote } from "@/src/components/layout/Brand";
export { MainNav } from "@/src/components/layout/MainNav";
export { AppShell } from "@/src/components/layout/AppShell";
export { OpportunityCard, OpportunityList, getOpportunityBadgeLabel } from "@/src/components/opportunity/OpportunityCard";
export { MatchCard } from "@/src/components/opportunity/MatchCard";
export { TrackerCard, ConfirmDeleteModal } from "@/src/components/opportunity/TrackerCard";
export { CategoryTabs } from "@/src/components/opportunity/CategoryTabs";

export function DeadlineLabel({ opportunity }) {
  const { locale } = useApp();
  const tr = useTr();
  return (
    <>
      <strong>{tr("Batas pendaftaran:", "Application deadline:")}</strong>{" "}
      {formatDate(demoDeadline(opportunity.demoDays), locale)}
    </>
  );
}
