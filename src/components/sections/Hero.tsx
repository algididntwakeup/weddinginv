"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Sprig } from "@/components/illustrations/Scenery";
import { FloralPeony, BotanicalLeaf, PolaroidCard, StampSeal } from "@/components/illustrations/FloralCollage";
import FloralGate from "@/components/sections/FloralGate";
import { wedding } from "@/lib/config";
import { prefersReducedMotion } from "@/lib/scroll";

function formatDate(): string {
  if (!wedding.isDateConfirmed) return "Tanggal menyusul";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date(wedding.date));
}

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const context = gsap.context(() => {
      const reveal = () => {
        if (prefersReducedMotion()) {
          gsap.set(".js-hero-item", { autoAlpha: 1, y: 0 });
          return;
        }
        gsap.fromTo(
          ".js-hero-item",
          { autoAlpha: 0, y: 30 },
          { autoAlpha: 1, y: 0, duration: 1.2, ease: "power3.out", stagger: 0.14 },
        );
      };

      window.addEventListener("undangan:loaded", reveal, { once: true });
      const fallback = window.setTimeout(reveal, 4500);

      if (!prefersReducedMotion()) {
        gsap.registerPlugin(ScrollTrigger);

        // Parallax Collage Items
        gsap.to(".js-hero-peony-left", {
          y: -120,
          rotate: -15,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 1 },
        });

        gsap.to(".js-hero-polaroid-right", {
          y: -180,
          rotate: 12,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 1.2 },
        });

        gsap.to(".js-hero-leaf-bg", {
          y: -80,
          scale: 1.1,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.8 },
        });

        gsap.to(".js-hero-copy", {
          y: 80,
          autoAlpha: 0.2,
          ease: "none",
          scrollTrigger: { trigger: root, start: "center top", end: "bottom top", scrub: true },
        });
      }

      return () => {
        window.removeEventListener("undangan:loaded", reveal);
        window.clearTimeout(fallback);
      };
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <>
      <FloralGate />

      <section
        ref={rootRef}
        className="relative flex min-h-screen flex-col justify-center overflow-hidden px-5 sm:px-8 pt-24 sm:pt-32 pb-16 bg-cream selection:bg-sage-soft/50"
      >
        {/* Floating Collage Floral & Leaf Assets */}
        <FloralPeony className="js-hero-peony-left pointer-events-none absolute -left-10 top-[12%] h-44 w-44 sm:h-56 sm:w-56 md:left-[2%] md:h-72 opacity-75 z-10" />
        <BotanicalLeaf className="js-hero-leaf-bg pointer-events-none absolute left-[30%] -top-8 h-56 w-56 sm:h-72 sm:w-72 text-moss/20 rotate-45 z-0" />
        <Sprig className="js-hero-sprig-right pointer-events-none absolute -right-10 bottom-[6%] h-56 w-auto rotate-180 opacity-40 md:right-[3%] md:h-96 z-10" />

        {/* Hero Floating Polaroid Photo Collage (Responsive for Mobile & Desktop) */}
        <div className="js-hero-polaroid-right pointer-events-none absolute right-[4%] top-[12%] sm:top-[16%] z-20 scale-75 sm:scale-90 md:scale-100 origin-top-right">
          <PolaroidCard caption="Algi & Unan 💖" rotate="5deg" className="w-44 sm:w-52 md:w-56 shadow-2xl" />
        </div>

        {/* Stamp Seal Badge */}
        <div className="absolute left-[6%] bottom-[10%] z-20 scale-75 sm:scale-90 md:scale-100 origin-bottom-left">
          <StampSeal text="ALGI & UNAN" className="rotate-[-10deg]" />
        </div>

        <div className="js-hero-copy relative z-20 mx-auto w-full max-w-5xl">
          <div className="js-hero-item opacity-0 flex items-center gap-2.5 sm:gap-3">
            <span className="sticker-tag font-cute text-xs sm:text-sm">Undangan Pernikahan</span>
            <span className="h-px w-8 sm:w-12 bg-moss/30" />
          </div>

          <h1 className="js-hero-item mt-4 sm:mt-6 font-display text-[clamp(2.8rem,11vw,8.5rem)] leading-[0.9] tracking-tight opacity-0">
            {wedding.groom.name}
            <span className="font-cute text-[clamp(2.2rem,8vw,6rem)] text-clay font-normal ml-2 sm:ml-3 leading-none">
              &amp;
            </span>
            <span className="block text-moss">{wedding.bride.name}</span>
          </h1>

          <div className="js-hero-item mt-8 sm:mt-10 flex flex-col gap-5 opacity-0 md:mt-14 md:flex-row md:items-end md:justify-between">
            <div className="max-w-md collage-card p-4 sm:p-5 rounded-lg border border-moss/15 bg-white/70 backdrop-blur-xs">
              <p className="font-cute text-xl sm:text-2xl text-clay leading-snug">
                &ldquo;Dua hati yang menyatu dalam keindahan cinta &amp; doa.&rdquo;
              </p>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-moss/85 font-sans">
                Dengan penuh syukur, kami mengundang Anda untuk menjadi saksi awal perjalanan kami di Green Forest Lembang.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:gap-8 border-t border-moss/20 pt-5 md:border-none md:pt-0">
              <div className="bg-mist/90 p-3.5 sm:p-4 rounded-md border border-moss/20 text-center">
                <p className="eyebrow">Tanggal</p>
                <p className="mt-1 font-display text-sm sm:text-lg font-bold text-ink">{formatDate()}</p>
              </div>
              <div className="bg-mist/90 p-3.5 sm:p-4 rounded-md border border-moss/20 text-center">
                <p className="eyebrow">Tempat</p>
                <p className="mt-1 font-display text-sm sm:text-lg font-bold text-ink">{wedding.venue.name}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="relative mt-12 sm:absolute sm:bottom-8 sm:left-1/2 sm:-translate-x-1/2 text-center z-20">
          <span className="font-cute text-sm sm:text-base text-moss tracking-widest block animate-bounce">
            Gulir Kebawah ✨
          </span>
          <div className="mx-auto mt-1.5 h-7 w-px bg-moss/40" />
        </div>
      </section>
    </>
  );
}
