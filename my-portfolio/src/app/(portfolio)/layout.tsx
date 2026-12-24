import type { ReactNode } from "react";

import HeroSection from "@/components/home/HeroSection";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

/* =========================================================
   PORTFOLIO LAYOUT
   Wraps "/", /design, and /frontend. The hero lives here and
   not in the pages, so it stays on screen when the visitor
   moves between them and the scene carries on.
========================================================= */

type PortfolioLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function PortfolioLayout({ children }: PortfolioLayoutProps) {
  return (
    <div className="track">
      <Header />

      <main>
        <HeroSection />

        {children}
      </main>

      <Footer />
    </div>
  );
}
