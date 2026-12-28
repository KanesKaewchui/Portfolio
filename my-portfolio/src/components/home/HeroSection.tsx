"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";

import StudioScene from "@/components/pixel/StudioScene";

import { isTrackId, tracks, type TrackId } from "@/data/tracks";

/* =========================================================
   HERO SECTION
   The copy of both views is stacked in the same spot and
   only the current one is visible. That keeps the height equal,
   so the scene never moves, and lets the copy cross-fade.
========================================================= */

const VIEWS: readonly TrackId[] = ["design", "frontend"];

export default function HeroSection() {
  const segment = useSelectedLayoutSegment();
  const view = isTrackId(segment) ? segment : "design";

  return (
    <section className="hero-section hero-section--studio site-shell">
      <div className="hero-stack">
        {VIEWS.map((id) => (
          <HeroCopy key={id} view={id} active={id === view} />
        ))}
      </div>

      <StudioScene view={view} />
    </section>
  );
}

/* =========================================================
   TYPES
========================================================= */

type HeroCopyProps = {
  view: TrackId;
  active: boolean;
};

/* =========================================================
   HEADLINE AND ACTIONS
========================================================= */

function HeroCopy({ view, active }: HeroCopyProps) {
  const { hero } = tracks[view];

  return (
    <div className="hero-main hero-layer" data-active={active} inert={!active}>
      <p className="eyebrow">{hero.eyebrow}</p>

      <h1 className="hero-title">
        {hero.headline.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </h1>

      <p className="hero-description">{hero.description}</p>

      <div className="hero-actions">
        {hero.actions.map((action, index) => {
          const className = `button ${index === 0 ? "button--primary" : "button--ghost"}`;

          /* CVs and other sites are not pages of this app, so a plain link */
          return action.href.startsWith("#") ? (
            <Link key={action.label} href={action.href} className={className}>
              {action.label}
            </Link>
          ) : (
            <a
              key={action.label}
              href={action.href}
              className={className}
              target="_blank"
              rel="noreferrer">
              {action.label}
            </a>
          );
        })}
      </div>
    </div>
  );
}
