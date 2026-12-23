import type { Metadata } from "next";

import PortfolioPage from "@/components/home/PortfolioPage";

import { tracks } from "@/data/tracks";

export const metadata: Metadata = tracks.frontend.metadata;

export default function FrontendPage() {
  return <PortfolioPage view="frontend" />;
}
