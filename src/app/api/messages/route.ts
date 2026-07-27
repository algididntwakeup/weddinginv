import { NextResponse } from "next/server";

import { clientIp, rateLimit } from "@/lib/rate-limit";
import { createMessage, listMessages } from "@/lib/store";
import { isAttendance, type Message, type PublicMessage } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_NAME = 80;
const MAX_MESSAGE = 600;

function toPublic(message: Message): PublicMessage {
  const { id, name, attendance, guestCount, message: text, createdAt } = message;
  return { id, name, attendance, guestCount, message: text, createdAt };
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get("page") ?? "1");
  const limit = Number(url.searchParams.get("limit") ?? "20");

  const result = await listMessages({
    onlyApproved: true,
    page: Number.isFinite(page) ? page : 1,
    limit: Number.isFinite(limit) ? limit : 20,
  });

  return NextResponse.json({
    items: result.items.map(toPublic),
    total: result.total,
    page: result.page,
    limit: result.limit,
    hasMore: result.hasMore,
  });
}

export async function POST(request: Request) {
  const ip = clientIp(request.headers);
  const limited = rateLimit(`messages:${ip}`, 5, 60_000);
  if (!limited.allowed) {
    return NextResponse.json(
      { error: `Terlalu banyak kiriman. Coba lagi dalam ${limited.retryAfterSeconds} detik.` },
      { status: 429, headers: { "Retry-After": String(limited.retryAfterSeconds) } },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Format data tidak valid." }, { status: 400 });
  }

  // Honeypot: field tersembunyi yang hanya diisi bot.
  if (typeof body.honeypot === "string" && body.honeypot.trim() !== "") {
    // Balas seolah sukses supaya bot tidak tahu terdeteksi.
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const text = typeof body.message === "string" ? body.message.trim() : "";
  const attendance = body.attendance;

  if (name.length < 2 || name.length > MAX_NAME) {
    return NextResponse.json({ error: "Nama wajib diisi (2-80 karakter)." }, { status: 400 });
  }
  if (!isAttendance(attendance)) {
    return NextResponse.json({ error: "Status kehadiran tidak valid." }, { status: 400 });
  }
  if (text.length < 2 || text.length > MAX_MESSAGE) {
    return NextResponse.json({ error: "Ucapan wajib diisi (2-600 karakter)." }, { status: 400 });
  }

  let guestCount: number | null = null;
  if (attendance === "hadir") {
    const raw = Number(body.guestCount ?? 1);
    if (!Number.isInteger(raw) || raw < 1 || raw > 10) {
      return NextResponse.json({ error: "Jumlah tamu harus antara 1 sampai 10." }, { status: 400 });
    }
    guestCount = raw;
  }

  try {
    const created = await createMessage({ name, attendance, guestCount, message: text });
    return NextResponse.json(toPublic(created), { status: 201 });
  } catch (error) {
    console.error("[POST /api/messages]", error);
    return NextResponse.json({ error: "Gagal menyimpan ucapan." }, { status: 500 });
  }
}
