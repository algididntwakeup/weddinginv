"use client";

import type Lenis from "lenis";

/**
 * Singleton kecil supaya loading screen bisa mengunci/melepas scroll tanpa
 * harus mengoper instance Lenis lewat props atau context.
 */
let instance: Lenis | null = null;

export function registerLenis(lenis: Lenis | null): void {
  instance = lenis;
}

export function lockScroll(): void {
  instance?.stop();
  if (typeof document !== "undefined") {
    document.documentElement.style.overflow = "hidden";
  }
}

export function unlockScroll(): void {
  if (typeof document !== "undefined") {
    document.documentElement.style.overflow = "";
  }
  instance?.start();
  instance?.scrollTo(0, { immediate: true });
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
