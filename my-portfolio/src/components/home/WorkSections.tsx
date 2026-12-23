"use client";

import { useState } from "react";

import MoreWorkSection from "@/components/home/MoreWorkSection";
import SelectedWorkSection from "@/components/home/SelectedWorkSection";

import type { ViewId } from "@/data/tracks";

/* =========================================================
   WORK SECTIONS
   One filter for the featured projects and the smaller ones
========================================================= */

type WorkSectionsProps = {
  initialView: ViewId;
};

export default function WorkSections({ initialView }: WorkSectionsProps) {
  const [view, setView] = useState<ViewId>(initialView);

  return (
    <>
      <SelectedWorkSection view={view} onViewChange={setView} />

      <MoreWorkSection view={view} />
    </>
  );
}
