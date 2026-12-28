import { tracks, type ViewId } from "@/data/tracks";
import { messages } from "@/i18n";

/* =========================================================
   ABOUT SECTION
========================================================= */

type AboutSectionProps = {
  view: ViewId;
};

export default function AboutSection({ view }: AboutSectionProps) {
  const { about } = tracks[view];

  return (
    <section id="about" className="section site-shell">
      <p className="eyebrow">{messages.en.about.eyebrow}</p>

      <div className="about-layout">
        <h2 className="about-statement">{about.statement}</h2>

        <p className="about-body">{about.body}</p>
      </div>
    </section>
  );
}
