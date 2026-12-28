import DesignCodeSplit from "@/components/about/DesignCodeSplit";

import { tracks, type TrackId } from "@/data/tracks";
import { messages } from "@/i18n";
import { getAboutCardSource } from "@/lib/aboutCardSource";

/* =========================================================
   ABOUT SECTION
========================================================= */

type AboutSectionProps = {
  view: TrackId;
};

export default function AboutSection({ view }: AboutSectionProps) {
  const { about } = tracks[view];

  return (
    <section id="about" className="section site-shell">
      <p className="eyebrow">{messages.en.about.eyebrow}</p>

      <div className="about-layout">
        <div>
          <h2 className="about-statement">
            {/* Keeps words like "full-stack" on one line */}
            {about.statement.split(/(\w+-\w+)/).map((part, index) =>
              index % 2 === 1 ? <span key={part}>{part}</span> : part,
            )}
          </h2>

          <p className="about-body">{about.body}</p>
        </div>

        <DesignCodeSplit code={getAboutCardSource()} />
      </div>
    </section>
  );
}
