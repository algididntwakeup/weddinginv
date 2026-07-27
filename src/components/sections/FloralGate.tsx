"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { FloralPeony, BotanicalLeaf, StampSeal } from "@/components/illustrations/FloralCollage";
import { lockScroll, unlockScroll, prefersReducedMotion } from "@/lib/scroll";

interface FloralGateProps {
  onOpen?: () => void;
}

export default function FloralGate({ onOpen }: FloralGateProps) {
  const gateRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const centerLockRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  // Lock scroll immediately on mount while gate is visible
  useEffect(() => {
    if (!isOpen) {
      lockScroll();
      window.scrollTo(0, 0);
    }
  }, [isOpen]);

  const openGate = useCallback(() => {
    if (isOpen) return;
    setIsOpen(true);

    // Unlock scroll & reset position to top right as gate opens
    unlockScroll();
    window.scrollTo(0, 0);

    if (onOpen) onOpen();
    window.dispatchEvent(new CustomEvent("undangan:gate-opened"));

    if (prefersReducedMotion()) {
      if (gateRef.current) {
        gsap.set(gateRef.current, { autoAlpha: 0, pointerEvents: "none" });
      }
      return;
    }

    const timeline = gsap.timeline({
      onComplete: () => {
        if (gateRef.current) {
          gsap.set(gateRef.current, { display: "none" });
        }
      },
    });

    timeline
      .to(centerLockRef.current, {
        scale: 1.15,
        rotation: 12,
        duration: 0.3,
        ease: "power2.out",
      })
      .to(centerLockRef.current, {
        scale: 0,
        opacity: 0,
        duration: 0.4,
        ease: "back.in(1.7)",
      })
      .to(
        leftDoorRef.current,
        {
          xPercent: -102,
          rotationY: -10,
          opacity: 0,
          duration: 1.2,
          ease: "power3.inOut",
        },
        "-=0.2",
      )
      .to(
        rightDoorRef.current,
        {
          xPercent: 102,
          rotationY: 10,
          opacity: 0,
          duration: 1.2,
          ease: "power3.inOut",
        },
        "-=1.2",
      )
      .to(
        gateRef.current,
        {
          autoAlpha: 0,
          duration: 0.4,
        },
        "-=0.4",
      );
  }, [isOpen, onOpen]);

  useEffect(() => {
    let startY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        startY = e.touches[0].clientY;
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (isOpen || !e.changedTouches.length) return;
      const endY = e.changedTouches[0].clientY;
      // Usap ke atas atau ke bawah sejauh 20px membuka gerbang
      if (Math.abs(startY - endY) > 20) {
        openGate();
      }
    };

    const handleWheel = () => {
      if (!isOpen) openGate();
    };

    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("wheel", handleWheel, { passive: true });

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("wheel", handleWheel);
    };
  }, [isOpen, openGate]);

  return (
    <div
      ref={gateRef}
      className="fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-cream perspective-1000 touch-none selection:bg-none"
      aria-label="Gerbang Undangan Algi & Unan"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#8fa68d_1.2px,transparent_1.2px)] [background-size:18px_18px] opacity-35 pointer-events-none" />

      {/* Left Gate Door */}
      <div
        ref={leftDoorRef}
        className="absolute top-0 bottom-0 left-0 w-1/2 bg-gradient-to-r from-[#eae4d8] via-[#f2ece2] to-[#f7f2ea] border-r-2 border-dashed border-moss/30 shadow-2xl flex flex-col justify-between p-3 sm:p-6 overflow-hidden origin-left"
      >
        <BotanicalLeaf className="absolute -top-6 -left-6 h-36 w-36 sm:h-64 sm:w-64 text-moss/30 rotate-45 pointer-events-none" />
        <FloralPeony className="absolute bottom-6 -left-8 h-32 w-32 sm:h-56 sm:w-56 opacity-40 pointer-events-none" />
        <div className="mt-6 sm:mt-12 ml-1 sm:ml-4">
          <span className="sticker-tag font-cute text-[0.65rem] sm:text-sm">Pernikahan</span>
        </div>
        <div className="mb-8 sm:mb-16 ml-1 sm:ml-4">
          <p className="font-cute text-base sm:text-2xl text-moss/80">Green Forest</p>
        </div>
      </div>

      {/* Right Gate Door */}
      <div
        ref={rightDoorRef}
        className="absolute top-0 bottom-0 right-0 w-1/2 bg-gradient-to-l from-[#eae4d8] via-[#f2ece2] to-[#f7f2ea] border-l-2 border-dashed border-moss/30 shadow-2xl flex flex-col justify-between p-3 sm:p-6 overflow-hidden origin-right"
      >
        <BotanicalLeaf className="absolute -top-6 -right-6 h-36 w-36 sm:h-64 sm:w-64 text-moss/30 -rotate-45 pointer-events-none" />
        <FloralPeony className="absolute bottom-6 -right-8 h-32 w-32 sm:h-56 sm:w-56 opacity-40 pointer-events-none" />
        <StampSeal className="absolute bottom-16 right-2 sm:right-8 scale-50 sm:scale-75 opacity-70 pointer-events-none" text="ALGI & UNAN" />
        <div className="mt-6 sm:mt-12 mr-1 sm:mr-4 text-right">
          <span className="sticker-tag font-cute text-[0.65rem] sm:text-sm">Algi &amp; Unan</span>
        </div>
        <div className="mb-8 sm:mb-16 mr-1 sm:mr-4 text-right">
          <p className="font-cute text-base sm:text-2xl text-clay">Save The Date</p>
        </div>
      </div>

      {/* Center Lock / Opening Button */}
      <div
        ref={centerLockRef}
        className="relative z-30 flex flex-col items-center justify-center p-3 text-center w-full max-w-[90vw] sm:max-w-md"
      >
        {/* Mobile-optimized Lock Badge */}
        <div className="relative flex h-52 w-52 sm:h-68 sm:w-68 items-center justify-center rounded-full bg-cream/95 p-2 sm:p-3 border-4 border-double border-moss/40 shadow-2xl">
          <FloralPeony className="absolute -top-4 -left-4 h-14 w-14 sm:h-20 sm:w-20 rotate-12" />
          <FloralPeony className="absolute -bottom-4 -right-4 h-14 w-14 sm:h-20 sm:w-20 -rotate-45" />

          <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-dashed border-clay/60 bg-mist/80 p-3 sm:p-4 backdrop-blur-sm">
            <span className="font-cute text-base sm:text-xl text-moss">The Wedding Of</span>
            <h2 className="font-cute text-2xl sm:text-4xl text-ink font-bold tracking-wide my-1">
              Algi &amp; Unan
            </h2>

            <button
              onClick={openGate}
              type="button"
              className="mt-2 sm:mt-3 group relative inline-flex items-center gap-1.5 rounded-full bg-moss px-5 sm:px-6 py-2 sm:py-2.5 font-cute text-base sm:text-lg text-cream shadow-xl transition-all duration-300 hover:bg-ink hover:scale-105 active:scale-95 focus:outline-none"
            >
              <span>Buka Undangan</span>
              <svg
                className="h-4 w-4 sm:h-5 sm:w-5 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.2"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </button>
          </div>
        </div>

        <p className="mt-3.5 sm:mt-4 font-cute text-xs sm:text-sm tracking-wider text-moss/90 bg-cream/90 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full border border-moss/30 shadow-sm animate-pulse">
          ✨ Usap layar atau ketuk untuk membuka
        </p>
      </div>
    </div>
  );
}
