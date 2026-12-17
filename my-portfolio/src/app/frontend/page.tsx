import type { Metadata } from "next";

import RolePage from "@/components/home/RolePage";

import { tracks } from "@/data/tracks";

export const metadata: Metadata = tracks.frontend.metadata;

export default function FrontendPage() {
  return <RolePage track="frontend" />;
}
