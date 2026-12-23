"use client";

import { useState, type CSSProperties, type ReactNode } from "react";

import PixelIcon from "@/components/pixel/PixelIcon";
import HeroCard from "@/components/track/HeroCard";

/* =========================================================
   DESIGN / CODE SPLIT
   The same card as a design and as code, with a divider to
   drag between them. Run clears the code off the card.
========================================================= */

type DesignCodeSplitProps = {
  code: string;
  /* Divider position in percent: 100 is all design, 0 is all code */
  start: number;
};

const ALL_DESIGN = 100;

const TOKENS =
  /("[^"]*")|\b(export|default|function|return)\b|(<\/?[A-Za-z]\w*|\/?>)|(\b\w+(?==))/g;

const TOKEN_KINDS = ["string", "keyword", "tag", "attr"] as const;

/* ---------------------------------------------------------
   HIGHLIGHT
--------------------------------------------------------- */

function highlight(line: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let last = 0;

  for (const match of line.matchAll(TOKENS)) {
    const kind = TOKEN_KINDS[match.slice(1).findIndex(Boolean)];

    parts.push(line.slice(last, match.index));
    parts.push(
      <span key={match.index} className={`code-token--${kind}`}>
        {match[0]}
      </span>,
    );

    last = match.index + match[0].length;
  }

  parts.push(line.slice(last));

  return parts;
}

/* ---------------------------------------------------------
   COMPONENT
--------------------------------------------------------- */

export default function DesignCodeSplit({ code, start }: DesignCodeSplitProps) {
  const [split, setSplit] = useState(start);
  const [gliding, setGliding] = useState(false);

  const hasRun = split === ALL_DESIGN;

  const drag = (value: number) => {
    setGliding(false);
    setSplit(value);
  };

  const run = () => {
    setGliding(true);
    setSplit(hasRun ? start : ALL_DESIGN);
  };

  return (
    <figure className="split">
      <figcaption className="split-bar">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>

        <span className="split-file">HeroCard.tsx</span>

        <button type="button" className="split-run" onClick={run}>
          {hasRun ? "Show code" : "Run"}
          {!hasRun && <PixelIcon name="play" size={9} />}
        </button>
      </figcaption>

      <div
        className={`split-stage${gliding ? " is-gliding" : ""}`}
        style={{ "--split": `${split}%` } as CSSProperties}>
        <div className="split-design">
          <div className="split-selection">
            <HeroCard
              title="Kachen Corporate Website"
              tags={["UX/UI", "Frontend"]}
              image="/images/work/kachen/case-cover.png"
            />

            <span className="split-spec split-spec--image" aria-hidden="true">
              16:10
            </span>

            <span className="split-spec split-spec--padding" aria-hidden="true">
              Padding 20
            </span>
          </div>
        </div>

        <pre className="split-code" aria-hidden="true">
          <code>
            {code.split("\n").map((line, index) => (
              <span key={index} className="split-line">
                <span className="split-line-number">{index + 1}</span>
                <span>{highlight(line)}</span>
              </span>
            ))}
          </code>
        </pre>

        <input
          type="range"
          className="split-range"
          min={0}
          max={ALL_DESIGN}
          value={split}
          onChange={(event) => drag(Number(event.target.value))}
          aria-label="Compare the design with its code"
          aria-valuetext={`${split}% design, ${ALL_DESIGN - split}% code`}
        />

        <span className="split-handle" aria-hidden="true">
          <PixelIcon name="drag" />
        </span>
      </div>
    </figure>
  );
}
