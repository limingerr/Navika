import {
  demoDeadline,
  isOpportunityRecommended,
  isOpportunityVisibleForStudent,
  opportunities as staticOpportunities,
} from "@/src/data/opportunities";

export const AGENDA_DATA = {
  "2026-09-08": [
    { warna: "hijau", judul: "Djarum Beasiswa Plus", jenis: "Buka pendaftaran", id: "djarum", kategori: "Beasiswa" },
  ],
  "2026-09-17": [
    { warna: "merah", judul: "Beasiswa Bank Indonesia", jenis: "Batas pendaftaran", id: "beasiswa-bi", kategori: "Deadline" },
    { warna: "pink", judul: "AI-Enhanced Full Stack Developer", jenis: "Buka pendaftaran", id: "hacktiv8", kategori: "Bootcamp" },
  ],
  "2026-10-12": [
    { warna: "hijau", judul: "Beasiswa KIP Kuliah", jenis: "Buka pendaftaran", id: "kip-kuliah", kategori: "Beasiswa" },
  ],
  "2026-10-13": [
    { warna: "merah", judul: "Magang Bakti BCA", jenis: "Batas pendaftaran", id: "magang-bakti", kategori: "Deadline" },
    { warna: "hitam", judul: "Djarum Beasiswa Plus", jenis: "Pengumuman", id: "djarum", kategori: "Umum" },
  ],
  "2026-10-14": [
    { warna: "pink", judul: "AI-Enhanced Full Stack Developer", jenis: "Seleksi berkas", id: "hacktiv8", kategori: "Bootcamp" },
  ],
  "2026-10-15": [
    { warna: "hijau", judul: "Beasiswa Bank Indonesia", jenis: "Seleksi berkas", id: "beasiswa-bi", kategori: "Beasiswa" },
  ],
  "2026-10-16": [
    { warna: "ungu", judul: "Magang Data Analyst", jenis: "Wawancara", id: "magang-telkom", kategori: "Disimpan" },
  ],
  "2026-10-18": [
    { warna: "pink", judul: "AI-Enhanced Full Stack Developer", jenis: "Buka pendaftaran", id: "hacktiv8", kategori: "Bootcamp" },
  ],
  "2026-10-19": [
    { warna: "ungu", judul: "Magang Generasi Bertalenta", jenis: "Batas unggah berkas", id: "magenta", kategori: "Disimpan" },
    { warna: "pink", judul: "AI-Enhanced Full Stack Developer", jenis: "Pengumuman", id: "hacktiv8", kategori: "Bootcamp" },
  ],
  "2026-10-20": [
    { warna: "hitam", judul: "Beasiswa KIP Kuliah", jenis: "Pengumuman", id: "kip-kuliah", kategori: "Umum" },
    { warna: "ungu", judul: "Magang Bakti BCA", jenis: "Wawancara", id: "magang-bakti", kategori: "Disimpan" },
  ],
  "2026-10-21": [
    { warna: "oranye", judul: "Magang Data Analyst", jenis: "Batas lamaran", id: "magang-telkom", kategori: "Magang" },
  ],
  "2026-10-23": [
    { warna: "oranye", judul: "Magang Generasi Bertalenta", jenis: "Batas lamaran", id: "magenta", kategori: "Magang" },
    { warna: "merah", judul: "Web Dev & UI/UX", jenis: "Batas pendaftaran", id: "vinix7", kategori: "Deadline" },
    { warna: "pink", judul: "AI-Enhanced Full Stack Developer", jenis: "Batas pendaftaran", id: "hacktiv8", kategori: "Bootcamp" },
  ],
  "2026-10-25": [
    { warna: "pink", judul: "AI-Enhanced Full Stack Developer", jenis: "Mulai kegiatan", id: "hacktiv8", kategori: "Bootcamp" },
  ],
  "2026-11-05": [
    { warna: "oranye", judul: "Web Dev & UI/UX", jenis: "Batas lamaran", id: "vinix7", kategori: "Magang" },
  ],
  "2026-11-12": [
    { warna: "hijau", judul: "Beasiswa KIP Kuliah", jenis: "Seleksi berkas", id: "kip-kuliah", kategori: "Beasiswa" },
    { warna: "merah", judul: "Magang Bakti BCA", jenis: "Batas pendaftaran", id: "magang-bakti", kategori: "Deadline" },
  ],
  "2026-11-19": [
    { warna: "ungu", judul: "Magang Data Analyst", jenis: "Wawancara", id: "magang-telkom", kategori: "Disimpan" },
  ],
  "2026-12-02": [
    { warna: "pink", judul: "AI-Enhanced Full Stack Developer", jenis: "Buka pendaftaran", id: "hacktiv8", kategori: "Bootcamp" },
  ],
  "2026-12-15": [
    { warna: "hijau", judul: "Djarum Beasiswa Plus", jenis: "Pengumuman", id: "djarum", kategori: "Beasiswa" },
  ],
  "2026-12-31": [
    { warna: "hitam", judul: "Beasiswa Bank Indonesia", jenis: "Pengumuman", id: "beasiswa-bi", kategori: "Umum" },
  ],
};

export const AGENDA_KATEGORI = {
  hijau: "Beasiswa",
  merah: "Deadline",
  pink: "Bootcamp",
  oranye: "Magang",
  ungu: "Disimpan",
  hitam: "Umum",
};

export function formatKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function sameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function getDayAgenda(
  date,
  filter = "Semua",
  saved = [],
  profile = null,
  oppList = staticOpportunities
) {
  const key = formatKey(date);
  const staticItems = AGENDA_DATA[key] || [];

  const oppEvents = [];
  const activeOpps = oppList.filter(
    (item) =>
      isOpportunityVisibleForStudent(item) &&
      item.status !== "Ditutup" &&
      item.status !== "Diarsipkan"
  );

  for (const item of activeOpps) {
    const deadline = demoDeadline(item.demoDays);
    if (sameDay(deadline, date)) {
      oppEvents.push({
        warna: "merah",
        judul: item.title,
        jenis: "Batas pendaftaran",
        id: item.id,
        kategori: "Deadline",
      });
    }
    const buka = demoDeadline(item.demoDays - 14);
    if (sameDay(buka, date)) {
      oppEvents.push({
        warna: "hijau",
        judul: item.title,
        jenis: "Buka pendaftaran",
        id: item.id,
        kategori: item.category,
      });
    }
    const pengumuman = demoDeadline(item.demoDays + 10);
    if (sameDay(pengumuman, date)) {
      oppEvents.push({
        warna: "hitam",
        judul: item.title,
        jenis: "Pengumuman seleksi",
        id: item.id,
        kategori: "Umum",
      });
    }
  }

  const allItems = [...staticItems];
  for (const opp of oppEvents) {
    if (
      !allItems.some(
        (it) =>
          it.judul.toLowerCase() === opp.judul.toLowerCase() ||
          (it.id && it.id === opp.id && it.jenis === opp.jenis)
      )
    ) {
      allItems.push(opp);
    }
  }

  if (!filter || filter === "Semua") return allItems;
  if (filter === "Beasiswa")
    return allItems.filter(
      (it) => it.warna === "hijau" || it.warna === "beasiswa" || it.kategori === "Beasiswa"
    );
  if (filter === "Deadline")
    return allItems.filter(
      (it) => it.warna === "merah" || it.warna === "deadline" || it.kategori === "Deadline"
    );
  if (filter === "Bootcamp")
    return allItems.filter(
      (it) => it.warna === "pink" || it.warna === "bootcamp" || it.kategori === "Bootcamp"
    );
  if (filter === "Magang")
    return allItems.filter(
      (it) => it.warna === "oranye" || it.warna === "magang" || it.kategori === "Magang"
    );
  if (filter === "Disimpan")
    return allItems.filter(
      (it) => it.warna === "ungu" || it.warna === "disimpan" || (it.id && saved.includes(it.id))
    );
  if (filter === "Rekomendasi") {
    return allItems.filter((it) => {
      if (!it.id) return false;
      const opp = oppList.find((o) => o.id === it.id);
      return opp ? isOpportunityRecommended(opp, profile?.major) : false;
    });
  }
  const normFilter = filter.toLowerCase().replace(/[^a-z0-9]/g, "-");
  return allItems.filter((it) => it.kategori === filter || it.warna === normFilter);
}

export function getDayDots(
  date,
  filter = "Semua",
  saved = [],
  profile = null,
  oppList = staticOpportunities
) {
  const items = getDayAgenda(date, filter, saved, profile, oppList);
  if (items.length > 3) {
    return [{ warna: "hitam", kategori: "Semua", judul: "Semua" }];
  }
  const seen = new Set();
  const dots = [];
  for (const it of items) {
    const dotColor = it.warna;
    if (!seen.has(dotColor)) {
      seen.add(dotColor);
      dots.push(it);
    }
  }
  if (dots.length > 3) {
    return [{ warna: "hitam", kategori: "Semua", judul: "Semua" }];
  }
  return dots;
}
