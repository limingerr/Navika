"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeClosed } from "iconoir-react";
import { useApp, useTr } from "@/src/components/app-provider";
import { signUpUser } from "@/src/services/supabase-service";
import { isAllowedRegistrationEmail } from "@/src/lib/account-state";
import { GoogleAuthLink } from "./GoogleAuthLink";

export function RegisterForm() {
  const router = useRouter();
  const { setRegistrationProfile, clearAdminSession } = useApp();
  const tr = useTr();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [confirm, setConfirm] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isAllowedRegistrationEmail(email)) {
      setError(
        tr(
          "Pendaftaran hanya mendukung email @gmail.com atau email kampus (.ac.id).",
          "Registration only supports @gmail.com or university (.ac.id) emails."
        )
      );
      return;
    }
    if (password !== confirm) {
      setError(
        tr("Konfirmasi kata sandi tidak sama.", "The password confirmation does not match.")
      );
      return;
    }

    setLoading(true);
    setError("");

    try {
      clearAdminSession?.();
      const res = await signUpUser(name, email, password);

      if (!res.success) {
        setError(res.error || tr("Pendaftaran gagal.", "Registration failed."));
        setLoading(false);
        return;
      }

      setRegistrationProfile({
        name: name.trim(),
        email: email.trim(),
        university: "",
        major: "",
        semester: "",
        gpa: "",
        interest: "",
      });

      router.push("/verifikasi");
    } catch {
      setError(tr("Terjadi kesalahan sistem saat mendaftar.", "A system error occurred."));
      setLoading(false);
    }
  };

  return (
    <div className="auth-controls">
      <form className="auth-form" onSubmit={handleSubmit}>
        <label htmlFor="name">{tr("Nama Lengkap", "Full Name")}</label>
        <input
          id="name"
          placeholder={tr("Nama lengkap Anda", "Your full name")}
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          required
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          placeholder={tr(
            "nama@gmail.com atau nama@kampus.ac.id",
            "name@gmail.com or name@campus.ac.id"
          )}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
          autoComplete="email"
          required
        />

        <label htmlFor="password">{tr("Kata Sandi", "Password")}</label>
        <div className="password-field">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            minLength={8}
            placeholder={tr("Minimal 8 karakter", "At least 8 characters")}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            required
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword((shown) => !shown)}
            aria-label={
              showPassword
                ? tr("Sembunyikan kata sandi", "Hide password")
                : tr("Lihat kata sandi", "Show password")
            }
            aria-pressed={showPassword}
          >
            {showPassword ? <EyeClosed aria-hidden="true" /> : <Eye aria-hidden="true" />}
          </button>
        </div>

        <label htmlFor="confirm">{tr("Konfirmasi Kata Sandi", "Confirm Password")}</label>
        <div className="password-field">
          <input
            id="confirm"
            type={showConfirm ? "text" : "password"}
            minLength={8}
            placeholder={tr("Ulangi kata sandi", "Repeat the password")}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            autoComplete="new-password"
            required
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowConfirm((shown) => !shown)}
            aria-label={
              showConfirm
                ? tr("Sembunyikan kata sandi", "Hide password")
                : tr("Lihat kata sandi", "Show password")
            }
            aria-pressed={showConfirm}
          >
            {showConfirm ? <EyeClosed aria-hidden="true" /> : <Eye aria-hidden="true" />}
          </button>
        </div>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? tr("Mendaftarkan...", "Registering...") : tr("Daftar Sekarang", "Sign Up Now")}
        </button>
      </form>

      <GoogleAuthLink action="register" />

      <p className="auth-switch">
        {tr("Sudah punya akun?", "Already have an account?")}{" "}
        <Link href="/masuk">{tr("Masuk", "Sign In")}</Link>
      </p>
    </div>
  );
}
