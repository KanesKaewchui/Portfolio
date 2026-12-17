import type { Metadata } from "next";

import RolePage from "@/components/home/RolePage";

import { tracks } from "@/data/tracks";

export const metadata: Metadata = tracks.design.metadata;

export default function DesignPage() {
  return <RolePage track="design" />;
}
