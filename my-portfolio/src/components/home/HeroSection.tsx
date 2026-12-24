"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";

import StudioScene from "@/components/pixel/StudioScene";
import DesignProcess from "@/components/track/DesignProcess";

import { isTrackId, tracks, type ViewId } from "@/data/tracks";
import { messages } from "@/i18n";

/* =========================================================
   HERO SECTION
   The copy of all three views is stacked in the same spot and
   only the current one is visible. That keeps the height equal,
   so the scene never moves, and lets the copy cross-fade.
========================================================= */

const VIEWS: readonly ViewId[] = ["all", "design", "frontend"];

export default function HeroSection() {
  const segment = useSelectedLayoutSegment();
  const view: ViewId = isTrackId(segment) ? segment : "all";

  return (
    <section className="hero-section hero-section--studio site-shell">
      <div className="hero-stack">
        {VIEWS.map((id) => (
          <HeroCopy key={id} view={id} active={id === view} />
        ))}
      </div>

      <StudioScene view={view} />

      <div className="hero-foot hero-stack">
        {VIEWS.map((id) => (
          <HeroFoot key={id} view={id} active={id === view} />
        ))}
      </div>
    </section>
  );
}

/* =========================================================
   TYPES
========================================================= */

type HeroPartProps = {
  view: ViewId;
  active: boolean;
};

/* =========================================================
   HEADLINE AND ACTIONS
========================================================= */

function HeroCopy({ view, active }: HeroPartProps) {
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
          const isAnchor = action.href.startsWith("#");

          return (
            <Link
              key={action.label}
              href={action.href}
              className={`button ${index === 0 ? "button--primary" : "button--ghost"}`}
              target={isAnchor ? undefined : "_blank"}
              rel={isAnchor ? undefined : "noreferrer"}>
              {action.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   PROCESS AND META
========================================================= */

function HeroFoot({ view, active }: HeroPartProps) {
  const labels = messages.en.hero;
  const { hero } = tracks[view];

  const meta = [
    { label: labels.basedInLabel, value: labels.basedIn },
    { label: labels.focusLabel, value: hero.focus },
    { label: labels.backgroundLabel, value: hero.background },
  ];

  return (
    <div className="hero-foot-content hero-layer" data-active={active} inert={!active}>
      <div className="hero-meta">
        {meta.map((item) => (
          <div key={item.label} className="hero-meta-item">
            <span className="meta-label">{item.label}</span>

            <span>{item.value}</span>
          </div>
        ))}
      </div>

      {hero.process && <DesignProcess steps={hero.process} />}
    </div>
  );
}
