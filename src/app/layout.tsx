import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Inter } from "next/font/google";

import "./globals.css";
import { wedding } from "@/lib/config";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const title = `${wedding.groom.name} & ${wedding.bride.name} — Undangan Pernikahan`;
const description = `Undangan pernikahan ${wedding.groom.name} dan ${wedding.bride.name} di ${wedding.venue.name}.`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#f7f2ea",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${fraunces.variable} ${inter.variable} ${caveat.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
