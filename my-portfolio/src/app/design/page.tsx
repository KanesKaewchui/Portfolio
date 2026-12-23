import type { Metadata } from "next";

import PortfolioPage from "@/components/home/PortfolioPage";

import { tracks } from "@/data/tracks";

export const metadata: Metadata = tracks.design.metadata;

export default function DesignPage() {
  return <PortfolioPage view="design" />;
}
