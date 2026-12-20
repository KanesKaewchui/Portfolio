"use client";

import Link from "next/link";

import CodeWindow from "@/components/track/CodeWindow";
import DesignProcess from "@/components/track/DesignProcess";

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

  const t: {
    eyebrow: string;
    headline: readonly string[];
    description: string;
    focus: string;
    background: string;
    actions: readonly { label: string; href: string }[];
    process?: readonly string[];
    code?: (typeof tracks)["frontend"]["hero"]["code"];
    codeRuns?: (typeof tracks)["frontend"]["hero"]["codeRuns"];
  } = track
    ? tracks[track].hero
    : {
        ...labels,
        actions: [
          { label: labels.primaryCta, href: "/design" },
          { label: labels.secondaryCta, href: "/frontend" },
        ],
      };

  return (
    <section
      className={`hero-section site-shell${t.code ? " hero-section--code" : ""}`}>
      <div className="hero-main">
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

        {t.process ? (
          <DesignProcess steps={t.process} />
        ) : (
          <div className="hero-accent" aria-hidden="true">
            <span />
            <span />
          </div>
        )}

        {/* =====================================================
          DESCRIPTION
      ===================================================== */}

        <p className="hero-description">{t.description}</p>

        {/* =====================================================
          META
      ===================================================== */}

        {!t.code && (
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
        )}

        {/* =====================================================
          ACTIONS
      ===================================================== */}

        <div className="hero-actions">
          {t.actions.map((action, index) => {
            const isPage =
              action.href.startsWith("#") || /^\/\w+$/.test(action.href);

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
      </div>

      {t.code && (
        <CodeWindow
          fileName="kanes.ts"
          variable="kanes"
          fields={t.code}
          runs={t.codeRuns}
        />
      )}
    </section>
  );
}
