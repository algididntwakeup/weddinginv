import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import { deleteMessage, setMessageApproval } from "@/lib/store";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function requireAdmin(): Promise<boolean> {
  const store = await cookies();
  return Boolean(await verifySessionToken(store.get(SESSION_COOKIE)?.value));
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Tidak punya akses." }, { status: 401 });
  }

  const { id } = await context.params;

  let body: { isApproved?: unknown };
  try {
    body = (await request.json()) as { isApproved?: unknown };
  } catch {
    return NextResponse.json({ error: "Format data tidak valid." }, { status: 400 });
  }

  if (typeof body.isApproved !== "boolean") {
    return NextResponse.json({ error: "Field isApproved wajib boolean." }, { status: 400 });
  }

  const updated = await setMessageApproval(id, body.isApproved);
  if (!updated) {
    return NextResponse.json({ error: "Pesan tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json(updated);
}

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Tidak punya akses." }, { status: 401 });
  }

  const { id } = await context.params;
  const removed = await deleteMessage(id);
  if (!removed) {
    return NextResponse.json({ error: "Pesan tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
