/**
 * NAVIKA - Pemetaan Identitas Admin
 * Tidak ada token atau email hardcoded.
 * Seluruh verifikasi admin dilakukan melalui Supabase Auth + tabel user_roles.
 */

/**
 * Mengembalikan null selalu — pemetaan token-ke-email sudah dihapus.
 * Fungsi ini dipertahankan agar tidak merusak import yang ada,
 * tetapi tidak lagi melakukan logika apapun.
 */
export function adminEmailForIdentifier(_identifier) {
  return null;
}
