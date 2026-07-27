"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { wedding } from "@/lib/config";
import { prefersReducedMotion } from "@/lib/scroll";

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
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <section ref={rootRef} id="galeri" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-baseline justify-between">
          <p className="eyebrow">Galeri</p>
          <p className="text-xs text-moss/60">Foto menyusul</p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {wedding.gallery.map((caption, index) => (
            <figure
              key={caption}
              className={`js-gallery-item overflow-hidden ${
                index % 5 === 0 ? "row-span-2 aspect-[3/5]" : "aspect-[4/5]"
              }`}
            >
              <div
                className="js-gallery-inner flex h-[118%] w-full items-end p-4"
                style={{ backgroundColor: TONES[index % TONES.length] }}
              >
                <figcaption className="eyebrow">{caption}</figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
