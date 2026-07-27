"use client";

import { attendanceLabels } from "@/lib/config";
import type { PublicMessage } from "@/lib/types";

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return "baru saja";
  if (minutes < 60) return `${minutes} menit lalu`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} jam lalu`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} hari lalu`;
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" }).format(
    new Date(iso),
  );
}

const badgeTone: Record<PublicMessage["attendance"], string> = {
  hadir: "bg-sage-soft text-moss",
  tidak_hadir: "bg-mist text-moss",
  masih_ragu: "bg-clay-soft text-moss",
};

interface Props {
  items: PublicMessage[];
  total: number;
  hasMore: boolean;
  loading: boolean;
  live: boolean;
  onLoadMore: () => void;
}

export default function GuestbookWall({
  items,
  total,
  hasMore,
  loading,
  live,
  onLoadMore,
}: Props) {
  return (
    <section id="ucapan" className="border-t border-moss/15 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-baseline justify-between gap-4">
          <p className="eyebrow">Dinding ucapan</p>
          <p className="flex items-center gap-2 text-xs text-moss/70">
            <span
              className={`inline-block h-1.5 w-1.5 rounded-full ${
                live ? "bg-sage" : "bg-moss/30"
              }`}
              aria-hidden="true"
            />
            {live ? "Live" : "Diperbarui berkala"} · {total} ucapan
          </p>
        </div>

        {loading && items.length === 0 && (
          <p className="mt-10 text-sm text-moss/70">Memuat ucapan…</p>
        )}

        {!loading && items.length === 0 && (
          <p className="mt-10 font-display text-xl text-moss">
            Belum ada ucapan. Jadilah yang pertama menulis.
          </p>
        )}

        <ul className="mt-10 columns-1 gap-5 md:columns-2 lg:columns-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="mb-5 break-inside-avoid border border-moss/15 bg-white/50 p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="font-display text-lg leading-tight">{item.name}</p>
                <span
                  className={`shrink-0 px-2 py-1 text-[0.625rem] tracking-wider uppercase ${
                    badgeTone[item.attendance]
                  }`}
                >
                  {attendanceLabels[item.attendance]}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed whitespace-pre-line text-ink/85">
                {item.message}
              </p>
              <p className="mt-4 text-xs text-moss/60" suppressHydrationWarning>
                {timeAgo(item.createdAt)}
              </p>
            </li>
          ))}
        </ul>

        {hasMore && (
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={onLoadMore}
              className="border border-moss/40 px-6 py-3 text-sm transition-colors hover:bg-moss hover:text-cream"
            >
              Muat ucapan lainnya
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
