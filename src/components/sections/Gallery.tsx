"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { wedding } from "@/lib/config";
import { prefersReducedMotion } from "@/lib/scroll";
import { FloralPeony, BotanicalLeaf } from "@/components/illustrations/FloralCollage";

/**
 * Galeri masih memakai kotak placeholder. Ganti isi setiap <figure> dengan
 * <Image> dari next/image saat foto prewedding sudah siap.
 */
const TONES = ["#e6e0d2", "#dbe2d5", "#eddcd0", "#e2e6dc", "#efe6d9", "#d9e0d4"];

export default function Gallery() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".js-gallery-item").forEach((item, index) => {
        gsap.fromTo(
          item,
          { autoAlpha: 0, y: 48 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: { trigger: item, start: "top 88%" },
          },
        );

        // parallax vertikal tipis, arah berselang-seling
        const inner = item.querySelector<HTMLElement>(".js-gallery-inner");
        if (inner) {
          gsap.to(inner, {
            yPercent: index % 2 === 0 ? -8 : -14,
            ease: "none",
            scrollTrigger: { trigger: item, start: "top bottom", end: "bottom top", scrub: true },
          });
        }
      });

      // Parallax floral
      gsap.to(".js-gal-leaf", {
        y: -60,
        rotate: 20,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <section ref={rootRef} id="galeri" className="relative overflow-hidden bg-cream px-5 sm:px-6 py-20 sm:py-24 border-t border-moss/15">
      <BotanicalLeaf className="js-gal-leaf pointer-events-none absolute -right-8 top-[5%] h-40 w-40 sm:h-56 sm:w-56 text-moss/15 z-0" />
      <FloralPeony className="pointer-events-none absolute -left-8 bottom-[8%] h-32 w-32 sm:h-44 sm:w-44 opacity-20 z-0" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="flex items-baseline justify-between">
          <span className="sticker-tag font-cute text-xs sm:text-sm">Galeri</span>
          <p className="font-cute text-sm sm:text-base text-moss/60">Foto menyusul 📸</p>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-6">
          {wedding.gallery.map((caption, index) => (
            <figure
              key={caption}
              className={`js-gallery-item overflow-hidden rounded-sm ${
                index % 5 === 0 ? "row-span-2 aspect-[3/5]" : "aspect-[4/5]"
              }`}
            >
              <div
                className="js-gallery-inner flex h-[118%] w-full items-end p-3 sm:p-4"
                style={{ backgroundColor: TONES[index % TONES.length] }}
              >
                <figcaption className="eyebrow text-[0.6rem] sm:text-[0.6875rem]">{caption}</figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
