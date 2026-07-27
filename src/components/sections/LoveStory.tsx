"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Bride from "@/components/illustrations/Bride";
import Groom from "@/components/illustrations/Groom";
import { Altar, PineRow } from "@/components/illustrations/Scenery";
import { wedding } from "@/lib/config";
import { prefersReducedMotion } from "@/lib/scroll";

/**
 * Centerpiece undangan: satu section yang "menempel" (sticky) selama beberapa
 * layar scroll. Yang berubah adalah STATE adegan di dalamnya -- bukan sekadar
 * posisi elemen -- sehingga terasa seperti men-scrub film pendek.
 *
 * Pembagian progress (0..1):
 *   0.00 - 0.22  kenalan
 *   0.22 - 0.45  dekat
 *   0.45 - 0.68  lamaran (langkah berhenti, mempelai pria berlutut)
 *   0.68 - 1.00  menikah (pelaminan masuk, keduanya bertemu di tengah)
 */

const SCENE_RANGES: Array<[start: number, end: number]> = [
  [0, 0.22],
  [0.22, 0.45],
  [0.45, 0.68],
  [0.68, 1.001],
];

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** Ramp naik dari 0 ke 1 antara `from` dan `to`. */
const ramp = (value: number, from: number, to: number) => clamp01((value - from) / (to - from));

export default function LoveStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setReduced(true);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;

    const context = gsap.context(() => {
      const brideWrap = section.querySelector<HTMLElement>(".js-bride-wrap");
      const groomWrap = section.querySelector<HTMLElement>(".js-groom-wrap");
      const captions = gsap.utils.toArray<HTMLElement>(".js-caption", section);
      const dots = gsap.utils.toArray<HTMLElement>(".js-dot", section);

      if (!brideWrap || !groomWrap) return;

      const render = (progress: number) => {
        const width = window.innerWidth;

        /* --- posisi kedua mempelai: saling mendekat ke tengah ------------- */
        const approach = gsap.parseEase("power1.inOut")(clamp01(progress / 0.86));
        const offset = width * (0.46 - 0.37 * approach);

        /* --- walk-cycle: langkah berhenti saat adegan lamaran -------------- */
        const paused = ramp(progress, 0.45, 0.5) - ramp(progress, 0.66, 0.7);
        const amplitude = 1 - 0.9 * paused;
        const stride = Math.sin(progress * Math.PI * 2 * 9);
        const bob = Math.abs(Math.cos(progress * Math.PI * 2 * 9)) * -4 * amplitude;

        /* --- mempelai pria berlutut saat melamar --------------------------- */
        const kneel = ramp(progress, 0.5, 0.56) - ramp(progress, 0.62, 0.67);

        gsap.set(brideWrap, { xPercent: -50, x: -offset, y: bob });
        gsap.set(groomWrap, { xPercent: -50, x: offset, y: bob + kneel * 26 });

        gsap.set(".js-groom-leg-a", {
          rotation: stride * 15 * amplitude,
          svgOrigin: "65 156",
        });
        gsap.set(".js-groom-leg-b", {
          rotation: -stride * 15 * amplitude,
          svgOrigin: "65 156",
        });
        gsap.set(".js-groom-arm-a", { rotation: -stride * 11 * amplitude, svgOrigin: "84 104" });
        gsap.set(".js-groom-arm-b", { rotation: stride * 11 * amplitude, svgOrigin: "48 104" });
        gsap.set(".js-bride-gown", { rotation: stride * 2.2 * amplitude, svgOrigin: "70 116" });
        gsap.set(".js-bride-veil", { rotation: stride * 5 * amplitude, svgOrigin: "54 110" });

        /* --- latar: kabut menipis, pepohonan bergeser pelan ---------------- */
        gsap.set(".js-fog", { autoAlpha: 1 - ramp(progress, 0.05, 0.5) * 0.92 });
        gsap.set(".js-layer-far", { x: -progress * 40, y: progress * 6 });
        gsap.set(".js-layer-mid", { x: -progress * 105, y: progress * 12 });
        gsap.set(".js-glow", { autoAlpha: ramp(progress, 0.3, 0.85) });

        /* --- pelaminan masuk dari depan di adegan terakhir ----------------- */
        const altar = ramp(progress, 0.58, 0.9);
        gsap.set(".js-altar", {
          autoAlpha: altar,
          // xPercent dipakai (bukan class -translate-x-1/2) karena GSAP menulis
          // ulang seluruh properti transform elemen ini.
          xPercent: -50,
          scale: 0.82 + 0.18 * altar,
          y: (1 - altar) * 60,
          transformOrigin: "50% 100%",
        });

        /* --- kunang-kunang muncul setelah kabut hilang --------------------- */
        gsap.set(".js-spark", { autoAlpha: ramp(progress, 0.35, 0.65) * 0.9 });

        /* --- keterangan tiap adegan --------------------------------------- */
        captions.forEach((caption, index) => {
          const [start, end] = SCENE_RANGES[index];
          const local = (progress - start) / (end - start);
          const visible =
            local < 0 || local > 1 ? 0 : Math.min(1, Math.min(local, 1 - local) / 0.16);
          gsap.set(caption, { autoAlpha: visible, y: (1 - visible) * 16 });
        });

        dots.forEach((dot, index) => {
          const [start, end] = SCENE_RANGES[index];
          const active = progress >= start && progress < end;
          gsap.set(dot, { scaleX: active ? 1 : 0.28, opacity: active ? 1 : 0.35 });
        });
      };

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => render(self.progress),
        onRefresh: (self) => render(self.progress),
      });

      render(trigger.progress);
    }, sectionRef);

    return () => context.revert();
  }, []);

  if (reduced) return <LoveStoryStatic />;

  return (
    <section
      id="cerita"
      ref={sectionRef}
      className="relative h-[430vh] md:h-[560vh]"
      aria-label="Cerita Algi dan Unan"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* langit */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#eef1e9] via-[#f4f0e7] to-[#f9f5ee]" />
        <div className="js-glow absolute inset-x-0 top-0 h-2/3 bg-[radial-gradient(60%_70%_at_50%_20%,rgba(226,197,180,0.55),transparent_70%)] opacity-0" />

        {/* pepohonan */}
        <PineRow
          tone="far"
          className="js-layer-far absolute bottom-[26vh] left-[-8%] h-[34vh] w-[116%] opacity-70"
        />
        <PineRow
          tone="mid"
          className="js-layer-mid absolute bottom-[19vh] left-[-10%] h-[40vh] w-[120%] opacity-90"
        />

        {/* tanah + jalan setapak menuju pelaminan */}
        <div className="absolute inset-x-0 bottom-0 h-[24vh] bg-[#e6e2d5]" />
        <div
          className="absolute inset-x-0 bottom-0 h-[30vh] bg-[#f2ece0]"
          style={{ clipPath: "polygon(41% 0, 59% 0, 88% 100%, 12% 100%)" }}
        />

        {/* pelaminan */}
        <Altar className="js-altar absolute bottom-[17vh] left-1/2 h-[46vh] w-auto opacity-0" />

        {/* kunang-kunang */}
        <div className="js-spark pointer-events-none absolute inset-0 opacity-0">
          {[
            [18, 34],
            [31, 22],
            [44, 41],
            [63, 27],
            [76, 38],
            [86, 20],
          ].map(([left, top], index) => (
            <span
              key={index}
              className="absolute h-1.5 w-1.5 rounded-full bg-clay-soft"
              style={{ left: `${left}%`, top: `${top}%` }}
            />
          ))}
        </div>

        {/* mempelai */}
        <div className="js-bride-wrap absolute bottom-[16vh] left-1/2">
          <Bride className="h-[30vh] w-auto md:h-[38vh]" />
        </div>
        <div className="js-groom-wrap absolute bottom-[16vh] left-1/2">
          <Groom className="h-[30vh] w-auto md:h-[38vh]" />
        </div>

        {/* kabut */}
        <div className="js-fog pointer-events-none absolute inset-0 bg-gradient-to-b from-[#f7f2ea] via-[#f7f2ea]/70 to-[#f7f2ea]" />

        {/* keterangan adegan */}
        <div className="absolute inset-x-0 top-[12vh] px-6">
          <div className="relative mx-auto h-40 max-w-xl text-center">
            {wedding.story.map((item, index) => (
              <div key={item.scene} className="js-caption absolute inset-x-0 top-0 opacity-0">
                <p className="eyebrow">
                  0{index + 1} — {item.scene} · {item.year}
                </p>
                <p className="mt-4 font-display text-2xl leading-snug text-ink md:text-[2rem]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* indikator adegan */}
        <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2">
          {wedding.story.map((item) => (
            <span
              key={item.scene}
              className="js-dot h-px w-10 origin-center bg-moss"
              style={{ opacity: 0.35 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Versi tanpa animasi untuk pengguna dengan preferensi "reduce motion". */
function LoveStoryStatic() {
  return (
    <section id="cerita" className="bg-cream px-6 py-24" aria-label="Cerita Algi dan Unan">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow">Cerita</p>
        <div className="mt-10 flex items-end justify-center gap-4">
          <Groom className="h-48 w-auto" />
          <Bride className="h-48 w-auto" />
        </div>
        <ol className="mt-14 space-y-10 border-l border-moss/20 pl-6">
          {wedding.story.map((item, index) => (
            <li key={item.scene}>
              <p className="eyebrow">
                0{index + 1} — {item.scene} · {item.year}
              </p>
              <p className="mt-2 font-display text-xl leading-snug">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
