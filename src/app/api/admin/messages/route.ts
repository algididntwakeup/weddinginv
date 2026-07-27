import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import { getStats, listMessages } from "@/lib/store";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";
import { isAttendance } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function requireAdmin(): Promise<boolean> {
  const store = await cookies();
  return Boolean(await verifySessionToken(store.get(SESSION_COOKIE)?.value));
}

export async function GET(request: Request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Tidak punya akses." }, { status: 401 });
  }

  const url = new URL(request.url);
  const attendanceParam = url.searchParams.get("attendance");
  const page = Number(url.searchParams.get("page") ?? "1");
  const limit = Number(url.searchParams.get("limit") ?? "50");

  const [result, stats] = await Promise.all([
    listMessages({
      onlyApproved: false,
      attendance: isAttendance(attendanceParam) ? attendanceParam : "all",
      search: url.searchParams.get("search") ?? undefined,
      page: Number.isFinite(page) ? page : 1,
      limit: Number.isFinite(limit) ? limit : 50,
    }),
    getStats(),
  ]);

  return NextResponse.json({ ...result, stats });
}
