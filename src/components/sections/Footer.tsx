"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { wedding } from "@/lib/config";
import { prefersReducedMotion } from "@/lib/scroll";
import { FloralPeony, StampSeal } from "@/components/illustrations/FloralCollage";

export default function Footer() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.fromTo(
        ".js-footer-item",
        { autoAlpha: 0, y: 20 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: root,
            start: "top 85%",
          },
        },
      );
    }, root);

    return () => context.revert();
  }, []);

  return (
    <footer ref={rootRef} className="relative overflow-hidden border-t border-moss/15 bg-cream px-5 sm:px-8 py-20">
      <FloralPeony className="pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 h-64 w-64 opacity-15" />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <div className="js-footer-item flex justify-center mb-6">
          <StampSeal text="ALGI & UNAN • 2026" className="rotate-6 scale-90" />
        </div>

        <span className="js-footer-item sticker-tag font-cute text-sm">Terima Kasih</span>
        
        <p className="js-footer-item mx-auto mt-6 max-w-lg font-cute text-3xl leading-snug md:text-4xl text-ink">
          &ldquo;Merupakan kehormatan &amp; kebahagiaan bagi kami apabila Anda berkenan hadir memberikan doa restu.&rdquo;
        </p>

        <p className="js-footer-item mt-8 font-display text-4xl text-clay md:text-5xl font-bold tracking-tight">
          {wedding.groom.name} <span className="font-cute text-3xl font-normal text-moss">&amp;</span> {wedding.bride.name}
        </p>

        <p className="js-footer-item mt-8 font-cute text-base text-moss/70">
          {wedding.venue.name} · Green Forest Lembang, Bandung
        </p>
      </div>
    </footer>
  );
}
