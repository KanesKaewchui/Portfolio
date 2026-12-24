import AboutSection from "@/components/home/AboutSection";
import CertificationsSection from "@/components/home/CertificationsSection";
import ContactSection from "@/components/home/ContactSection";
import ExperienceSection from "@/components/home/ExperienceSection";
import HandoffSection from "@/components/home/HandoffSection";
import MoreWorkSection from "@/components/home/MoreWorkSection";
import SelectedWorkSection from "@/components/home/SelectedWorkSection";

import { getHeroCardSource } from "@/lib/heroCardSource";

import type { ViewId } from "@/data/tracks";

/* =========================================================
   PORTFOLIO SECTIONS
   Everything below the hero on "/", /design, and /frontend.
   The view sets the work shown first and the CV on offer.
========================================================= */

type PortfolioSectionsProps = {
  view: ViewId;
};

export default function PortfolioSections({ view }: PortfolioSectionsProps) {
  return (
    <>
      {/* Next scrolls to the first element of a page, which starts below the
          hero. This one sits at the top, so links land on the hero instead */}
      <span className="page-top" aria-hidden="true" />

      <SelectedWorkSection view={view} />
      <MoreWorkSection view={view} />
      <HandoffSection view={view} cardSource={getHeroCardSource()} />
      <AboutSection view={view} />
      <ExperienceSection />
      <CertificationsSection />
      <ContactSection view={view} />
    </>
  );
}
