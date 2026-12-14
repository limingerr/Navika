"use client";
import { useEffect, useState } from "react";
import { useTr } from "@/src/components/app-provider";
import { safeRedirectPath } from "@/src/lib/protected-routes";

export function GoogleAuthLink({ action = "login" }) {
  const tr = useTr();
  const [failed, setFailed] = useState(false);
  const [redirectPath, setRedirectPath] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setFailed(new URLSearchParams(window.location.search).get("oauth") === "failed");
      setRedirectPath(
        safeRedirectPath(new URLSearchParams(window.location.search).get("redirect"))
      );
    }
  }, []);

  const available =
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

  if (!available) return null;

  return (
    <div className="google-auth">
      <p className="google-auth-divider">{tr("atau", "or")}</p>
      <a
        className="google-auth-link"
        href={redirectPath ? `/auth/google?redirect=${encodeURIComponent(redirectPath)}` : "/auth/google"}
      >
        <img src="/asset/google-icon.svg" alt="" width="20" height="20" />
        {action === "login"
          ? tr("Masuk dengan Google", "Sign in with Google")
          : tr("Daftar dengan Google", "Sign up with Google")}
      </a>
      {action === "login" && failed && (
        <p className="form-error" role="alert">
          {tr(
            "Login Google gagal atau dibatalkan. Coba lagi.",
            "Google sign-in failed or was cancelled. Try again."
          )}
        </p>
      )}
    </div>
  );
}
