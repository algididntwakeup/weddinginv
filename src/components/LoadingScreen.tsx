"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { lockScroll, prefersReducedMotion, unlockScroll } from "@/lib/scroll";

const MASK_WIDTH = 800;

/** Tunggu font + asset selesai, dengan batas waktu supaya tidak menggantung. */
function waitForAssets(timeoutMs = 5000): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();

  const fonts =
    "fonts" in document ? document.fonts.ready.then(() => undefined) : Promise.resolve();

  const windowLoad = new Promise<void>((resolve) => {
    if (document.readyState === "complete") {
      resolve();
      return;
    }
    window.addEventListener("load", () => resolve(), { once: true });
  });

  const timeout = new Promise<void>((resolve) => window.setTimeout(resolve, timeoutMs));

  return Promise.race([Promise.all([fonts, windowLoad]).then(() => undefined), timeout]);
}

export default function LoadingScreen() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    lockScroll();
    const root = rootRef.current;
    if (!root) return;

    let cancelled = false;

    const finish = () => {
      if (cancelled) return;
      setHidden(true);
      unlockScroll();
      window.dispatchEvent(new CustomEvent("undangan:loaded"));
    };

    if (prefersReducedMotion()) {
      const timer = window.setTimeout(() => {
        gsap.set(root, { autoAlpha: 0 });
        finish();
      }, 400);
      return () => {
        cancelled = true;
        window.clearTimeout(timer);
      };
    }

    const context = gsap.context(() => {
      gsap.set(".js-loader-rule", { scaleX: 0, transformOrigin: "center center" });
      gsap.set(".js-floral-petal", { scale: 0, opacity: 0, transformOrigin: "center center" });

      const timeline = gsap.timeline({ paused: true });

      timeline
        .fromTo(
          ".js-loader-hint",
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" },
          0,
        )
        // 1. Garis luar SVG stroke "tergambar" (line drawing) dari 0% ke 100%
        .to(
          ".js-mask-outline",
          { attr: { width: MASK_WIDTH }, duration: 1.35, ease: "power2.inOut" },
          0.1,
        )
        // 2. Petal bunga mekar lembut berbarengan
        .to(
          ".js-floral-petal",
          { scale: 1, opacity: 0.85, duration: 0.8, ease: "back.out(1.7)", stagger: 0.1 },
          0.3,
        )
        // 3. Kemudian terisi warna solid
        .to(
          ".js-mask-fill",
          { attr: { width: MASK_WIDTH }, duration: 1.1, ease: "power2.inOut" },
          "-=0.5",
        )
        .to(".js-loader-rule", { scaleX: 1, duration: 0.6, ease: "power2.inOut" }, "-=0.7");

      const animationDone = new Promise<void>((resolve) => {
        timeline.eventCallback("onComplete", () => resolve());
      });

      timeline.play();

      Promise.all([animationDone, waitForAssets()]).then(() => {
        if (cancelled) return;
        gsap
          .timeline({ onComplete: finish })
          .to(".js-loader-hint", { autoAlpha: 0, duration: 0.3 })
          .to(".js-loader-mark", { scale: 0.96, y: -20, autoAlpha: 0, duration: 0.7, ease: "power2.inOut" }, 0)
          .to(root, { autoAlpha: 0, duration: 0.8, ease: "power3.inOut" }, 0.2);
      });
    }, root);

    return () => {
      cancelled = true;
      context.revert();
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-cream px-6 selection:bg-none"
      role="status"
      aria-live="polite"
      aria-label="Memuat undangan Algi dan Unan"
    >
      {/* Decorative background collage shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-30">
        <div className="absolute top-[10%] left-[8%] h-48 w-48 rounded-full bg-clay-soft/40 blur-3xl" />
        <div className="absolute bottom-[15%] right-[10%] h-60 w-60 rounded-full bg-sage-soft/50 blur-3xl" />
      </div>

      <div className="js-loader-mark relative z-10 w-full max-w-2xl text-center">
        {/* SVG Floral Line Art Accent */}
        <div className="mb-4 flex justify-center gap-4">
          <svg className="js-floral-petal h-10 w-10 text-moss" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 10 C60 30, 90 40, 90 50 C90 60, 60 70, 50 90 C40 70, 10 60, 10 50 C10 40, 40 30, 50 10 Z" opacity="0.8" />
            <circle cx="50" cy="50" r="8" fill="#bb8770" />
          </svg>
          <svg className="js-floral-petal h-10 w-10 text-clay" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 10 C60 30, 90 40, 90 50 C90 60, 60 70, 50 90 C40 70, 10 60, 10 50 C10 40, 40 30, 50 10 Z" opacity="0.85" />
            <circle cx="50" cy="50" r="8" fill="#43594a" />
          </svg>
        </div>

        <svg
          viewBox="0 0 800 200"
          className="w-full text-ink"
          aria-hidden="true"
          style={{ fontFamily: "var(--font-cute)" }}
        >
          <defs>
            <mask
              id="loader-mask-outline"
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="800"
              height="200"
            >
              <rect className="js-mask-outline" x="0" y="0" width="0" height="200" fill="#fff" />
            </mask>
            <mask
              id="loader-mask-fill"
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="800"
              height="200"
            >
              <rect className="js-mask-fill" x="0" y="0" width="0" height="200" fill="#fff" />
            </mask>
          </defs>

          {/* SVG Line Drawing Stroke (Garis Teks Outlined) */}
          <text
            x="400"
            y="130"
            textAnchor="middle"
            fontSize="108"
            fill="none"
            stroke="#43594a"
            strokeWidth="1.8"
            strokeLinecap="round"
            mask="url(#loader-mask-outline)"
            className="tracking-wide"
          >
            algi dan unan
          </text>

          {/* SVG Fill Text (Terisi Warna Solid) */}
          <text
            x="400"
            y="130"
            textAnchor="middle"
            fontSize="108"
            fill="#1e2a23"
            mask="url(#loader-mask-fill)"
            className="tracking-wide"
          >
            algi dan unan
          </text>
        </svg>

        <div className="js-loader-rule mx-auto mt-4 h-0.5 w-48 rounded-full bg-gradient-to-r from-transparent via-moss/50 to-transparent" />
      </div>

      <div className="js-loader-hint relative z-10 mt-8 flex items-center gap-2 text-sm font-cute tracking-widest text-moss/80 opacity-0">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-clay animate-pulse" />
        <span>Menyiapkan momen indah Algi &amp; Unan...</span>
      </div>
    </div>
  );
}
