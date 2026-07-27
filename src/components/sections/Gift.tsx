"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { wedding } from "@/lib/config";
import { prefersReducedMotion } from "@/lib/scroll";
import { FloralPeony, PaperTape } from "@/components/illustrations/FloralCollage";

export default function Gift() {
  const rootRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.fromTo(
        ".js-gift-item",
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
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
    <section id="hadiah" ref={rootRef} className="relative overflow-hidden border-t border-moss/15 bg-cream px-5 sm:px-8 py-20">
      <FloralPeony className="pointer-events-none absolute -right-10 bottom-[10%] h-48 w-48 opacity-25" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-md">
            <span className="js-gift-item sticker-tag font-cute text-sm">Tanda Kasih</span>
            <h2 className="js-gift-item mt-3 font-display text-2xl sm:text-3xl leading-snug text-ink">
              Kehadiran Anda Sudah Merupakan Hadiah Terindah.
            </h2>
            <p className="js-gift-item mt-2 text-xs sm:text-sm text-moss/90 font-sans">
              Namun bila Anda ingin memberikan tanda kasih secara digital, informasinya dapat dibuka di bawah ini.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="info-hadiah"
            className="js-gift-item self-start rounded-full bg-moss px-6 py-3 font-cute text-lg text-cream shadow-md transition-all duration-300 hover:bg-ink hover:scale-105 active:scale-95"
          >
            {open ? "Sembunyikan Info Hadiah ✕" : "Tampilkan Info Hadiah 🎁"}
          </button>
        </div>

        {open && (
          <div
            id="info-hadiah"
            className="mt-10 grid gap-6 md:max-w-3xl md:grid-cols-2 animate-in fade-in slide-in-from-top-4 duration-300"
          >
            {wedding.gifts.map((gift, idx) => (
              <div
                key={gift.bank}
                className="polaroid-frame relative p-5 bg-white border border-moss/20 shadow-lg rounded-sm"
              >
                <PaperTape className={`-top-3 ${idx % 2 === 0 ? "left-6 -rotate-3" : "right-6 rotate-3"}`} />
                <span className="sticker-tag font-cute text-xs">{gift.bank}</span>
                <p className="mt-4 font-display text-2xl font-bold tracking-wider tabular-nums text-ink">
                  {gift.number}
                </p>
                <p className="mt-1 font-cute text-lg text-moss">a.n. {gift.holder}</p>
                <button
                  type="button"
                  onClick={() => copy(gift.number)}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-mist/80 px-4 py-1.5 font-cute text-sm text-ink border border-moss/20 transition-all hover:bg-clay hover:text-white"
                >
                  <span>{copied === gift.number ? "✓ Nomor Tersalin!" : "📋 Salin Nomor Rekening"}</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
