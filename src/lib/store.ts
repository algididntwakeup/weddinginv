import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";

import type { Attendance, Message, MessageStats } from "@/lib/types";

/* ---------------------------------------------------------------------------
 * Lapisan penyimpanan.
 *
 * Kalau DATABASE_URL diisi -> pakai Prisma (Postgres/Supabase, sesuai PRD).
 * Kalau kosong -> fallback ke file JSON di `.data/messages.json`, supaya
 * project ini bisa langsung dijalankan dengan `npm run dev` tanpa setup apa
 * pun. Fallback ini HANYA untuk development: filesystem di Vercel bersifat
 * read-only, jadi sebelum deploy DATABASE_URL wajib diisi.
 * ------------------------------------------------------------------------- */

export interface CreateMessageInput {
  name: string;
  attendance: Attendance;
  guestCount: number | null;
  message: string;
}

export interface ListOptions {
  onlyApproved?: boolean;
  page?: number;
  limit?: number;
  attendance?: Attendance | "all";
  search?: string;
}

export interface ListResult {
  items: Message[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export const usingDatabase = Boolean(process.env.DATABASE_URL);

/* --------------------------------- Prisma -------------------------------- */

interface PrismaMessageRow {
  id: string;
  name: string;
  attendance: string;
  guestCount: number | null;
  message: string;
  isApproved: boolean;
  createdAt: Date;
}

interface PrismaLike {
  message: {
    findMany(args: unknown): Promise<PrismaMessageRow[]>;
    count(args?: unknown): Promise<number>;
    create(args: unknown): Promise<PrismaMessageRow>;
    update(args: unknown): Promise<PrismaMessageRow>;
    delete(args: unknown): Promise<PrismaMessageRow>;
    groupBy(args: unknown): Promise<Array<{ attendance: string; _count: { _all: number } }>>;
    aggregate(args: unknown): Promise<{ _sum: { guestCount: number | null } }>;
  };
}

const globalForPrisma = globalThis as unknown as { __prisma?: PrismaLike };

async function getPrisma(): Promise<PrismaLike> {
  if (globalForPrisma.__prisma) return globalForPrisma.__prisma;
  const mod = (await import("@prisma/client")) as unknown as {
    PrismaClient: new () => PrismaLike;
  };
  const client = new mod.PrismaClient();
  globalForPrisma.__prisma = client;
  return client;
}

function fromRow(row: PrismaMessageRow): Message {
  return {
    id: row.id,
    name: row.name,
    attendance: row.attendance as Attendance,
    guestCount: row.guestCount,
    message: row.message,
    isApproved: row.isApproved,
    createdAt: row.createdAt.toISOString(),
  };
}

/* ------------------------------- JSON file ------------------------------- */

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "messages.json");

async function readFileStore(): Promise<Message[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Message[]) : [];
  } catch {
    return [];
  }
}

async function writeFileStore(rows: Message[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(rows, null, 2), "utf8");
}

/* ------------------------------- Public API ------------------------------ */

function matchesFilter(row: Message, options: ListOptions): boolean {
  if (options.onlyApproved && !row.isApproved) return false;
  if (options.attendance && options.attendance !== "all" && row.attendance !== options.attendance) {
    return false;
  }
  const search = options.search?.trim().toLowerCase();
  if (search) {
    const haystack = `${row.name} ${row.message}`.toLowerCase();
    if (!haystack.includes(search)) return false;
  }
  return true;
}

export async function listMessages(options: ListOptions = {}): Promise<ListResult> {
  const page = Math.max(1, options.page ?? 1);
  const limit = Math.min(100, Math.max(1, options.limit ?? 20));
  const skip = (page - 1) * limit;

  if (usingDatabase) {
    const prisma = await getPrisma();
    const where: Record<string, unknown> = {};
    if (options.onlyApproved) where.isApproved = true;
    if (options.attendance && options.attendance !== "all") where.attendance = options.attendance;
    const search = options.search?.trim();
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { message: { contains: search, mode: "insensitive" } },
      ];
    }

    const [rows, total] = await Promise.all([
      prisma.message.findMany({ where, orderBy: { createdAt: "desc" }, skip, take: limit }),
      prisma.message.count({ where }),
    ]);

    return {
      items: rows.map(fromRow),
      total,
      page,
      limit,
      hasMore: skip + rows.length < total,
    };
  }

  const all = (await readFileStore())
    .filter((row) => matchesFilter(row, options))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const items = all.slice(skip, skip + limit);
  return { items, total: all.length, page, limit, hasMore: skip + items.length < all.length };
}

export async function createMessage(input: CreateMessageInput): Promise<Message> {
  if (usingDatabase) {
    const prisma = await getPrisma();
    const row = await prisma.message.create({ data: { ...input, isApproved: true } });
    return fromRow(row);
  }

  const rows = await readFileStore();
  const row: Message = {
    id: randomUUID(),
    ...input,
    isApproved: true,
    createdAt: new Date().toISOString(),
  };
  rows.push(row);
  await writeFileStore(rows);
  return row;
}

export async function setMessageApproval(id: string, isApproved: boolean): Promise<Message | null> {
  if (usingDatabase) {
    const prisma = await getPrisma();
    try {
      return fromRow(await prisma.message.update({ where: { id }, data: { isApproved } }));
    } catch {
      return null;
    }
  }

  const rows = await readFileStore();
  const target = rows.find((row) => row.id === id);
  if (!target) return null;
  target.isApproved = isApproved;
  await writeFileStore(rows);
  return target;
}

export async function deleteMessage(id: string): Promise<boolean> {
  if (usingDatabase) {
    const prisma = await getPrisma();
    try {
      await prisma.message.delete({ where: { id } });
      return true;
    } catch {
      return false;
    }
  }

  const rows = await readFileStore();
  const next = rows.filter((row) => row.id !== id);
  if (next.length === rows.length) return false;
  await writeFileStore(next);
  return true;
}

export async function getStats(): Promise<MessageStats> {
  const empty: MessageStats = {
    hadir: 0,
    tidak_hadir: 0,
    masih_ragu: 0,
    totalMessages: 0,
    totalGuests: 0,
  };

  if (usingDatabase) {
    const prisma = await getPrisma();
    const [grouped, totalMessages, guests] = await Promise.all([
      prisma.message.groupBy({ by: ["attendance"], _count: { _all: true } }),
      prisma.message.count(),
      prisma.message.aggregate({ where: { attendance: "hadir" }, _sum: { guestCount: true } }),
    ]);

    const stats = { ...empty, totalMessages, totalGuests: guests._sum.guestCount ?? 0 };
    for (const group of grouped) {
      if (group.attendance === "hadir") stats.hadir = group._count._all;
      if (group.attendance === "tidak_hadir") stats.tidak_hadir = group._count._all;
      if (group.attendance === "masih_ragu") stats.masih_ragu = group._count._all;
    }
    return stats;
  }

  const rows = await readFileStore();
  const stats = { ...empty, totalMessages: rows.length };
  for (const row of rows) {
    stats[row.attendance] += 1;
    if (row.attendance === "hadir") stats.totalGuests += row.guestCount ?? 1;
  }
  return stats;
}
