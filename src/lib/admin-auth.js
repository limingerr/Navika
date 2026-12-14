/**
 * NAVIKA - Validasi Hak Akses Pengelola (Admin)
 * Otorisasi murni berbasis peran di tabel user_roles database.
 * Tidak ada token, kata sandi, atau email hardcoded di sini.
 */

/**
 * Memeriksa apakah string yang diberikan memiliki format email yang valid.
 * Digunakan untuk membedakan input email dari input yang tidak valid.
 */
export function isValidEmail(identifier) {
  if (!identifier) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier.trim());
}

/**
 * Profil default yang ditampilkan saat admin berhasil masuk.
 * Data aktual (nama, email) diambil dari sesi Supabase Auth, bukan dari sini.
 */
export const adminProfile = {
  name: "Pengelola",
  university: "NAVIKA Platform",
  major: "Pengelola Konten & Katalog",
  semester: "",
  gpa: "",
  interest: "",
  role: "admin",
};
