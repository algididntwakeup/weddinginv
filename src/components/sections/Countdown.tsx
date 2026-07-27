"use client";

import { useEffect, useState } from "react";

import { wedding } from "@/lib/config";

interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function remainingFrom(target: number): Remaining {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const pad = (value: number) => String(value).padStart(2, "0");

export default function Countdown() {
  const target = new Date(wedding.date).getTime();
  const [remaining, setRemaining] = useState<Remaining | null>(null);

  useEffect(() => {
    setRemaining(remainingFrom(target));
    const timer = window.setInterval(() => setRemaining(remainingFrom(target)), 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  const units: Array<[label: string, value: string]> = remaining
    ? [
        ["Hari", pad(remaining.days)],
        ["Jam", pad(remaining.hours)],
        ["Menit", pad(remaining.minutes)],
        ["Detik", pad(remaining.seconds)],
      ]
    : [
        ["Hari", "--"],
        ["Jam", "--"],
        ["Menit", "--"],
        ["Detik", "--"],
      ];

  return (
    <section id="hitung-mundur" className="border-y border-moss/15 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Menuju hari itu</p>
            <p className="mt-3 max-w-xs font-display text-2xl leading-snug">
              Waktu berjalan, dan kami menghitungnya bersama Anda.
            </p>
          </div>

          <div className="grid grid-cols-4 gap-4 md:gap-8">
            {units.map(([label, value]) => (
              <div key={label} className="text-center md:text-right">
                <p
                  className="font-display text-[clamp(2rem,7vw,3.75rem)] leading-none tabular-nums"
                  suppressHydrationWarning
                >
                  {value}
                </p>
                <p className="eyebrow mt-2">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {!wedding.isDateConfirmed && (
          <p className="mt-8 text-xs text-moss/70">
            Catatan: tanggal dan jam pasti belum ditentukan. Hitung mundur ini masih memakai
            tanggal sementara.
          </p>
        )}
      </div>
    </section>
  );
}
