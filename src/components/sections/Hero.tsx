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
          { autoAlpha: 0, y: 28 },
          { autoAlpha: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: 0.12 },
        );
      };

      // Trigger reveal when gate opens or on loaded event
      window.addEventListener("undangan:loaded", reveal, { once: true });
      window.addEventListener("undangan:gate-opened", reveal);
      const fallback = window.setTimeout(reveal, 4500);

      if (!prefersReducedMotion()) {
        gsap.registerPlugin(ScrollTrigger);

        const isMobile = window.innerWidth < 768;

        // Mobile-optimized subtle parallax (scrub: 1 for touch smoothness)
        gsap.to(".js-hero-peony-left", {
          y: isMobile ? -35 : -110,
          rotate: isMobile ? -6 : -15,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 1 },
        });

        gsap.to(".js-hero-polaroid", {
          y: isMobile ? -30 : -140,
          rotate: isMobile ? 3 : 10,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 1.2 },
        });

        gsap.to(".js-hero-leaf-bg", {
          y: isMobile ? -25 : -70,
          scale: 1.05,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.8 },
        });

        gsap.to(".js-hero-copy", {
          y: isMobile ? 30 : 70,
          autoAlpha: isMobile ? 0.4 : 0.2,
          ease: "none",
          scrollTrigger: { trigger: root, start: "center top", end: "bottom top", scrub: true },
        });
      }

      return () => {
        window.removeEventListener("undangan:loaded", reveal);
        window.removeEventListener("undangan:gate-opened", reveal);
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
        className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-4 sm:px-6 md:px-8 pt-16 sm:pt-24 md:pt-32 pb-12 sm:pb-16 bg-cream selection:bg-sage-soft/50"
      >
        {/* Floating Collage Floral & Leaf Background Assets */}
        <FloralPeony className="js-hero-peony-left pointer-events-none absolute -left-6 sm:-left-10 top-[8%] h-28 w-28 sm:h-44 sm:w-44 md:left-[2%] md:h-72 opacity-60 sm:opacity-75 z-10" />
        <BotanicalLeaf className="js-hero-leaf-bg pointer-events-none absolute left-[25%] sm:left-[30%] -top-6 h-36 w-36 sm:h-56 sm:w-56 md:h-72 md:w-72 text-moss/20 rotate-45 z-0" />
        <Sprig className="js-hero-sprig-right pointer-events-none absolute -right-6 sm:-right-10 bottom-[4%] h-36 sm:h-56 w-auto rotate-180 opacity-30 sm:opacity-40 md:right-[3%] md:h-96 z-10" />

        {/* Floating Stamp Seal Badge on larger screens */}
        <div className="absolute left-[4%] sm:left-[6%] bottom-[8%] z-20 scale-75 md:scale-90 origin-bottom-left hidden md:block">
          <StampSeal text="ALGI & UNAN" className="rotate-[-10deg]" />
        </div>

        {/* Hero Content Container */}
        <div className="js-hero-copy relative z-20 mx-auto w-full max-w-5xl">
          {/* Top Pill */}
          <div className="js-hero-item opacity-0 flex items-center gap-2 sm:gap-3">
            <span className="sticker-tag font-cute text-xs sm:text-sm">Undangan Pernikahan</span>
            <span className="h-px w-8 sm:w-12 bg-moss/30" />
          </div>

          {/* Headline Names */}
          <h1 className="js-hero-item mt-3 sm:mt-4 md:mt-6 font-display text-[clamp(2.5rem,11vw,8.5rem)] leading-[0.9] tracking-tight opacity-0">
            {wedding.groom.name}
            <span className="font-cute text-[clamp(2rem,8vw,6rem)] text-clay font-normal ml-2 sm:ml-3 leading-none">
              &amp;
            </span>
            <span className="block text-moss">{wedding.bride.name}</span>
          </h1>

          {/* Mobile Polaroid Card (Shows right below title on mobile, floats top-right on desktop) */}
          <div className="js-hero-polaroid my-5 md:my-0 md:absolute md:right-[2%] md:top-[6%] md:z-20 md:scale-90 lg:scale-100 md:origin-top-right">
            <PolaroidCard
              caption="Algi & Unan 💖"
              rotate="3deg"
              className="w-48 sm:w-56 md:w-56 shadow-2xl mx-auto md:mx-0"
            />
          </div>

          {/* Details Grid */}
          <div className="js-hero-item mt-4 sm:mt-6 md:mt-10 flex flex-col gap-4 sm:gap-5 opacity-0 md:mt-14 md:flex-row md:items-end md:justify-between">
            <div className="collage-card p-4 sm:p-5 rounded-lg border border-moss/15 bg-white/75 backdrop-blur-xs max-w-md">
              <p className="font-cute text-lg sm:text-xl md:text-2xl text-clay leading-snug">
                &ldquo;Dua hati yang menyatu dalam keindahan cinta &amp; doa.&rdquo;
              </p>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-moss/85">
                Dengan penuh syukur, kami mengundang Anda untuk menjadi saksi awal perjalanan kami di Green Forest Lembang.
              </p>
            </div>

            {/* Date & Location Cards */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:flex md:gap-8 border-t border-moss/20 pt-4 sm:pt-5 md:border-none md:pt-0">
              <div className="bg-mist/90 p-3 sm:p-4 rounded-md border border-moss/20 text-center">
                <p className="eyebrow text-[0.625rem] sm:text-xs">Tanggal</p>
                <p className="mt-1 font-display text-xs sm:text-sm md:text-lg font-bold text-ink">{formatDate()}</p>
              </div>
              <div className="bg-mist/90 p-3 sm:p-4 rounded-md border border-moss/20 text-center">
                <p className="eyebrow text-[0.625rem] sm:text-xs">Tempat</p>
                <p className="mt-1 font-display text-xs sm:text-sm md:text-lg font-bold text-ink">{wedding.venue.name}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="relative mt-8 sm:mt-10 md:absolute md:bottom-6 md:left-1/2 md:-translate-x-1/2 text-center z-20">
          <span className="font-cute text-sm sm:text-base text-moss tracking-widest block animate-bounce">
            Gulir Kebawah ✨
          </span>
          <div className="mx-auto mt-1 h-5 sm:h-7 w-px bg-moss/40" />
        </div>
      </section>
    </>
  );
}
