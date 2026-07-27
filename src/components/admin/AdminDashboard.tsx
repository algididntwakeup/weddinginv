"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { attendanceLabels } from "@/lib/config";
import { ATTENDANCE_VALUES, type Attendance, type Message, type MessageStats } from "@/lib/types";

interface AdminResponse {
  items: Message[];
  total: number;
  stats: MessageStats;
}

const EMPTY_STATS: MessageStats = {
  hadir: 0,
  tidak_hadir: 0,
  masih_ragu: 0,
  totalMessages: 0,
  totalGuests: 0,
};

export default function AdminDashboard() {
  const router = useRouter();

  const [items, setItems] = useState<Message[]>([]);
  const [stats, setStats] = useState<MessageStats>(EMPTY_STATS);
  const [filter, setFilter] = useState<Attendance | "all">("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: "200" });
      if (filter !== "all") params.set("attendance", filter);
      if (search.trim()) params.set("search", search.trim());

      const response = await fetch(`/api/admin/messages?${params.toString()}`, {
        cache: "no-store",
      });

      if (response.status === 401) {
        router.replace("/admin/login");
        return;
      }
      if (!response.ok) return;

      const data = (await response.json()) as AdminResponse;
      setItems(data.items);
      setStats(data.stats);
    } finally {
      setLoading(false);
    }
  }, [filter, search, router]);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 250);
    return () => window.clearTimeout(timer);
  }, [load]);

  const toggleApproval = async (message: Message) => {
    setBusyId(message.id);
    try {
      await fetch(`/api/admin/messages/${message.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isApproved: !message.isApproved }),
      });
      await load();
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (message: Message) => {
    if (!window.confirm(`Hapus permanen ucapan dari ${message.name}?`)) return;
    setBusyId(message.id);
    try {
      await fetch(`/api/admin/messages/${message.id}`, { method: "DELETE" });
      await load();
    } finally {
      setBusyId(null);
    }
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  };

  const exportCsv = () => {
    const header = ["Nama", "Kehadiran", "Jumlah", "Ucapan", "Tampil", "Waktu"];
    const rows = items.map((item) => [
      item.name,
      attendanceLabels[item.attendance],
      item.guestCount ?? "",
      item.message.replace(/\s+/g, " "),
      item.isApproved ? "ya" : "tidak",
      item.createdAt,
    ]);

    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const url = URL.createObjectURL(new Blob([`﻿${csv}`], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "rsvp-undangan.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const cards: Array<[label: string, value: number]> = [
    ["Hadir", stats.hadir],
    ["Tidak hadir", stats.tidak_hadir],
    ["Masih ragu", stats.masih_ragu],
    ["Estimasi tamu", stats.totalGuests],
    ["Total ucapan", stats.totalMessages],
  ];

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <p className="eyebrow">Panel undangan</p>
            <h1 className="mt-2 font-display text-3xl">Rekap RSVP &amp; ucapan</h1>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={exportCsv}
              className="border border-moss/40 px-4 py-2 text-sm transition-colors hover:bg-moss hover:text-cream"
            >
              Export CSV
            </button>
            <button
              type="button"
              onClick={logout}
              className="border border-moss/40 px-4 py-2 text-sm transition-colors hover:bg-moss hover:text-cream"
            >
              Keluar
            </button>
          </div>
        </header>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-5">
          {cards.map(([label, value]) => (
            <div key={label} className="border border-moss/20 bg-white/50 p-4">
              <p className="eyebrow">{label}</p>
              <p className="mt-2 font-display text-3xl tabular-nums">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-2">
            {(["all", ...ATTENDANCE_VALUES] as const).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                className={`border px-4 py-2 text-sm transition-colors ${
                  filter === value
                    ? "border-moss bg-moss text-cream"
                    : "border-moss/25 hover:border-moss/60"
                }`}
              >
                {value === "all" ? "Semua" : attendanceLabels[value]}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari nama atau isi ucapan…"
            className="field md:ml-auto md:w-72"
          />
        </div>

        <div className="mt-8 overflow-x-auto border border-moss/15">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-mist/60">
              <tr>
                <th className="px-4 py-3 font-normal">Nama</th>
                <th className="px-4 py-3 font-normal">Kehadiran</th>
                <th className="px-4 py-3 font-normal">Jumlah</th>
                <th className="px-4 py-3 font-normal">Ucapan</th>
                <th className="px-4 py-3 font-normal">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-moss/70">
                    Memuat…
                  </td>
                </tr>
              )}

              {!loading && items.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-moss/70">
                    Belum ada data.
                  </td>
                </tr>
              )}

              {!loading &&
                items.map((item) => (
                  <tr
                    key={item.id}
                    className={`border-t border-moss/12 align-top ${
                      item.isApproved ? "" : "opacity-50"
                    }`}
                  >
                    <td className="px-4 py-4">
                      <p className="font-display text-base">{item.name}</p>
                      <p className="mt-1 text-xs text-moss/60" suppressHydrationWarning>
                        {new Date(item.createdAt).toLocaleString("id-ID")}
                      </p>
                    </td>
                    <td className="px-4 py-4">{attendanceLabels[item.attendance]}</td>
                    <td className="px-4 py-4 tabular-nums">{item.guestCount ?? "—"}</td>
                    <td className="max-w-sm px-4 py-4 whitespace-pre-line">{item.message}</td>
                    <td className="px-4 py-4">
                      <div className="flex flex-col gap-2">
                        <button
                          type="button"
                          disabled={busyId === item.id}
                          onClick={() => toggleApproval(item)}
                          className="text-xs underline underline-offset-4 hover:text-clay disabled:opacity-40"
                        >
                          {item.isApproved ? "Sembunyikan" : "Tampilkan"}
                        </button>
                        <button
                          type="button"
                          disabled={busyId === item.id}
                          onClick={() => remove(item)}
                          className="text-xs text-clay underline underline-offset-4 disabled:opacity-40"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-xs text-moss/60">
          Menyembunyikan ucapan langsung menghilangkannya dari dinding ucapan publik.
        </p>
      </div>
    </main>
  );
}
