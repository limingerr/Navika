"use client";
import { useApp, useTr } from "@/script/app-provider";
import { demoDeadline, formatDate } from "@/script/opportunities";

export { Icon, ActionIcon } from "@/components/layout/Icon";
export { Brand, DemoNote } from "@/components/layout/Brand";
export { MainNav } from "@/components/layout/MainNav";
export { AppShell } from "@/components/layout/AppShell";
export { OpportunityCard, OpportunityList } from "@/components/opportunity/OpportunityCard";
export { MatchCard } from "@/components/opportunity/MatchCard";
export { TrackerCard, ConfirmDeleteModal } from "@/components/opportunity/TrackerCard";
export { CategoryTabs } from "@/components/opportunity/CategoryTabs";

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
