"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import GuestbookWall from "@/components/sections/GuestbookWall";
import { useMessages } from "@/hooks/useMessages";
import { attendanceLabels } from "@/lib/config";
import { ATTENDANCE_VALUES, type Attendance, type PublicMessage } from "@/lib/types";
import { prefersReducedMotion } from "@/lib/scroll";
import { FloralPeony, BotanicalLeaf } from "@/components/illustrations/FloralCollage";

const ATTENDANCE_EMOJI: Record<Attendance, string> = {
  hadir: "🥳",
  tidak_hadir: "😢",
  masih_ragu: "🤔",
};

export default function Rsvp() {
  const rootRef = useRef<HTMLElement>(null);
  const { items, total, hasMore, loading, live, loadMore, prepend } = useMessages();

  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState<Attendance>("hadir");
  const [guestCount, setGuestCount] = useState(1);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.fromTo(
        ".js-rsvp-reveal",
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 78%" },
        },
      );

      gsap.to(".js-rsvp-leaf", {
        y: -60,
        rotate: 15,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    }, root);

    return () => context.revert();
  }, []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setStatus("sending");

    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          attendance,
          guestCount: attendance === "hadir" ? guestCount : null,
          message,
          honeypot,
        }),
      });

      const data: unknown = await response.json();

      if (!response.ok) {
        const errorMessage =
          typeof data === "object" && data !== null && "error" in data
            ? String((data as { error: unknown }).error)
            : "Gagal mengirim ucapan.";
        setError(errorMessage);
        setStatus("idle");
        return;
      }

      if (typeof data === "object" && data !== null && "id" in data) {
        prepend(data as PublicMessage);
      }

      setStatus("sent");
      setName("");
      setMessage("");
      setGuestCount(1);
    } catch {
      setError("Tidak bisa terhubung ke server. Coba lagi.");
      setStatus("idle");
    }
  };

  return (
    <>
      <section
        id="rsvp"
        ref={rootRef}
        className="relative overflow-hidden border-t border-moss/15 bg-cream px-4 sm:px-6 md:px-8 py-16 sm:py-24"
      >
        {/* Parallax botanicals */}
        <BotanicalLeaf className="js-rsvp-leaf pointer-events-none absolute -left-8 top-[8%] h-40 w-40 sm:h-64 sm:w-64 text-moss/15 rotate-12 z-0" />
        <FloralPeony className="pointer-events-none absolute -right-6 bottom-[8%] h-36 w-36 opacity-20 z-0" />

        <div className="relative z-10 mx-auto max-w-5xl">
          <div className="grid gap-10 sm:gap-12 md:grid-cols-[0.85fr_1fr] md:gap-16">
            {/* Left: Headline */}
            <div>
              <span className="js-rsvp-reveal sticker-tag font-cute text-xs sm:text-sm">
                RSVP &amp; Doa Restu
              </span>
              <h2 className="js-rsvp-reveal mt-3 sm:mt-4 font-display text-2xl sm:text-4xl leading-tight md:text-5xl text-ink">
                Beri tahu kami,
              </h2>
              <p className="js-rsvp-reveal font-cute text-xl sm:text-3xl text-clay mt-1 leading-snug">
                apakah Anda berkenan hadir?
              </p>
              <p className="js-rsvp-reveal mt-4 sm:mt-5 max-w-sm text-xs sm:text-sm leading-relaxed text-moss/90">
                Konfirmasi kehadiran Anda sangat membantu kami.
                Ucapan yang Anda tulis akan langsung muncul di dinding ucapan secara real-time.
              </p>
            </div>

            {/* Right: Form */}
            <form onSubmit={submit} className="space-y-4 sm:space-y-6">
              {/* Name */}
              <div className="js-rsvp-reveal">
                <label htmlFor="name" className="eyebrow block">
                  Nama
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  maxLength={80}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Nama Anda"
                  className="field mt-1.5 sm:mt-2 rounded-md h-12"
                />
              </div>

              {/* Attendance Cards */}
              <fieldset className="js-rsvp-reveal">
                <legend className="eyebrow">Kehadiran</legend>
                <div className="mt-2.5 sm:mt-3 grid grid-cols-3 gap-1.5 sm:gap-3">
                  {ATTENDANCE_VALUES.map((value) => (
                    <label
                      key={value}
                      className={`group relative cursor-pointer rounded-lg border-2 p-2 sm:p-4 text-center transition-all duration-300 ${
                        attendance === value
                          ? "border-moss bg-moss/10 shadow-md scale-[1.02]"
                          : "border-moss/20 bg-white/70 hover:border-moss/50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="attendance"
                        value={value}
                        checked={attendance === value}
                        onChange={() => setAttendance(value)}
                        className="sr-only"
                      />
                      <span className="block text-xl sm:text-3xl mb-1 transition-transform duration-300 group-hover:scale-110">
                        {ATTENDANCE_EMOJI[value]}
                      </span>
                      <span className={`block font-cute text-xs sm:text-base leading-tight transition-colors ${
                        attendance === value ? "text-ink font-semibold" : "text-moss"
                      }`}>
                        {attendanceLabels[value]}
                      </span>
                      {attendance === value && (
                        <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full bg-moss text-white text-[0.65rem] sm:text-xs">
                          ✓
                        </span>
                      )}
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Guest count */}
              {attendance === "hadir" && (
                <div className="js-rsvp-reveal">
                  <label htmlFor="guestCount" className="eyebrow block">
                    Jumlah yang hadir
                  </label>
                  <select
                    id="guestCount"
                    name="guestCount"
                    value={guestCount}
                    onChange={(event) => setGuestCount(Number(event.target.value))}
                    className="field mt-1.5 sm:mt-2 rounded-md h-12"
                  >
                    {Array.from({ length: 10 }, (_, index) => index + 1).map((value) => (
                      <option key={value} value={value}>
                        {value} orang
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Message */}
              <div className="js-rsvp-reveal">
                <label htmlFor="message" className="eyebrow block">
                  Ucapan &amp; doa
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  maxLength={600}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Tulis ucapan untuk Algi & Unan…"
                  className="field mt-1.5 sm:mt-2 resize-y rounded-md"
                />
                <p className="mt-1 text-right text-[0.65rem] sm:text-xs text-moss/50">{message.length}/600</p>
              </div>

              {/* Honeypot */}
              <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(event) => setHoneypot(event.target.value)}
                />
              </div>

              {error && (
                <div className="rounded-lg border border-clay/30 bg-clay-soft/20 p-3 text-xs sm:text-sm text-clay">
                  ⚠️ {error}
                </div>
              )}

              {status === "sent" && (
                <div className="rounded-lg border border-sage/30 bg-sage-soft/20 p-3 text-xs sm:text-sm text-moss">
                  ✅ Terima kasih! Ucapan Anda sudah kami terima dan akan muncul di dinding ucapan.
                </div>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="js-rsvp-reveal w-full rounded-full bg-moss px-6 py-3.5 font-cute text-base sm:text-lg text-cream shadow-lg transition-all duration-300 hover:bg-ink active:scale-95 disabled:opacity-50 sm:w-auto min-h-[48px]"
              >
                {status === "sending" ? "Mengirim…" : "💌 Kirim Konfirmasi & Ucapan"}
              </button>
            </form>
          </div>
        </div>
      </section>

      <GuestbookWall
        items={items}
        total={total}
        hasMore={hasMore}
        loading={loading}
        live={live}
        onLoadMore={loadMore}
      />
    </>
  );
}
