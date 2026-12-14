"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeClosed } from "iconoir-react";
import { useApp, useTr } from "@/src/components/app-provider";
import { safeRedirectPath } from "@/src/lib/protected-routes";
import { GoogleAuthLink } from "./GoogleAuthLink";

export function LoginForm() {
  const router = useRouter();
  const { login } = useApp();
  const tr = useTr();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!identifier.trim() || !password.trim()) {
      setError(tr("Silakan isi email dan kata sandi.", "Please enter your email and password."));
      return;
    }

    setLoading(true);
    setError("");

    try {
      const result = await login(identifier, password);
      if (result?.error) {
        setError(result.error);
        setLoading(false);
        return;
      }

      setPassword("");
      if (result?.role === "admin") {
        router.push("/admin");
      } else {
        const destination = safeRedirectPath(
          new URLSearchParams(window.location.search).get("redirect")
        );
        router.push(destination || "/dashboard");
      }
    } catch {
      setError(tr("Terjadi kendala saat memproses login.", "An error occurred during login."));
      setLoading(false);
    }
  };

  return (
    <div className="auth-controls">
      <form className="auth-form" onSubmit={handleSubmit}>
        <label htmlFor="identifier">{tr("Email", "Email")}</label>
        <input
          id="identifier"
          type="email"
          placeholder="nama@email.com"
          value={identifier}
          onChange={(e) => {
            setIdentifier(e.target.value);
            setError("");
          }}
          autoComplete="username"
          required
        />

        <label htmlFor="password">{tr("Kata Sandi", "Password")}</label>
        <div className="password-field">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder={tr("Masukkan kata sandi", "Enter password")}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            autoComplete="current-password"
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

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? tr("Memproses...", "Signing in...") : tr("Masuk", "Sign In")}
        </button>
      </form>

      <GoogleAuthLink action="login" />

      <p className="auth-switch">
        {tr("Belum punya akun?", "No account yet?")}{" "}
        <Link href="/daftar">{tr("Daftar", "Sign Up")}</Link>
      </p>
    </div>
  );
}
