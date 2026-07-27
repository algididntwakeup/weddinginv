"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { wedding } from "@/lib/config";
import { prefersReducedMotion } from "@/lib/scroll";
import { FloralPeony, BotanicalLeaf, PaperTape } from "@/components/illustrations/FloralCollage";

export default function Gift() {
  const rootRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.fromTo(
        ".js-gift-reveal",
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: { trigger: root, start: "top 80%" },
        },
      );

      // Parallax floral
      gsap.to(".js-gift-leaf", {
        y: -50,
        rotate: -15,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    }, root);

    return () => context.revert();
  }, []);

  // Animate cards in/out with GSAP
  useEffect(() => {
    const container = cardsRef.current;
    if (!container || prefersReducedMotion()) return;

    if (open) {
      gsap.set(container, { autoAlpha: 0, y: 20, height: "auto" });
      const fullHeight = container.scrollHeight;
      gsap.fromTo(
        container,
        { height: 0, autoAlpha: 0, y: 16 },
        { height: fullHeight, autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out",
          onComplete: () => { gsap.set(container, { height: "auto" }); }
        },
      );
    } else {
      gsap.to(container, {
        height: 0,
        autoAlpha: 0,
        y: -8,
        duration: 0.35,
        ease: "power2.in",
      });
    }
  }, [open]);

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      window.setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied(null);
    }
  };

  return (
    <section
      id="hadiah"
      ref={rootRef}
      className="relative overflow-hidden border-t border-moss/15 bg-cream px-5 sm:px-8 py-20 sm:py-24"
    >
      {/* Parallax floral */}
      <FloralPeony className="pointer-events-none absolute -right-10 bottom-[10%] h-36 w-36 sm:h-48 sm:w-48 opacity-20 z-0" />
      <BotanicalLeaf className="js-gift-leaf pointer-events-none absolute -left-10 top-[10%] h-40 w-40 text-moss/15 z-0" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-md">
            <span className="js-gift-reveal sticker-tag font-cute text-xs sm:text-sm">Tanda Kasih</span>
            <h2 className="js-gift-reveal mt-3 font-display text-2xl sm:text-3xl leading-snug text-ink">
              Kehadiran Anda Sudah Merupakan Hadiah Terindah.
            </h2>
            <p className="js-gift-reveal mt-2 text-xs sm:text-sm text-moss/90">
              Namun bila Anda ingin memberikan tanda kasih secara digital, informasinya dapat dibuka di bawah ini.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="info-hadiah"
            className="js-gift-reveal self-start rounded-full bg-moss px-5 sm:px-6 py-2.5 sm:py-3 font-cute text-base sm:text-lg text-cream shadow-md transition-all duration-300 hover:bg-ink hover:scale-105 active:scale-95"
          >
            {open ? "Sembunyikan Info ✕" : "Tampilkan Info Hadiah 🎁"}
          </button>
        </div>

        <div ref={cardsRef} id="info-hadiah" className="overflow-hidden" style={{ height: 0, opacity: 0 }}>
          <div className="mt-8 sm:mt-10 grid gap-4 sm:gap-6 md:max-w-3xl md:grid-cols-2">
            {wedding.gifts.map((gift, idx) => (
              <div
                key={gift.bank}
                className="polaroid-frame relative p-4 sm:p-5 bg-white border border-moss/20 shadow-lg rounded-sm"
              >
                <PaperTape className={`-top-3 ${idx % 2 === 0 ? "left-6 -rotate-3" : "right-6 rotate-3"}`} />
                <span className="sticker-tag font-cute text-xs">{gift.bank}</span>
                <p className="mt-3 sm:mt-4 font-display text-xl sm:text-2xl font-bold tracking-wider tabular-nums text-ink">
                  {gift.number}
                </p>
                <p className="mt-1 font-cute text-base sm:text-lg text-moss">a.n. {gift.holder}</p>
                <button
                  type="button"
                  onClick={() => copy(gift.number)}
                  className="mt-3 sm:mt-4 inline-flex items-center gap-1.5 rounded-full bg-mist/80 px-3 sm:px-4 py-1.5 font-cute text-xs sm:text-sm text-ink border border-moss/20 transition-all hover:bg-clay hover:text-white hover:border-clay active:scale-95"
                >
                  <span>{copied === gift.number ? "✓ Tersalin!" : "📋 Salin Nomor"}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
