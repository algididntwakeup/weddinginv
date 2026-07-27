/**
 * Rate limit sederhana berbasis memori proses.
 *
 * Cukup untuk skala undangan pernikahan pada satu instance. Kalau nanti
 * di-deploy ke beberapa instance/serverless region, ganti implementasi ini
 * dengan Upstash Redis (lihat bagian 10.1 PRD) tanpa perlu mengubah pemanggil.
 */

interface Bucket {
  count: number;
  resetAt: number;
}

const globalForLimiter = globalThis as unknown as { __rateBuckets?: Map<string, Bucket> };
const buckets = globalForLimiter.__rateBuckets ?? new Map<string, Bucket>();
globalForLimiter.__rateBuckets = buckets;

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export function rateLimit(key: string, limit: number, windowMs: number): RateLimitResult {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, retryAfterSeconds: 0 };
  }

  bucket.count += 1;
  if (bucket.count > limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil((bucket.resetAt - now) / 1000),
    };
  }

  return { allowed: true, remaining: limit - bucket.count, retryAfterSeconds: 0 };
}

/** Ambil IP klien dari header proxy (Vercel mengisi x-forwarded-for). */
export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return headers.get("x-real-ip") ?? "unknown";
}
