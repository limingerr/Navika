"use client";
import Link from "next/link";
import { useTr } from "@/src/components/app-provider";

export function Brand() {
  const tr = useTr();
  return (
    <Link className="brand" href="/" aria-label={tr("NAVIKA, halaman awal", "NAVIKA, home page")}>
      <img src="/asset/Logo%20Navika.png" alt="" />
      <strong>NAVIKA</strong>
    </Link>
  );
}

export function DemoNote() {
  return null;
}
