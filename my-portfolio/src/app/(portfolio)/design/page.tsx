import type { Metadata } from "next";

import PortfolioSections from "@/components/home/PortfolioSections";

import { tracks } from "@/data/tracks";

export const metadata: Metadata = tracks.design.metadata;

export default function DesignPage() {
  return <PortfolioSections view="design" />;
}
