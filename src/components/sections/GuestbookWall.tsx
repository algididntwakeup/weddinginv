"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { attendanceLabels } from "@/lib/config";
import { prefersReducedMotion } from "@/lib/scroll";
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
  hadir: "bg-sage-soft/80 text-moss border-sage/30",
  tidak_hadir: "bg-mist/80 text-moss border-moss/20",
  masih_ragu: "bg-clay-soft/60 text-clay border-clay/20",
};

const attendanceEmoji: Record<PublicMessage["attendance"], string> = {
  hadir: "🥳",
  tidak_hadir: "😢",
  masih_ragu: "🤔",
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
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.fromTo(
        ".js-gbook-header",
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: root, start: "top 85%" },
        },
      );
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section id="ucapan" ref={rootRef} className="border-t border-moss/15 bg-cream px-5 sm:px-8 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="js-gbook-header flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <div className="flex items-center gap-3">
            <span className="sticker-tag font-cute text-xs sm:text-sm">Dinding Ucapan</span>
          </div>
          <p className="flex items-center gap-2 text-xs sm:text-sm text-moss/80 font-cute">
            <span
              className={`inline-block h-2 w-2 rounded-full ${
                live ? "bg-sage animate-pulse" : "bg-moss/30"
              }`}
              aria-hidden="true"
            />
            {live ? "Live • real-time" : "Diperbarui berkala"} · {total} ucapan
          </p>
        </div>

        {loading && items.length === 0 && (
          <div className="mt-10 text-center">
            <span className="font-cute text-lg text-moss/70">Memuat ucapan… ✨</span>
          </div>
        )}

        {!loading && items.length === 0 && (
          <div className="mt-10 text-center collage-card p-8 rounded-lg max-w-md mx-auto">
            <p className="font-cute text-2xl text-ink">Belum ada ucapan.</p>
            <p className="mt-2 font-cute text-base text-moss">Jadilah yang pertama menulis 💌</p>
          </div>
        )}

        <ul className="mt-8 sm:mt-10 columns-1 gap-4 sm:gap-5 md:columns-2 lg:columns-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="mb-4 sm:mb-5 break-inside-avoid collage-card rounded-lg border border-moss/15 bg-white/70 p-4 sm:p-5 backdrop-blur-xs"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-mist/80 text-base font-bold text-moss uppercase font-cute">
                    {item.name.charAt(0)}
                  </span>
                  <p className="font-display text-base sm:text-lg leading-tight font-semibold">{item.name}</p>
                </div>
                <span
                  className={`shrink-0 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[0.6rem] sm:text-xs tracking-wider font-cute ${
                    badgeTone[item.attendance]
                  }`}
                >
                  <span>{attendanceEmoji[item.attendance]}</span>
                  {attendanceLabels[item.attendance]}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed whitespace-pre-line text-ink/85">
                {item.message}
              </p>
              <p className="mt-3 text-xs text-moss/60 font-cute" suppressHydrationWarning>
                {timeAgo(item.createdAt)}
              </p>
            </li>
          ))}
        </ul>

        {hasMore && (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={onLoadMore}
              className="rounded-full border border-moss/40 px-6 py-3 font-cute text-base text-ink transition-all duration-300 hover:bg-moss hover:text-cream hover:scale-105 active:scale-95"
            >
              Muat ucapan lainnya ↓
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
