"use client";

import Link from "next/link";

import { tracks, type TrackId } from "@/data/tracks";
import { messages } from "@/i18n";

/* =========================================================
   HERO SECTION
========================================================= */

type HeroSectionProps = {
  /* Omit on the home page, which links to both role pages */
  track?: TrackId;
};

export default function HeroSection({ track }: HeroSectionProps) {
  const labels = messages.en.hero;

  const t = track
    ? tracks[track].hero
    : {
        ...labels,
        actions: [
          { label: labels.primaryCta, href: "/design" },
          { label: labels.secondaryCta, href: "/frontend" },
        ],
      };

  return (
    <section className="hero-section site-shell">
      {/* =====================================================
          SECTION LABEL
      ===================================================== */}

      <p className="eyebrow">{t.eyebrow}</p>

      {/* =====================================================
          HEADLINE
      ===================================================== */}

      <h1 className="hero-title">
        {t.headline.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </h1>

      {/* =====================================================
          ACCENT
      ===================================================== */}

      <div className="hero-accent" aria-hidden="true">
        <span />
        <span />
      </div>

      {/* =====================================================
          DESCRIPTION
      ===================================================== */}

      <p className="hero-description">{t.description}</p>

      {/* =====================================================
          META
      ===================================================== */}

      <div className="hero-meta">
        <div className="hero-meta-item">
          <span className="meta-label">{labels.basedInLabel}</span>

          <span>{labels.basedIn}</span>
        </div>

        <div className="hero-meta-item">
          <span className="meta-label">{labels.focusLabel}</span>

          <span>{t.focus}</span>
        </div>

        <div className="hero-meta-item">
          <span className="meta-label">{labels.backgroundLabel}</span>

          <span>{t.background}</span>
        </div>
      </div>

      {/* =====================================================
          ACTIONS
      ===================================================== */}

      <div className="hero-actions">
        {t.actions.map((action, index) => {
          const isPage = action.href.startsWith("#") || /^\/\w+$/.test(action.href);

          return (
            <Link
              key={action.label}
              href={action.href}
              className={`button ${index === 0 ? "button--primary" : "button--ghost"}`}
              target={isPage ? undefined : "_blank"}
              rel={isPage ? undefined : "noreferrer"}>
              {action.label}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
