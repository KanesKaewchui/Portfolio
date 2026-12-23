import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

import AboutSection from "@/components/home/AboutSection";
import CertificationsSection from "@/components/home/CertificationsSection";
import ContactSection from "@/components/home/ContactSection";
import ExperienceSection from "@/components/home/ExperienceSection";
import HandoffSection from "@/components/home/HandoffSection";
import HeroSection from "@/components/home/HeroSection";
import WorkSections from "@/components/home/WorkSections";

import { getHeroCardSource } from "@/lib/heroCardSource";

import type { ViewId } from "@/data/tracks";

/* =========================================================
   PORTFOLIO PAGE
   Shared by "/", /design, and /frontend. The view sets the
   headline, the work shown first, and the CV on offer.
========================================================= */

type PortfolioPageProps = {
  view: ViewId;
};

export default function PortfolioPage({ view }: PortfolioPageProps) {
  return (
    <div className="track">
      <Header />

      <main>
        <HeroSection view={view} />
        <WorkSections initialView={view} />
        <HandoffSection view={view} cardSource={getHeroCardSource()} />
        <AboutSection view={view} />
        <ExperienceSection />
        <CertificationsSection />
        <ContactSection view={view} />
      </main>

      <Footer />
    </div>
  );
}
