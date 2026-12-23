import type { Metadata } from "next";

import PortfolioPage from "@/components/home/PortfolioPage";

import { tracks } from "@/data/tracks";

export const metadata: Metadata = tracks.all.metadata;

export default function HomePage() {
  return <PortfolioPage view="all" />;
}
