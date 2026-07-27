import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

/**
 * Hash password memakai scrypt bawaan Node -- tanpa dependency native tambahan.
 * Format tersimpan: `scrypt:<salt hex>:<derived key hex>`
 *
 * Modul ini hanya boleh dipanggil dari Node runtime (route handler), bukan
 * dari middleware yang berjalan di Edge.
 */

const KEY_LENGTH = 64;

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, KEY_LENGTH).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

function safeEqual(a: string, b: string): boolean {
  const bufferA = Buffer.from(a);
  const bufferB = Buffer.from(b);
  if (bufferA.length !== bufferB.length) return false;
  return timingSafeEqual(bufferA, bufferB);
}

export function verifyPassword(password: string, stored: string): boolean {
  const [scheme, salt, expected] = stored.split(":");
  if (scheme !== "scrypt" || !salt || !expected) return false;
  const derived = scryptSync(password, salt, KEY_LENGTH).toString("hex");
  return safeEqual(derived, expected);
}

export interface AdminCredentialsCheck {
  ok: boolean;
  reason?: string;
}

/**
 * Kredensial cadangan supaya `npm run dev` langsung bisa membuka /admin tanpa
 * membuat .env.local dulu. Otomatis tidak berlaku di production.
 */
const DEV_EMAIL = "admin@undangan.local";
const DEV_PASSWORD = "rahasia123";

/** Cocokkan email + password dengan kredensial admin dari environment. */
export function checkAdminCredentials(email: string, password: string): AdminCredentialsCheck {
  const isProduction = process.env.NODE_ENV === "production";
  const expectedEmail = process.env.ADMIN_EMAIL ?? (isProduction ? undefined : DEV_EMAIL);
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;
  const plainPassword =
    process.env.ADMIN_PASSWORD ?? (isProduction || passwordHash ? undefined : DEV_PASSWORD);

  if (!expectedEmail || (!passwordHash && !plainPassword)) {
    return { ok: false, reason: "Kredensial admin belum diatur di environment." };
  }

  if (!safeEqual(email.trim().toLowerCase(), expectedEmail.trim().toLowerCase())) {
    return { ok: false, reason: "Email atau password salah." };
  }

  if (passwordHash) {
    return verifyPassword(password, passwordHash)
      ? { ok: true }
      : { ok: false, reason: "Email atau password salah." };
  }

  if (isProduction) {
    return {
      ok: false,
      reason: "ADMIN_PASSWORD polos tidak diizinkan di production. Pakai ADMIN_PASSWORD_HASH.",
    };
  }

  return safeEqual(password, plainPassword as string)
    ? { ok: true }
    : { ok: false, reason: "Email atau password salah." };
}
