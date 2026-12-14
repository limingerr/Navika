"use client";
import { useApp, useTr } from "@/src/components/app-provider";

export function OpportunityRequirements({ opportunity }) {
  const { locale } = useApp();
  const tr = useTr();

  const isEn = locale === "en";

  return (
    <section className="detail-body">
      <h2>{tr("DESKRIPSI", "DESCRIPTION")}</h2>
      <p>{isEn ? opportunity.summaryEn : opportunity.summary}</p>

      {opportunity.referenceOnly && (
        <p className="form-hint">
          {tr(
            "Periksa program dan jadwal pendaftaran terbaru pada situs resmi penyelenggara.",
            "Check current programs and schedules on the official provider site."
          )}
        </p>
      )}

      {opportunity.requirements && opportunity.requirements.length > 0 && (
        <>
          <h3>{tr("Persyaratan utama", "Main Requirements")}</h3>
          <ul>
            {(isEn ? opportunity.requirementsEn : opportunity.requirements).map(
              (requirement) => (
                <li key={requirement}>{requirement}</li>
              )
            )}
          </ul>
        </>
      )}

      {opportunity.benefits && (
        <>
          <h3>{tr("Manfaat", "Benefits")}</h3>
          <ul>
            {(isEn ? opportunity.benefitsEn : opportunity.benefits)?.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
        </>
      )}

      <p className="form-hint">
        {opportunity.requirements?.length > 0
          ? tr(
              "Syarat dan tanggal ini adalah contoh. Periksa informasi terkini pada situs penyelenggara.",
              "These requirements and dates are examples. Check current information on the provider's site."
            )
          : tr(
              "Tanggal ini hanya contoh. Periksa jadwal terbaru pada situs penyelenggara.",
              "This date is only an example. Check the latest schedule on the provider's site."
            )}
      </p>
    </section>
  );
}
