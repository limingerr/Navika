"use client";
import { useTr } from "@/src/components/app-provider";

export function AuthHero({ kind }) {
  const tr = useTr();

  const altText =
    kind === "login"
      ? tr("Ilustrasi mahasiswa menggunakan laptop", "Illustration of a student using a laptop")
      : tr("Ilustrasi mahasiswa membawa buku", "Illustration of a student carrying books");

  const imageSrc =
    kind === "login"
      ? "/asset/asset-ilustrasi-masuk.png"
      : "/asset/asset-ilustrasi-daftar.png";

  return (
    <div className="auth-hero">
      <img src={imageSrc} alt={altText} width={460} height={360} fetchPriority="high" />
    </div>
  );
}
