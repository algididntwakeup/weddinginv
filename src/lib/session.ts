/**
 * Sesi admin: token yang ditandatangani HMAC-SHA256 dan disimpan di cookie
 * httpOnly. Sengaja hanya memakai Web Crypto supaya modul ini bisa dipakai
 * di Node runtime (route handler) maupun Edge runtime (middleware).
 */

export const SESSION_COOKIE = "undangan_admin_session";
const DEFAULT_TTL_SECONDS = 60 * 60 * 12; // 12 jam

const encoder = new TextEncoder();

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/** Salin ke ArrayBuffer murni supaya tipe-nya selalu cocok dengan Web Crypto. */
function toBuffer(bytes: Uint8Array): ArrayBuffer {
  const buffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(buffer).set(bytes);
  return buffer;
}

function fromBase64Url(value: string): Uint8Array {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(padded + "=".repeat((4 - (padded.length % 4)) % 4));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

export function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (secret && secret.length >= 16) return secret;
  if (process.env.NODE_ENV === "production") {
    throw new Error("SESSION_SECRET wajib diisi di production (minimal 16 karakter).");
  }
  // Fallback development saja -- selalu diganti sebelum deploy.
  return "dev-only-insecure-session-secret-change-me";
}

async function importKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    toBuffer(encoder.encode(secret)),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

export async function createSessionToken(
  subject: string,
  ttlSeconds: number = DEFAULT_TTL_SECONDS,
): Promise<string> {
  const payload = JSON.stringify({
    sub: subject,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  });
  const payloadPart = toBase64Url(encoder.encode(payload));
  const key = await importKey(getSessionSecret());
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    toBuffer(encoder.encode(payloadPart)),
  );
  return `${payloadPart}.${toBase64Url(new Uint8Array(signature))}`;
}

export async function verifySessionToken(token: string | undefined | null): Promise<string | null> {
  if (!token) return null;
  const [payloadPart, signaturePart] = token.split(".");
  if (!payloadPart || !signaturePart) return null;

  let key: CryptoKey;
  try {
    key = await importKey(getSessionSecret());
  } catch {
    return null;
  }

  const valid = await crypto.subtle.verify(
    "HMAC",
    key,
    toBuffer(fromBase64Url(signaturePart)),
    toBuffer(encoder.encode(payloadPart)),
  );
  if (!valid) return null;

  try {
    const decoded = JSON.parse(new TextDecoder().decode(fromBase64Url(payloadPart))) as {
      sub?: string;
      exp?: number;
    };
    if (!decoded.sub || !decoded.exp) return null;
    if (decoded.exp < Math.floor(Date.now() / 1000)) return null;
    return decoded.sub;
  } catch {
    return null;
  }
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: DEFAULT_TTL_SECONDS,
} as const;
