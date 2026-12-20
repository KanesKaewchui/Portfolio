import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Fraunces, Geist, Geist_Mono } from "next/font/google";

import { PortfolioProvider } from "@/providers/PortfolioProvider";

import "./globals.css";

/* =========================================================
   METADATA
========================================================= */

export const metadata: Metadata = {
  title: "Kanes Kaewchui: UX/UI Designer & Frontend Developer",
  description:
    "UX/UI designer and frontend developer in Bangkok. See design case studies and frontend projects.",
};

/* =========================================================
   FONTS
   Used by the role pages: serif for /design, mono for /frontend
========================================================= */

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

/* =========================================================
   TYPES
========================================================= */

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

/* =========================================================
   ROOT LAYOUT
========================================================= */

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${geist.variable} ${geistMono.variable}`}
      suppressHydrationWarning>
      <body>
        <PortfolioProvider>{children}</PortfolioProvider>
      </body>
    </html>
  );
}
