"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { wedding } from "@/lib/config";
import { prefersReducedMotion } from "@/lib/scroll";
import { BotanicalLeaf, FloralPeony, PaperTape } from "@/components/illustrations/FloralCollage";

function formatFullDate(): string {
  if (!wedding.isDateConfirmed) return "Tanggal menyusul";
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date(wedding.date));
}

export default function EventInfo() {
  const rootRef = useRef<HTMLElement>(null);
  const [mapInteractive, setMapInteractive] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      // Stagger reveal for event content
      gsap.fromTo(
        ".js-ev-reveal",
        { autoAlpha: 0, y: 32 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 78%" },
        },
      );

      // Parallax leaf
      gsap.to(".js-ev-leaf", {
        y: -70,
        rotate: 15,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1 },
      });

      // Parallax peony
      gsap.to(".js-ev-peony", {
        y: -40,
        rotate: -10,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1 },
      });

      // Map parallax
      gsap.fromTo(
        ".js-ev-map-wrap",
        { y: 30, rotate: -1 },
        {
          y: -15,
          rotate: 1,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top 80%", end: "bottom top", scrub: 1.2 },
        },
      );
    }, root);

    return () => context.revert();
  }, []);

  const mapsSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    wedding.venue.mapsEmbedQuery,
  )}&output=embed`;

  return (
    <section
      id="acara"
      ref={rootRef}
      className="relative overflow-hidden border-t border-moss/15 bg-cream px-4 sm:px-6 md:px-8 py-16 sm:py-24"
    >
      {/* Parallax botanicals */}
      <BotanicalLeaf className="js-ev-leaf pointer-events-none absolute -right-12 top-[8%] h-44 w-44 sm:h-64 sm:w-64 text-moss/20 rotate-12 z-0" />
      <FloralPeony className="js-ev-peony pointer-events-none absolute -left-12 bottom-[5%] h-36 w-36 sm:h-52 sm:w-52 opacity-25 z-0" />

      <div className="relative z-10 mx-auto grid max-w-5xl gap-10 sm:gap-12 md:grid-cols-[1fr_1.15fr] md:gap-16 items-start">
        {/* Left Column: Event details */}
        <div>
          <div className="js-ev-reveal flex items-center justify-between flex-wrap gap-3">
            <span className="sticker-tag font-cute text-xs sm:text-sm">Waktu &amp; Lokasi</span>

            {/* Rotating badge */}
            <div className="relative flex h-18 w-18 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-mist/90 border border-dashed border-moss/40 shadow-md">
              <svg
                className="absolute inset-0 h-full w-full animate-[spin_12s_linear_infinite] text-moss/80"
                viewBox="0 0 100 100"
              >
                <path
                  id="textPath"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  fill="none"
                />
                <text className="tracking-[0.18em] uppercase font-bold text-[10.5px] fill-moss" style={{ fontFamily: "var(--font-cute)" }}>
                  <textPath href="#textPath" startOffset="0%">
                    • DI MANA LOKASINYA? • GREEN FOREST LEMBANG
                  </textPath>
                </text>
              </svg>
              <span className="font-cute text-lg sm:text-2xl text-clay font-bold">📍</span>
            </div>
          </div>

          <h2 className="js-ev-reveal mt-4 sm:mt-6 font-display text-2xl sm:text-4xl leading-tight md:text-5xl text-ink">
            {wedding.venue.name}
          </h2>
          <p className="js-ev-reveal mt-2 sm:mt-3 max-w-sm text-xs sm:text-sm leading-relaxed text-moss/90">
            {wedding.venue.address}
          </p>

          <dl className="js-ev-reveal mt-6 space-y-3 sm:space-y-4">
            {wedding.events.map((event) => (
              <div
                key={event.title}
                className="collage-card p-3.5 sm:p-4 rounded-lg border border-moss/20 bg-white/70 backdrop-blur-xs"
              >
                <dt className="font-display text-base sm:text-xl font-bold text-ink">{event.title}</dt>
                <dd className="mt-1 text-xs sm:text-sm text-moss">
                  <span className="font-semibold text-clay">{formatFullDate()}</span> · {event.time}
                  <span className="block mt-0.5 font-cute text-xs sm:text-base text-moss/70">
                    ({event.note})
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          <a
            href={wedding.venue.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="js-ev-reveal mt-6 sm:mt-8 inline-flex items-center gap-2 rounded-full bg-moss px-5 sm:px-6 py-2.5 sm:py-3 font-cute text-base sm:text-lg text-cream shadow-md transition-all duration-300 hover:bg-ink hover:scale-105 active:scale-95"
          >
            <span>Buka Google Maps</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        {/* Right Column: Polaroid Map with Mobile Touch Guard */}
        <div className="js-ev-map-wrap relative polaroid-frame p-2.5 sm:p-3 bg-white shadow-2xl rounded-sm">
          <PaperTape className="-top-3 left-1/2 -translate-x-1/2 -rotate-2" />
          <div
            className="relative min-h-[260px] sm:min-h-[320px] overflow-hidden bg-mist rounded-xs md:min-h-[420px]"
            onClick={() => setMapInteractive(true)}
          >
            <iframe
              title={`Peta lokasi ${wedding.venue.name}`}
              src={mapsSrc}
              className={`h-full min-h-[260px] sm:min-h-[320px] w-full border-0 md:min-h-[420px] transition-opacity ${
                mapInteractive ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-90"
              }`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            {!mapInteractive && (
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-ink/10 backdrop-blur-[1px]">
                <button
                  type="button"
                  onClick={() => setMapInteractive(true)}
                  className="rounded-full bg-cream/95 px-4 py-2 font-cute text-sm sm:text-base text-ink border border-moss/30 shadow-md animate-bounce"
                >
                  📍 Ketuk untuk Interaksi Peta
                </button>
              </div>
            )}
          </div>
          <p className="mt-2 sm:mt-3 text-center font-cute text-base sm:text-lg text-moss">
            Green Forest Lembang — Venue Wedding Algi &amp; Unan
          </p>
        </div>
      </div>
    </section>
  );
}
