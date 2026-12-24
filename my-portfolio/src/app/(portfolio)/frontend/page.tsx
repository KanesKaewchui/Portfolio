import type { Metadata } from "next";

import PortfolioSections from "@/components/home/PortfolioSections";

import { tracks } from "@/data/tracks";

export const metadata: Metadata = tracks.frontend.metadata;

export default function FrontendPage() {
  return <PortfolioSections view="frontend" />;
}
