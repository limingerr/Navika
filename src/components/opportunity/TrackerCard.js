"use client";
import Link from "next/link";
import { useTr } from "@/src/components/app-provider";
import { categoryLabel } from "@/src/data/opportunities";

export function TrackerCard({
  opportunity,
  currentStatus = "tertarik",
  onStatusChange,
  onDeleteRequest,
  locale = "id",
}) {
  const tr = useTr();

  const statusOptions = [
    { value: "tertarik", label: tr("🎯 Tertarik", "🎯 Interested") },
    { value: "sedang_disiapkan", label: tr("📝 Sedang Disiapkan", "📝 In Preparation") },
    { value: "sudah_mendaftar", label: tr("📤 Sudah Mendaftar", "📤 Applied") },
    { value: "diterima", label: tr("🎉 Diterima", "🎉 Accepted") },
    { value: "ditolak", label: tr("❌ Ditolak", "❌ Rejected") },
    { value: "tidak_dilanjutkan", label: tr("⏸️ Tidak Dilanjutkan", "⏸️ Discontinued") },
  ];

  const isUrgent = opportunity.demoDays <= 3;
  const deadlineText =
    opportunity.demoDays < 0
      ? `${Math.abs(opportunity.demoDays)} ${tr("Hari Lalu", "Days Ago")}`
      : opportunity.demoDays === 0
      ? tr("Hari Ini", "Today")
      : `${opportunity.demoDays} ${tr("Hari", "Days")}`;

  const catClass = opportunity.category.toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-");

  return (
    <article className="kartu-peluang opportunity-card">
      <div className="meta-atas card-badges">
        <span className={`badge kat-${catClass} badge-${catClass}`}>
          {categoryLabel(opportunity.category, locale)}
        </span>
        <span className={`badge badge-tenggat badge-time ${isUrgent ? "mendesak badge-time-urgent" : ""}`}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7.5v4.5l3 2" />
          </svg>{" "}
          {deadlineText}
        </span>
      </div>

      <h3 className="judul-peluang judul-md">{opportunity.title}</h3>

      <p className="organisasi card-org">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M3 21h18M8 8h3M8 12h3M8 16h3" />
        </svg>{" "}
        {opportunity.organization}
      </p>

      {/* Tracker Status Selector (PRD US-06 & US-07) */}
      <div className="tracker-footer">
        <label htmlFor={`tracker-${opportunity.id}`} className="tracker-label">
          {tr("Status Pendaftaran", "Application Status")}
        </label>
        <div className="tracker-select-wrap">
          <select
            id={`tracker-${opportunity.id}`}
            className="tracker-select"
            value={currentStatus}
            onChange={(e) => onStatusChange(opportunity.id, e.target.value)}
            aria-label={tr("Ubah status pendaftaran", "Change application status")}
          >
            {statusOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <svg
            className="tracker-select-icon"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>

      <div className="aksi-kartu card-actions">
        <button
          type="button"
          className="simpan heart-button tersimpan saved"
          onClick={() => onDeleteRequest(opportunity)}
          aria-label={`${tr("Hapus dari Tersimpan", "Remove from Saved")}: ${opportunity.title}`}
          aria-pressed="true"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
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

export function ConfirmDeleteModal({ opportunity, onCancel, onConfirm }) {
  const tr = useTr();

  return (
    <div className="confirm-overlay" role="dialog" aria-modal="true" aria-labelledby="confirm-modal-title">
      <div className="confirm-modal">
        <div style={{ fontSize: "2.4rem", marginBottom: "8px" }} aria-hidden="true">
          ⚠️
        </div>
        <h3 id="confirm-modal-title">
          {tr("Hapus Peluang Tersimpan?", "Remove Saved Opportunity?")}
        </h3>
        <p>
          {tr(
            `Peluang "${opportunity.title}" memiliki catatan progres pendaftaran aktif. Menghapus bookmark ini juga akan menghapus data tracker terkait.`,
            `The opportunity "${opportunity.title}" has active application progress. Removing this bookmark will also delete its tracker history.`
          )}
        </p>
        <div className="confirm-modal-actions">
          <button type="button" className="btn-cancel" onClick={onCancel}>
            {tr("Batal", "Cancel")}
          </button>
          <button type="button" className="btn-delete" onClick={onConfirm}>
            {tr("Hapus Tetap", "Delete Anyway")}
          </button>
        </div>
      </div>
    </div>
  );
}
