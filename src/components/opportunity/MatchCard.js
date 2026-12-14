"use client";
import { useTr } from "@/src/components/app-provider";
import { evaluateMatch } from "@/src/lib/match";

export function MatchCard({ opportunity, profile, locale = "id" }) {
  const tr = useTr();
  const evaluation = evaluateMatch(opportunity, profile, locale);

  const statusConfig = {
    sesuai_profil: {
      title: tr("Sesuai Profilmu", "Matches Your Profile"),
      badgeClass: "status-sesuai",
      desc: tr(
        "Kriteria akademik kamu (jurusan, semester, IPK) memenuhi persyaratan yang disyaratkan program ini.",
        "Your academic profile meets all required criteria."
      ),
      icon: "✓",
    },
    tidak_sesuai: {
      title: tr("Perlu Perhatian Khusus", "Check Requirements"),
      badgeClass: "status-tidak_sesuai",
      desc: tr(
        "Terdapat kriteria akademik yang saat ini belum sesuai dengan data profil aktifmu.",
        "Some requirements do not match your current academic profile."
      ),
      icon: "✕",
    },
    belum_dapat_dinilai: {
      title: tr("Profil Belum Lengkap", "Incomplete Profile"),
      badgeClass: "status-belum_dapat_dinilai",
      desc: tr(
        "Lengkapi data jurusan, semester, atau IPK di menu Profil untuk evaluasi kelayakan akurat.",
        "Complete your major, semester, or GPA in Profile for accurate matching."
      ),
      icon: "ℹ",
    },
    tanpa_syarat_terstruktur: {
      title: tr("Terbuka untuk Semua", "Open for All"),
      badgeClass: "status-tanpa_syarat",
      desc: tr(
        "Peluang ini terbuka luas dan tidak membatasi jurusan, semester, atau IPK tertentu.",
        "This opportunity is widely accessible without restrictive criteria."
      ),
      icon: "●",
    },
  }[evaluation.overallStatus];

  const dimPillClass = (status) => `match-dim-pill dim-${status}`;

  const dimLabel = (status) => {
    if (status === "sesuai") return tr("Sesuai", "Eligible");
    if (status === "tidak_sesuai") return tr("Tidak Sesuai", "Ineligible");
    if (status === "belum_diketahui") return tr("Belum Diisi", "Missing");
    return tr("Terbuka", "Open");
  };

  return (
    <section className="detail-match-box" aria-labelledby="judul-evaluasi-match">
      <div className="match-header">
        <div className="match-title-group">
          <h2 id="judul-evaluasi-match">
            {tr("Evaluasi Kecocokan (Match Engine)", "Match Engine Evaluation")}
          </h2>
          <p>{statusConfig.desc}</p>
        </div>
        <div className={`match-score-badge ${statusConfig.badgeClass}`}>
          <span aria-hidden="true">{statusConfig.icon}</span>
          <span>{statusConfig.title}</span>
          {evaluation.score !== null && <span>({evaluation.score}%)</span>}
        </div>
      </div>

      <div className="match-dims-grid">
        {/* 1. Jurusan */}
        <div className="match-dim-card">
          <div className="match-dim-head">
            <span className="match-dim-name">🎓 {evaluation.dimensions.major.label}</span>
            <span className={dimPillClass(evaluation.dimensions.major.status)}>
              {dimLabel(evaluation.dimensions.major.status)}
            </span>
          </div>
          <p className="match-dim-reason">{evaluation.dimensions.major.reason}</p>
        </div>

        {/* 2. Semester */}
        <div className="match-dim-card">
          <div className="match-dim-head">
            <span className="match-dim-name">📅 {evaluation.dimensions.semester.label}</span>
            <span className={dimPillClass(evaluation.dimensions.semester.status)}>
              {dimLabel(evaluation.dimensions.semester.status)}
            </span>
          </div>
          <p className="match-dim-reason">{evaluation.dimensions.semester.reason}</p>
        </div>

        {/* 3. IPK */}
        <div className="match-dim-card">
          <div className="match-dim-head">
            <span className="match-dim-name">📊 {evaluation.dimensions.gpa.label}</span>
            <span className={dimPillClass(evaluation.dimensions.gpa.status)}>
              {dimLabel(evaluation.dimensions.gpa.status)}
            </span>
          </div>
          <p className="match-dim-reason">{evaluation.dimensions.gpa.reason}</p>
        </div>
      </div>

      {evaluation.interestRelevant && (
        <div className="match-interest-alert">
          <span aria-hidden="true">💡</span>
          <span>
            {tr(
              "Peluang ini selaras dengan tag minat di profilmu!",
              "This opportunity aligns with your interest tags!"
            )}
          </span>
        </div>
      )}
    </section>
  );
}
