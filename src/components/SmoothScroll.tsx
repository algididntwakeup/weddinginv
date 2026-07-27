"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { prefersReducedMotion, registerLenis } from "@/lib/scroll";

/**
 * Smooth scroll (Lenis) yang disinkronkan dengan GSAP ScrollTrigger.
 * Dimatikan otomatis kalau user mengaktifkan "reduce motion" di OS.
 */
export default function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (prefersReducedMotion()) {
      registerLenis(null);
      return;
    }

    // Reset to top to prevent offset issues after gate opening
    window.scrollTo(0, 0);

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.8,
    });

    registerLenis(lenis);
    lenis.stop(); // dilepas oleh LoadingScreen setelah animasi masuk selesai

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(raf);
      lenis.destroy();
      registerLenis(null);
    };
  }, []);

  return null;
}
