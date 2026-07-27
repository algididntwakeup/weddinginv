"use client";

import { useEffect, useRef } from "react";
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

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      // Smooth fade & slide up for location content
      gsap.fromTo(
        ".js-event-item",
        { autoAlpha: 0, y: 36 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root,
            start: "top 78%",
          },
        },
      );

      // Parallax movement for botanical leaf background
      gsap.to(".js-event-leaf", {
        y: -90,
        rotate: 15,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Parallax for map container
      gsap.to(".js-event-map-wrap", {
        y: -40,
        rotate: 1.5,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top 80%",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    }, root);

    return () => context.revert();
  }, []);

  const mapsSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    wedding.venue.mapsEmbedQuery,
  )}&output=embed`;

  return (
    <section id="acara" ref={rootRef} className="relative overflow-hidden border-t border-moss/15 bg-cream px-5 sm:px-8 py-24">
      {/* Background Floral Accents */}
      <BotanicalLeaf className="js-event-leaf pointer-events-none absolute -right-12 top-[10%] h-64 w-64 text-moss/20 rotate-12 z-0" />
      <FloralPeony className="pointer-events-none absolute -left-12 bottom-[5%] h-52 w-52 opacity-30 z-0" />

      <div className="relative z-10 mx-auto grid max-w-5xl gap-12 md:grid-cols-[1fr_1.15fr] md:gap-16 items-center">
        {/* Left Column: Event details & Rotating Badge */}
        <div>
          <div className="js-event-item flex items-center justify-between">
            <span className="sticker-tag font-cute text-sm">Waktu &amp; Lokasi</span>
            
            {/* Interactive Rotating Text Badge ("DI MANA LOKASINYA?") */}
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-mist/90 border border-dashed border-moss/40 shadow-md">
              <svg
                className="absolute inset-0 h-full w-full animate-[spin_12s_linear_infinite] text-moss/80 font-cute text-xs"
                viewBox="0 0 100 100"
              >
                <path
                  id="textPath"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  fill="none"
                />
                <text className="tracking-[0.18em] uppercase font-bold text-[10.5px] fill-moss">
                  <textPath href="#textPath" startOffset="0%">
                    • DI MANA LOKASINYA? • GREEN FOREST LEMBANG
                  </textPath>
                </text>
              </svg>
              <span className="font-cute text-2xl text-clay font-bold">📍</span>
            </div>
          </div>

          <h2 className="js-event-item mt-6 font-display text-4xl leading-tight md:text-5xl text-ink">
            {wedding.venue.name}
          </h2>
          <p className="js-event-item mt-3 max-w-sm text-sm sm:text-base leading-relaxed text-moss/90 font-sans">
            {wedding.venue.address}
          </p>

          <dl className="js-event-item mt-8 space-y-5">
            {wedding.events.map((event) => (
              <div key={event.title} className="collage-card p-4 rounded-md border border-moss/20 bg-white/70">
                <dt className="font-display text-xl font-bold text-ink">{event.title}</dt>
                <dd className="mt-1 text-sm text-moss">
                  <span className="font-semibold text-clay">{formatFullDate()}</span> · {event.time}
                  <span className="block mt-0.5 text-xs text-moss/70 font-cute text-base">({event.note})</span>
                </dd>
              </div>
            ))}
          </dl>

          <a
            href={wedding.venue.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="js-event-item mt-8 inline-flex items-center gap-2 rounded-full bg-moss px-6 py-3 font-cute text-lg text-cream shadow-md transition-all duration-300 hover:bg-ink hover:scale-105 active:scale-95"
          >
            <span>Buka Petunjuk Google Maps</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        {/* Right Column: Polaroid Map Container */}
        <div className="js-event-map-wrap relative polaroid-frame p-3 bg-white shadow-2xl rounded-sm">
          <PaperTape className="-top-3 left-1/2 -translate-x-1/2 -rotate-2" />
          <div className="relative min-h-[320px] overflow-hidden bg-mist rounded-xs md:min-h-[420px]">
            <iframe
              title={`Peta lokasi ${wedding.venue.name}`}
              src={mapsSrc}
              className="h-full min-h-[320px] w-full border-0 md:min-h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <p className="mt-3 text-center font-cute text-lg text-moss">
            Green Forest Lembang — Venue Wedding Algi &amp; Unan
          </p>
        </div>
      </div>
    </section>
  );
}
