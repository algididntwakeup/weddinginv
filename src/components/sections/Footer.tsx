"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { wedding } from "@/lib/config";
import { prefersReducedMotion } from "@/lib/scroll";
import { FloralPeony, BotanicalLeaf, StampSeal } from "@/components/illustrations/FloralCollage";

export default function Footer() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      // Stagger reveal
      gsap.fromTo(
        ".js-ftr-reveal",
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 85%" },
        },
      );

      // Scale-up stamp seal
      gsap.fromTo(
        ".js-ftr-stamp",
        { scale: 0.6, rotate: -25, autoAlpha: 0 },
        {
          scale: 1,
          rotate: 6,
          autoAlpha: 1,
          duration: 1.2,
          ease: "elastic.out(1, 0.5)",
          scrollTrigger: { trigger: root, start: "top 80%" },
        },
      );

      // Parallax botanicals
      gsap.to(".js-ftr-peony", {
        y: -40,
        rotate: 12,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1 },
      });

      gsap.to(".js-ftr-leaf", {
        y: -30,
        rotate: -8,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    }, root);

    return () => context.revert();
  }, []);

  return (
    <footer
      ref={rootRef}
      className="relative overflow-hidden border-t border-moss/15 bg-cream px-5 sm:px-8 py-20 sm:py-28"
    >
      {/* Parallax botanicals */}
      <FloralPeony className="js-ftr-peony pointer-events-none absolute left-[10%] top-8 h-40 w-40 sm:h-56 sm:w-56 opacity-15 z-0" />
      <BotanicalLeaf className="js-ftr-leaf pointer-events-none absolute right-[8%] bottom-8 h-36 w-36 sm:h-48 sm:w-48 text-moss/15 rotate-45 z-0" />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Stamp seal with elastic entrance */}
        <div className="js-ftr-stamp flex justify-center mb-6">
          <StampSeal text="ALGI & UNAN • 2026" className="scale-90" />
        </div>

        <span className="js-ftr-reveal sticker-tag font-cute text-xs sm:text-sm">
          Terima Kasih
        </span>

        <p className="js-ftr-reveal mx-auto mt-5 sm:mt-6 max-w-md sm:max-w-lg font-cute text-2xl sm:text-3xl md:text-4xl leading-snug text-ink">
          &ldquo;Merupakan kehormatan &amp; kebahagiaan bagi kami apabila Anda berkenan hadir memberikan doa restu.&rdquo;
        </p>

        <p className="js-ftr-reveal mt-6 sm:mt-8 font-display text-3xl sm:text-4xl md:text-5xl text-clay font-bold tracking-tight">
          {wedding.groom.name}{" "}
          <span className="font-cute text-2xl sm:text-3xl font-normal text-moss">&amp;</span>{" "}
          {wedding.bride.name}
        </p>

        <p className="js-ftr-reveal mt-6 sm:mt-8 font-cute text-sm sm:text-base text-moss/70">
          {wedding.venue.name} · Green Forest Lembang, Bandung
        </p>

        {/* Decorative divider */}
        <div className="js-ftr-reveal mx-auto mt-8 sm:mt-10 h-px w-24 sm:w-32 bg-gradient-to-r from-transparent via-moss/30 to-transparent" />
        <p className="js-ftr-reveal mt-4 font-cute text-xs text-moss/50">
          Dibuat dengan 💚 untuk Algi & Unan
        </p>
      </div>
    </footer>
  );
}
