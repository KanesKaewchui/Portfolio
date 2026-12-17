import type { Metadata } from "next";
import type { ReactNode } from "react";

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
    <html lang="en" suppressHydrationWarning>
      <body>
        <PortfolioProvider>{children}</PortfolioProvider>
      </body>
    </html>
  );
}
