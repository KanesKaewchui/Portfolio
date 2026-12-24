"use client";

import type { CSSProperties } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { disciplineLabels } from "@/data/tracks";
import { messages } from "@/i18n";

/* =========================================================
   VIEW SWITCH
   Moves between "/", /design, and /frontend. Case studies
   belong to no single view, so it is hidden there.
========================================================= */

const VIEWS = [
  { href: "/", label: messages.en.nav.viewAll },
  { href: "/design", label: disciplineLabels.design },
  { href: "/frontend", label: disciplineLabels.frontend },
];

type ViewSwitchProps = {
  onNavigate?: () => void;
};

export default function ViewSwitch({ onNavigate }: ViewSwitchProps) {
  const pathname = usePathname();

  const current = VIEWS.findIndex((view) => view.href === pathname);

  if (current < 0) return null;

  /* Back to the hero, where the change shows */
  const handleNavigate = () => {
    window.scrollTo({ top: 0 });
    onNavigate?.();
  };

  return (
    <div
      className="view-switch"
      role="group"
      aria-label={messages.en.nav.views}
      style={{ "--view": current } as CSSProperties}>
      {VIEWS.map((view, index) => (
        <Link
          key={view.href}
          href={view.href}
          scroll={false}
          onNavigate={handleNavigate}
          aria-current={index === current ? "page" : undefined}>
          {view.label}
        </Link>
      ))}
    </div>
  );
}
