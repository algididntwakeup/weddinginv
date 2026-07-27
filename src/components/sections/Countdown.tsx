"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { wedding } from "@/lib/config";
import { prefersReducedMotion } from "@/lib/scroll";
import { FloralPeony, BotanicalLeaf } from "@/components/illustrations/FloralCollage";

interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function remainingFrom(target: number): Remaining {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const pad = (value: number) => String(value).padStart(2, "0");

export default function Countdown() {
  const rootRef = useRef<HTMLElement>(null);
  const target = new Date(wedding.date).getTime();
  const [remaining, setRemaining] = useState<Remaining | null>(null);

  useEffect(() => {
    setRemaining(remainingFrom(target));
    const timer = window.setInterval(() => setRemaining(remainingFrom(target)), 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.fromTo(
        ".js-cd-item",
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 82%" },
        },
      );

      gsap.to(".js-cd-floral", {
        y: -50,
        rotate: -15,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    }, root);

    return () => context.revert();
  }, []);

  const units: Array<[label: string, value: string, emoji: string]> = remaining
    ? [
        ["Hari", pad(remaining.days), "🌸"],
        ["Jam", pad(remaining.hours), "🕐"],
        ["Menit", pad(remaining.minutes), "🍃"],
        ["Detik", pad(remaining.seconds), "💫"],
      ]
    : [
        ["Hari", "--", "🌸"],
        ["Jam", "--", "🕐"],
        ["Menit", "--", "🍃"],
        ["Detik", "--", "💫"],
      ];

  return (
    <section id="hitung-mundur" ref={rootRef} className="relative overflow-hidden border-y border-moss/15 bg-cream px-4 sm:px-6 md:px-8 py-16 sm:py-24">
      {/* Parallax floral */}
      <FloralPeony className="js-cd-floral pointer-events-none absolute -right-6 top-[8%] h-36 w-36 sm:h-56 sm:w-56 opacity-25 z-0" />
      <BotanicalLeaf className="pointer-events-none absolute -left-8 bottom-[5%] h-36 w-36 opacity-20 z-0" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-sm">
            <span className="js-cd-item sticker-tag font-cute text-xs sm:text-sm">Menuju Hari Itu</span>
            <p className="js-cd-item mt-3 sm:mt-4 font-cute text-xl sm:text-3xl leading-snug text-ink">
              Waktu berjalan, dan kami menghitungnya bersama Anda.
            </p>
          </div>

          <div className="js-cd-item grid grid-cols-4 gap-2 sm:gap-4 md:gap-8 w-full max-w-lg">
            {units.map(([label, value, emoji]) => (
              <div
                key={label}
                className="collage-card rounded-lg p-2.5 sm:p-4 text-center border border-moss/15 bg-white/75 backdrop-blur-xs"
              >
                <span className="text-base sm:text-xl block mb-0.5 sm:mb-1">{emoji}</span>
                <p
                  className="font-display text-[clamp(1.5rem,5vw,3.25rem)] leading-none tabular-nums text-ink font-bold"
                  suppressHydrationWarning
                >
                  {value}
                </p>
                <p className="eyebrow mt-1 sm:mt-2 text-[0.55rem] sm:text-xs tracking-wider">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {!wedding.isDateConfirmed && (
          <p className="js-cd-item mt-6 sm:mt-8 font-cute text-xs sm:text-sm text-moss/70">
            Catatan: tanggal dan jam pasti belum ditentukan. Hitung mundur ini masih memakai tanggal sementara.
          </p>
        )}
      </div>
    </section>
  );
}
