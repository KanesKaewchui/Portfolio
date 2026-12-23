import Link from "next/link";

import DesignCodeSplit from "@/components/track/DesignCodeSplit";
import DesignProcess from "@/components/track/DesignProcess";

import { tracks, type ViewId } from "@/data/tracks";
import { messages } from "@/i18n";

/* =========================================================
   HERO SECTION
========================================================= */

type HeroSectionProps = {
  view: ViewId;
  /* Source of the card in the design/code panel */
  cardSource: string;
};

export default function HeroSection({ view, cardSource }: HeroSectionProps) {
  const labels = messages.en.hero;
  const { hero } = tracks[view];

  const meta = [
    { label: labels.basedInLabel, value: labels.basedIn },
    { label: labels.focusLabel, value: hero.focus },
    { label: labels.backgroundLabel, value: hero.background },
  ];

  return (
    <section className="hero-section hero-section--split site-shell">
      <div className="hero-main">
        <p className="eyebrow">{hero.eyebrow}</p>

        <h1 className="hero-title">
          {hero.headline.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>

        <p className="hero-description">{hero.description}</p>

        {/* =====================================================
          ACTIONS
      ===================================================== */}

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

      <DesignCodeSplit code={cardSource} start={hero.split} />

      {/* =====================================================
          PROCESS AND META
      ===================================================== */}

      <div className="hero-foot">
        {hero.process && <DesignProcess steps={hero.process} />}

        <div className="hero-meta">
          {meta.map((item) => (
            <div key={item.label} className="hero-meta-item">
              <span className="meta-label">{item.label}</span>

              <span>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
