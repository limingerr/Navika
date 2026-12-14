import crypto from "crypto";

const ADMIN_SECRET = process.env.ADMIN_SESSION_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!ADMIN_SECRET && process.env.NODE_ENV === "production") {
  throw new Error("ADMIN_SESSION_SECRET wajib diset di environment production.");
}

const SECRET = ADMIN_SECRET || "navika-dev-only-secret-not-for-production";

/**
 * Membuat token sesi admin yang aman dengan HMAC-SHA256.
 * Token berisi payload terenkode base64 + tanda tangan HMAC.
 */
export function generateAdminSessionToken(userId, email) {
  const payload = `${userId}:${email}:${Date.now()}`;
  const base64Payload = Buffer.from(payload).toString("base64url");
  const hmac = crypto
    .createHmac("sha256", SECRET)
    .update(base64Payload)
    .digest("hex");
  return `${base64Payload}.${hmac}`;
}

/**
 * Memvalidasi keaslian token sesi admin menggunakan constant-time comparison
 * untuk mencegah timing attack.
 */
export function verifyAdminSessionToken(token) {
  if (!token || typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [base64Payload, providedHmac] = parts;
  try {
    const expectedHmac = crypto
      .createHmac("sha256", SECRET)
      .update(base64Payload)
      .digest("hex");

    const providedBuf = Buffer.from(providedHmac, "hex");
    const expectedBuf = Buffer.from(expectedHmac, "hex");

    if (providedBuf.length !== expectedBuf.length) return false;

    return crypto.timingSafeEqual(providedBuf, expectedBuf);
  } catch {
    return false;
  }
}
