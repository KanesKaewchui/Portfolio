import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Bricolage_Grotesque, Geist, Geist_Mono, Jersey_10 } from "next/font/google";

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
   Grotesque for headlines, pixel for the wordmark, sans for text, mono for code
========================================================= */

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jersey = Jersey_10({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pixel",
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
      className={`${bricolage.variable} ${jersey.variable} ${geist.variable} ${geistMono.variable}`}
      suppressHydrationWarning>
      <body>
        <PortfolioProvider>{children}</PortfolioProvider>
      </body>
    </html>
  );
}
