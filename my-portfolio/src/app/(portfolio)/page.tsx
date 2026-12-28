import type { Metadata } from "next";

import PortfolioSections from "@/components/home/PortfolioSections";

import { tracks } from "@/data/tracks";

export const metadata: Metadata = tracks.design.metadata;

export default function HomePage() {
  return <PortfolioSections view="design" />;
}
