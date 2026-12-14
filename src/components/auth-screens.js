"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp, useTr } from "@/src/components/app-provider";
import { enableWebPush } from "@/src/services/onesignal-push";
import { Brand } from "@/src/components/layout/Brand";
import { AuthHero } from "@/src/components/auth/AuthHero";
import { LoginForm } from "@/src/components/auth/LoginForm";
import { RegisterForm } from "@/src/components/auth/RegisterForm";

export { AuthHero } from "@/src/components/auth/AuthHero";
export { GoogleAuthLink } from "@/src/components/auth/GoogleAuthLink";
export { LoginForm } from "@/src/components/auth/LoginForm";
export { RegisterForm } from "@/src/components/auth/RegisterForm";

export function LandingScreen() {
  const tr = useTr();

  return (
    <main className="landing page-width">
      <div className="landing-main">
        <Brand />
        <div className="landing-art">
          <img
            src="/asset/asset-ilustrasi-belajar.png"
            alt={tr("Ilustrasi mahasiswa membaca buku", "Illustration of a student reading a book")}
          />
        </div>
        <div className="landing-copy">
          <h1>{tr("Temukan Peluang Impianmu di Sini", "Find Your Next Opportunity Here")}</h1>
          <p>
            {tr(
              "Jelajahi beasiswa, magang, dan bootcamp yang cocok dengan minat serta jurusanmu.",
              "Explore scholarships, internships, and bootcamps that suit your interests and major."
            )}
          </p>
          <div className="landing-actions">
            <Link className="primary-button" href="/daftar">
              {tr("Daftar", "Sign Up")}
            </Link>
            <Link className="secondary-button" href="/masuk">
              {tr("Masuk", "Sign In")}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export function LoginScreen() {
  const tr = useTr();

  return (
    <main className="auth-page page-width">
      <Brand />
      <div className="auth-layout">
        <div>
          <AuthHero kind="login" />
          <div className="auth-intro">
            <h1>
              {tr("Temukan peluang yang sesuai untukmu", "Find opportunities that suit you")}
            </h1>
            <p>
              {tr(
                "Masuk untuk melanjutkan ke akun NAVIKA.",
                "Sign in to continue to your NAVIKA account."
              )}
            </p>
          </div>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}

export function RegisterScreen() {
  const tr = useTr();

  return (
    <main className="auth-page page-width">
      <Brand />
      <div className="auth-layout">
        <div>
          <AuthHero kind="register" />
          <div className="auth-intro">
            <h1>{tr("Buat akun NAVIKA", "Create a NAVIKA Profile")}</h1>
            <p>{tr("Gratis, hanya butuh satu menit.", "Free and takes just a minute.")}</p>
          </div>
        </div>
        <RegisterForm />
      </div>
    </main>
  );
}

export function VerificationScreen() {
  const router = useRouter();
  const { profile, changeEmailAlerts, setDeadlineAlerts, setEmailConsentDecided } = useApp();
  const tr = useTr();
  const [loading, setLoading] = useState(false);
  const [notifGranted, setNotifGranted] = useState(false);
  const [notifError, setNotifError] = useState("");

  const userName =
    profile.name && profile.name !== "Pengguna Demo" && profile.name !== "Mahasiswa"
      ? profile.name
      : "";

  const handleEnableNotifications = async () => {
    setLoading(true);
    setNotifError("");
    const pushResult = enableWebPush(profile?.id || profile?.email).then(
      () => ({ success: true }),
      (error) => ({ success: false, error })
    );

    try {
      await changeEmailAlerts(true);
    } catch {
      setNotifError(tr("Pilihan email gagal disimpan. Coba lagi.", "Could not save email preference. Try again."));
      setLoading(false);
      return;
    }

    if (setDeadlineAlerts) setDeadlineAlerts(true);
    if (setEmailConsentDecided) setEmailConsentDecided(true);

    try {
      const result = await pushResult;
      if (!result.success) throw result.error;
      setNotifGranted(true);
    } catch (error) {
      setNotifError(error?.message || tr("Izin notifikasi gagal diminta.", "Could not request notification permission."));
      setLoading(false);
      return;
    }

    setLoading(false);
    setTimeout(() => {
      router.push("/profil/edit?from=login");
    }, 800);
  };

  const handleSkip = () => {
    if (setEmailConsentDecided) setEmailConsentDecided(true);
    router.push("/profil/edit?from=login");
  };

  return (
    <main className="verif-page page-width">
      <Brand />
      <div className="verif-card">
        <div className="verif-icon-wrap" aria-hidden="true">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.5C2 7 4 5 6.5 5H18c2.2 0 4 1.8 4 4v8Z" />
            <polyline points="15,9 18,9 18,11" />
            <path d="M6.5 5C9 5 11 7 11 9.5V17a2 2 0 0 1-2 2v0" />
            <line x1="6" y1="10" x2="7" y2="10" />
          </svg>
        </div>

        <h1>{tr("Hampir Selesai!", "Almost Done!")}</h1>

        <p className="verif-user">
          {userName
            ? `${tr("Halo", "Hello")}, ${userName}!`
            : tr("Akun NAVIKA Anda berhasil dibuat.", "Your NAVIKA account has been created.")}
        </p>

        <p className="verif-desc">
          {tr(
            "Aktifkan pengingat tenggat waktu (deadline) agar Anda tidak melewatkan penutupan pendaftaran beasiswa dan magang impian Anda.",
            "Enable deadline alerts so you never miss upcoming scholarship or internship application deadlines."
          )}
        </p>

        {notifGranted && (
          <div className="verif-success-banner" role="status">
            ✓ {tr("Pengingat berhasil diaktifkan! Mengalihkan ke profil...", "Alerts activated! Redirecting to profile...")}
          </div>
        )}

        <div className="verif-actions">
          <button
            type="button"
            className="primary-button verif-btn-enable"
            onClick={handleEnableNotifications}
            disabled={loading || notifGranted}
          >
            {loading
              ? tr("Memproses...", "Processing...")
              : notifGranted
              ? tr("Aktif!", "Enabled!")
              : `🔔 ${tr("Aktifkan Pengingat Deadline", "Enable Deadline Alerts")}`}
          </button>

          {notifError && (
            <p className="form-error" role="alert">
              {notifError}
            </p>
          )}

          <button
            type="button"
            className="secondary-button verif-btn-skip"
            onClick={handleSkip}
            disabled={loading || notifGranted}
          >
            {tr("Lewati untuk Sekarang", "Skip for Now")}
          </button>
        </div>
      </div>
    </main>
  );
}
