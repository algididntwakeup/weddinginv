"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import GuestbookWall from "@/components/sections/GuestbookWall";
import { useMessages } from "@/hooks/useMessages";
import { attendanceLabels } from "@/lib/config";
import { ATTENDANCE_VALUES, type Attendance, type PublicMessage } from "@/lib/types";
import { prefersReducedMotion } from "@/lib/scroll";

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
        ".js-rsvp-item",
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
          },
        },
      );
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
      <section id="rsvp" ref={rootRef} className="relative overflow-hidden border-t border-moss/15 bg-cream px-5 sm:px-8 py-24">
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[0.85fr_1fr] md:gap-16">
          <div className="js-rsvp-item">
            <span className="sticker-tag font-cute text-sm">RSVP &amp; Doa Restu</span>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl text-ink">
              Beri tahu kami,
              <span className="block text-clay font-cute text-4xl sm:text-5xl font-normal mt-1">
                apakah Anda berkenan hadir?
              </span>
            </h2>
            <p className="mt-6 max-w-sm text-sm sm:text-base leading-relaxed text-moss/90 font-sans">
              Konfirmasi Anda membantu kami menyiapkan segalanya. Ucapan yang Anda tulis akan langsung muncul secara real-time di dinding ucapan.
            </p>
          </div>

          <form onSubmit={submit} className="space-y-6">
            <div>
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
                className="field mt-2"
              />
            </div>

            <fieldset>
              <legend className="eyebrow">Kehadiran</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {ATTENDANCE_VALUES.map((value) => (
                  <label
                    key={value}
                    className={`cursor-pointer border px-4 py-3 text-sm transition-colors ${
                      attendance === value
                        ? "border-moss bg-moss text-cream"
                        : "border-moss/25 hover:border-moss/60"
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
                    {attendanceLabels[value]}
                  </label>
                ))}
              </div>
            </fieldset>

            {attendance === "hadir" && (
              <div>
                <label htmlFor="guestCount" className="eyebrow block">
                  Jumlah yang hadir
                </label>
                <select
                  id="guestCount"
                  name="guestCount"
                  value={guestCount}
                  onChange={(event) => setGuestCount(Number(event.target.value))}
                  className="field mt-2"
                >
                  {Array.from({ length: 10 }, (_, index) => index + 1).map((value) => (
                    <option key={value} value={value}>
                      {value} orang
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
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
                className="field mt-2 resize-y"
              />
              <p className="mt-1 text-right text-xs text-moss/50">{message.length}/600</p>
            </div>

            {/* Honeypot: disembunyikan dari manusia, hanya bot yang mengisinya. */}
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

            {error && <p className="text-sm text-clay">{error}</p>}
            {status === "sent" && (
              <p className="text-sm text-moss">
                Terima kasih. Ucapan Anda sudah kami terima.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full bg-ink px-6 py-4 text-sm tracking-wide text-cream transition-opacity hover:opacity-90 disabled:opacity-50 sm:w-auto"
            >
              {status === "sending" ? "Mengirim…" : "Kirim konfirmasi & ucapan"}
            </button>
          </form>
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
