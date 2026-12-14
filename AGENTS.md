# AGENTS.md

NAVIKA adalah aplikasi pencari peluang mahasiswa (beasiswa, magang, bootcamp). Gunakan bahasa Indonesia untuk copy dan komentar.

## Struktur aplikasi

- `app/` berisi halaman, layout, dan Route Handlers Next.js 16.
- `src/components/` berisi komponen React dan penyedia state aplikasi; `src/data/` berisi katalog bawaan; `src/lib/` berisi fungsi pendukung serta klien Supabase; `src/services/` berisi integrasi dan layanan.
- `scripts/` berisi perintah CLI, `tests/` berisi tes Node.js, dan `style/` berisi CSS aplikasi.
- `supabase/` berisi skema, seed, dan migrasi database. Jangan pindahkan kunci service role ke kode browser.
- Prototipe HTML lama dan bahan referensi desain sudah dihapus.

## Konvensi

- Jalankan perintah dari root: `npm.cmd run dev`, `npm.cmd test`, dan `npm.cmd run build`.
- Baca panduan yang relevan di `node_modules/next/dist/docs/` sebelum mengubah kode Next.js.
- Gunakan JavaScript dan CSS biasa; jangan tambahkan Tailwind atau TypeScript.
- Match harus deterministik dan dapat dijelaskan per dimensi; MVP tidak menggunakan AI untuk pencocokan.
- ID bisnis tidak boleh diambil dari nama file atau label tampilan.
- Pertahankan penyesuaian warna untuk kontras WCAG saat mengubah CSS aplikasi.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
