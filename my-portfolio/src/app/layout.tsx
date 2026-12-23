import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Jersey_10, Geist, Geist_Mono } from "next/font/google";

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
   Pixel for headlines, sans for text, mono for code
========================================================= */

const jersey = Jersey_10({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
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
      className={`${jersey.variable} ${geist.variable} ${geistMono.variable}`}
      suppressHydrationWarning>
      <body>
        <PortfolioProvider>{children}</PortfolioProvider>
      </body>
    </html>
  );
}
