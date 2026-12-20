import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

import AboutSection from "@/components/home/AboutSection";
import CertificationsSection from "@/components/home/CertificationsSection";
import ContactSection from "@/components/home/ContactSection";
import ExperienceSection from "@/components/home/ExperienceSection";
import HeroSection from "@/components/home/HeroSection";
import MoreWorkSection from "@/components/home/MoreWorkSection";
import SelectedWorkSection from "@/components/home/SelectedWorkSection";

import GridSpotlight from "@/components/track/GridSpotlight";

import type { TrackId } from "@/data/tracks";

/* =========================================================
   ROLE PAGE
   Shared layout for /design and /frontend
========================================================= */

type RolePageProps = {
  track: TrackId;
};

export default function RolePage({ track }: RolePageProps) {
  return (
    <div className={`track track--${track}`} data-track={track}>
      {track === "frontend" && <GridSpotlight />}

      <Header />

      <main>
        <HeroSection track={track} />
        <SelectedWorkSection track={track} />
        <MoreWorkSection track={track} />
        <AboutSection track={track} />
        <ExperienceSection />
        <CertificationsSection />
        <ContactSection track={track} />
      </main>

      <Footer />
    </div>
  );
}
