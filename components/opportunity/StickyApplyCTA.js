"use client";
import { useTr } from "@/script/app-provider";

export function StickyApplyCTA({ sourceUrl }) {
  const tr = useTr();

  return (
    <div className="detail-sticky-cta">
      <a
        className="primary-button official-link"
        href={sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        {tr("Kunjungi Website Resmi", "Visit Official Website")} ↗
      </a>
    </div>
  );
}
