import { NextResponse } from "next/server";
import { createClient as createServerClient } from "@/src/lib/supabase/server";
import { getSupabaseAdmin } from "@/src/lib/supabase/admin";
import { generateAdminSessionToken } from "@/src/lib/supabase/admin-session";

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: "Email dan kata sandi wajib diisi." },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();

    // 1. Verifikasi kredensial via Supabase Auth (bcrypt + salt dikelola Supabase)
    let user = null;
    const serverSupabase = await createServerClient();
    if (serverSupabase) {
      const { data, error } = await serverSupabase.auth.signInWithPassword({
        email: cleanEmail,
        password: password.trim(),
      });
      if (!error && data?.user) {
        user = data.user;
      }
    }

    // Fallback ke admin client jika server client tidak tersedia
    if (!user) {
      const adminSupabase = getSupabaseAdmin();
      if (adminSupabase) {
        const { data, error } = await adminSupabase.auth.signInWithPassword({
          email: cleanEmail,
          password: password.trim(),
        });
        if (error) {
          return NextResponse.json(
            { success: false, error: "Email atau kata sandi tidak valid." },
            { status: 401 }
          );
        }
        user = data.user;
      }
    }

    if (!user) {
      return NextResponse.json(
        { success: false, error: "Email atau kata sandi tidak valid." },
        { status: 401 }
      );
    }

    // 2. Verifikasi peran pengelola murni dari tabel user_roles di database
    const adminClient = getSupabaseAdmin();
    if (!adminClient) {
      return NextResponse.json(
        { success: false, error: "Layanan tidak tersedia saat ini." },
        { status: 503 }
      );
    }

    const { data: roleData } = await adminClient
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .maybeSingle();

    if (roleData?.role !== "pengelola") {
      return NextResponse.json(
        { success: false, error: "Akun ini tidak memiliki hak akses pengelola." },
        { status: 403 }
      );
    }

    // 3. Buat token sesi admin terenkripsi HMAC-SHA256
    const sessionToken = generateAdminSessionToken(user.id, user.email);

    const response = NextResponse.json({
      success: true,
      role: "admin",
      user: {
        id: user.id,
        email: user.email,
      },
    });

    // 4. Simpan ke HttpOnly cookie — tidak dapat diakses JavaScript browser
    response.cookies.set("navika_admin_session", sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return response;
  } catch (err) {
    return NextResponse.json(
      { success: false, error: "Terjadi kesalahan saat memproses login." },
      { status: 500 }
    );
  }
}
