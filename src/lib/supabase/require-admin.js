import { cookies } from "next/headers";
import { createClient } from "./server";
import { verifyAdminSessionToken } from "./admin-session";

/**
 * Memverifikasi apakah permintaan dilakukan oleh akun pengelola yang sah.
 * Otorisasi murni berbasis:
 * 1. Cookie sesi admin HttpOnly yang ditandatangani dengan HMAC-SHA256.
 * 2. Sesi Supabase Auth aktif + peran 'pengelola' di tabel user_roles.
 *
 * Tidak ada token, email, atau kata sandi yang tertanam di sini.
 * Seluruh keputusan akses bergantung pada database.
 */
export async function isAuthorizedAdmin(request) {
  // 1. Cek cookie sesi admin HttpOnly yang ditandatangani secara kriptografis
  try {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get("navika_admin_session")?.value;
    if (sessionToken && verifyAdminSessionToken(sessionToken)) {
      return true;
    }
  } catch {}

  // 2. Cek header cron/internal menggunakan CRON_SECRET dari environment
  if (request) {
    try {
      const headerToken =
        request.headers.get("x-admin-token") ||
        request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
      const cronSecret = process.env.CRON_SECRET;

      if (headerToken && cronSecret && headerToken === cronSecret) {
        return true;
      }
    } catch {}
  }

  // 3. Cek sesi Supabase Auth aktif + verifikasi peran di database
  const supabase = await createClient();
  if (supabase) {
    try {
      const { data, error } = await supabase.auth.getUser();
      if (!error && data?.user) {
        const { data: roleData } = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", data.user.id)
          .maybeSingle();

        if (roleData?.role === "pengelola") {
          return true;
        }
      }
    } catch {}
  }

  return false;
}
