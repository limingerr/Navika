"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useApp, useTr } from "@/src/components/app-provider";
import { normalizeGpa } from "@/src/lib/profile";

export function ProfileEditForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isFromLogin = searchParams?.get("from") === "login";
  const { profile, updateProfile } = useApp();
  const tr = useTr();

  const [draft, setDraft] = useState(profile);
  const [error, setError] = useState("");

  useEffect(() => setDraft(profile), [profile]);

  const set = (key, value) => setDraft((current) => ({ ...current, [key]: value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = (draft.name || "").trim();
    if (!trimmedName) {
      setError(
        tr(
          "Nama lengkap wajib diisi dan tidak boleh kosong.",
          "Full name is required and cannot be empty."
        )
      );
      return;
    }
    const normalized = normalizeGpa(draft.gpa);
    if (normalized === null) {
      setError(
        tr(
          "IPK harus antara 0,00 dan 4,00 dengan maksimal dua desimal.",
          "GPA must be between 0.00 and 4.00 with at most two decimal places."
        )
      );
      return;
    }
    updateProfile({
      ...draft,
      name: trimmedName,
      university: (draft.university || "").trim(),
      major: (draft.major || "").trim(),
      gpa: normalized,
    });
    if (isFromLogin) {
      router.push("/dashboard");
    } else {
      router.push("/profil");
    }
  };

  const backHref = isFromLogin ? "/masuk" : "/profil";

  return (
    <main className="edit-screen screen-main">
      <Link href={backHref} className="text-back">
        <span className="back-icon-box" aria-hidden="true">
          <svg width="18" height="14" viewBox="0 0 20 15" fill="currentColor" aria-hidden="true">
            <path d="M7.91901 1.94806C8.02954 1.84507 8.11819 1.72087 8.17968 1.58287C8.24117 1.44487 8.27423 1.2959 8.2769 1.14485C8.27956 0.993792 8.25178 0.843748 8.19519 0.703666C8.13861 0.563583 8.05439 0.436333 7.94757 0.329505C7.84074 0.222676 7.71349 0.13846 7.57341 0.081878C7.43332 0.0252965 7.28328 -0.00249009 7.13223 0.000175084C6.98117 0.00284026 6.8322 0.0359026 6.6942 0.0973905C6.5562 0.158878 6.432 0.247532 6.32901 0.358062L0.32901 6.35806C0.118334 6.569 0 6.85494 0 7.15306C0 7.45119 0.118334 7.73712 0.32901 7.94806L6.32901 13.9481C6.432 14.0586 6.5562 14.1472 6.6942 14.2087C6.8322 14.2702 6.98117 14.3033 7.13223 14.3059C7.28328 14.3086 7.43332 14.2808 7.57341 14.2242C7.71349 14.1677 7.84074 14.0834 7.94757 13.9766C8.05439 13.8698 8.13861 13.7425 8.19519 13.6025C8.25178 13.4624 8.27956 13.3123 8.2769 13.1613C8.27423 13.0102 8.24117 12.8613 8.17968 12.7233C8.11819 12.5853 8.02954 12.4611 7.91901 12.3581L3.83901 8.27806H18.374C18.6724 8.27806 18.9585 8.15954 19.1695 7.94856C19.3805 7.73758 19.499 7.45143 19.499 7.15306C19.499 6.85469 19.3805 6.56855 19.1695 6.35757C18.9585 6.14659 18.6724 6.02806 18.374 6.02806H3.83901L7.91901 1.94806Z" />
          </svg>
        </span>
        <span>{tr("Kembali", "Back")}</span>
      </Link>

      <h1>{tr("Edit profil", "Edit profile")}</h1>
      <p>
        {tr(
          "Lengkapi profilmu agar informasi peluang lebih relevan.",
          "Complete your profile to see more relevant opportunities."
        )}
      </p>

      <form onSubmit={handleSubmit} className="profile-form">
        <label htmlFor="profile-name">{tr("Nama", "Name")}</label>
        <input
          id="profile-name"
          value={draft.name ?? ""}
          onFocus={() => {
            if (draft.name === "Mahasiswa" || draft.name === "Pengguna Demo") {
              set("name", "");
            }
          }}
          onChange={(e) => {
            set("name", e.target.value);
            if (error) setError("");
          }}
          placeholder={tr("Masukkan nama lengkap", "Enter full name")}
          required
        />

        <label htmlFor="profile-univ">{tr("Universitas", "University")}</label>
        <input
          id="profile-univ"
          value={draft.university ?? ""}
          onChange={(e) => set("university", e.target.value)}
          placeholder={tr("Nama kampus Anda", "Your university")}
        />

        <label htmlFor="profile-major">{tr("Jurusan", "Major")}</label>
        <input
          id="profile-major"
          value={draft.major ?? ""}
          onChange={(e) => set("major", e.target.value)}
          placeholder={tr("Contoh: Informatika", "e.g. Computer Science")}
        />

        <label htmlFor="profile-semester">{tr("Semester", "Semester")}</label>
        <select
          id="profile-semester"
          value={draft.semester ?? ""}
          onChange={(e) => set("semester", e.target.value)}
        >
          <option value="">{tr("Pilih semester", "Select semester")}</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <label htmlFor="profile-gpa">{tr("IPK", "GPA")}</label>
        <input
          id="profile-gpa"
          value={draft.gpa ?? ""}
          onChange={(e) => {
            set("gpa", e.target.value);
            if (error) setError("");
          }}
          placeholder="0.00 - 4.00"
          inputMode="decimal"
        />

        <label htmlFor="profile-interest">{tr("Minat / Bidang", "Interests / Field")}</label>
        <input
          id="profile-interest"
          value={draft.interest ?? ""}
          onChange={(e) => set("interest", e.target.value)}
          placeholder={tr(
            "Contoh: UI/UX, AI, Web Development",
            "e.g. UI/UX, AI, Web Development"
          )}
        />

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <button className="primary-button" type="submit">
          {tr("Simpan Perubahan", "Save Changes")}
        </button>
      </form>
    </main>
  );
}
