import DesignCodeSplit from "@/components/track/DesignCodeSplit";

import { tracks, type ViewId } from "@/data/tracks";
import { messages } from "@/i18n";

/* =========================================================
   HANDOFF SECTION
   One card shown as a design and as the code behind it
========================================================= */

type HandoffSectionProps = {
  view: ViewId;
  /* Source of the card in the design/code panel */
  cardSource: string;
};

export default function HandoffSection({
  view,
  cardSource,
}: HandoffSectionProps) {
  const t = messages.en.handoff;

  return (
    <section className="section site-shell handoff">
      <div className="handoff-copy">
        <p className="eyebrow">{t.eyebrow}</p>

        <h2>{t.title}</h2>

        <p>{t.body}</p>
      </div>

      <DesignCodeSplit code={cardSource} start={tracks[view].split} />
    </section>
  );
}
