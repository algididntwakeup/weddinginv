"use client";

import React from "react";
import Image from "next/image";

interface FloralProps {
  className?: string;
  style?: React.CSSProperties;
}

/** Bunga Botanical Collage Style (Peony Blossom) */
export function FloralPeony({ className, style }: FloralProps) {
  return (
    <svg viewBox="0 0 160 160" fill="none" className={className} style={style} aria-hidden="true">
      <circle cx="80" cy="80" r="72" fill="#f4dcd6" opacity="0.4" />
      {/* Outer Petals */}
      <path
        d="M80 20 C100 15 130 35 135 60 C140 85 125 115 100 135 C75 155 40 145 25 120 C10 95 20 65 45 35 C70 5 60 25 80 20 Z"
        fill="#e3c5b4"
        opacity="0.8"
      />
      <path
        d="M80 32 C95 28 118 45 120 65 C122 85 110 108 90 120 C70 132 45 124 35 105 C25 86 35 60 55 42 C75 24 65 36 80 32 Z"
        fill="#fcf6f0"
      />
      {/* Inner Petals */}
      <path
        d="M80 48 C90 45 105 58 106 72 C107 86 98 100 84 108 C70 116 52 110 46 96 C40 82 48 64 62 52 C76 40 70 51 80 48 Z"
        fill="#bb8770"
        opacity="0.75"
      />
      {/* Center Details */}
      <circle cx="80" cy="78" r="14" fill="#43594a" />
      <circle cx="82" cy="76" r="6" fill="#f7f2ea" />
      <path d="M72 65 L76 72 M88 65 L84 72 M70 85 L76 80 M88 85 L82 80" stroke="#f7f2ea" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Daun Eucalyptus/Monstera Collage Cutout */
export function BotanicalLeaf({ className, style }: FloralProps) {
  return (
    <svg viewBox="0 0 140 220" fill="none" className={className} style={style} aria-hidden="true">
      {/* Main Stem */}
      <path d="M70 210 Q65 110 70 10" stroke="#43594a" strokeWidth="3.5" strokeLinecap="round" />
      {/* Leaves */}
      <path
        d="M70 180 C100 170 130 140 120 110 C100 115 75 145 70 180 Z"
        fill="#8fa68d"
        opacity="0.9"
      />
      <path
        d="M70 150 C40 140 10 110 20 80 C40 85 65 115 70 150 Z"
        fill="#a9bda6"
        opacity="0.85"
      />
      <path
        d="M70 110 C100 100 125 75 115 45 C95 50 75 80 70 110 Z"
        fill="#c3d0bd"
      />
      <path
        d="M70 70 C45 60 25 40 35 15 C50 20 65 45 70 70 Z"
        fill="#43594a"
        opacity="0.8"
      />
    </svg>
  );
}

/** Tape / Stiker Sobekan Kertas Transparan */
export function PaperTape({ className, style }: FloralProps) {
  return (
    <div
      className={`paper-tape ${className || ""}`}
      style={style}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-white/30 backdrop-blur-[1px]" />
    </div>
  );
}

/** Stiker Stamps Vintage / Envelope Seal Accent */
export function StampSeal({ className, text = "ALGI & UNAN • 2026" }: FloralProps & { text?: string }) {
  return (
    <div className={`relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-moss bg-mist/90 shadow-md ${className || ""}`}>
      <svg className="absolute inset-0 h-full w-full rotate-45 text-moss/20" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
      </svg>
      <div className="text-center font-cute leading-tight text-ink">
        <span className="block text-xs uppercase tracking-widest text-clay font-bold">Love</span>
        <span className="block text-sm font-semibold">{text}</span>
      </div>
    </div>
  );
}

/** Collage Polaroid Frame Component */
export function PolaroidCard({
  imageSrc,
  caption,
  rotate = "-3deg",
  className = "",
}: {
  imageSrc?: string;
  caption?: string;
  rotate?: string;
  className?: string;
}) {
  return (
    <div
      className={`polaroid-frame group ${className}`}
      style={{ transform: `rotate(${rotate})` }}
    >
      <PaperTape className="-top-3 left-1/2 -translate-x-1/2 -rotate-3" />
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-mist">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={caption || "Momen Algi & Unan"}
            fill
            sizes="(max-width: 768px) 100vw, 300px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-sage-mist via-cream to-blush">
            <FloralPeony className="h-16 w-16 opacity-60" />
            <span className="mt-2 font-cute text-sm text-moss">Algi &amp; Unan</span>
          </div>
        )}
      </div>
      {caption && (
        <p className="mt-3 text-center font-cute text-lg text-ink/90">{caption}</p>
      )}
    </div>
  );
}
