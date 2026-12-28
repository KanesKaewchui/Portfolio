"use client";

import { useState, type CSSProperties, type ReactNode } from "react";

import { AboutKanes } from "@/components/about/AboutKanes";
import PixelIcon from "@/components/pixel/PixelIcon";

/* =========================================================
   DESIGN / CODE SPLIT
   One card as a design and as code, with a divider to drag
   between them.
========================================================= */

type DesignCodeSplitProps = {
  code: string;
};

/* Divider position in percent: 100 is all design, 0 is all code.
   It starts where every line of code fits */
const START = 40;
const ALL_DESIGN = 100;

const TOKENS =
  /("[^"]*")|\b(export|function|return)\b|(<\/?[A-Za-z]\w*|\/?>)|(\b\w+(?==))/g;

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

export default function DesignCodeSplit({ code }: DesignCodeSplitProps) {
  const [split, setSplit] = useState(START);

  return (
    <figure className="split">
      <figcaption className="split-bar">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>

        AboutKanes.tsx
      </figcaption>

      <div
        className="split-stage"
        style={{ "--split": `${split}%` } as CSSProperties}>
        <div className="split-design">
          <div className="split-selection">
            <AboutKanes />

            <span className="split-spec" aria-hidden="true">
              Padding 16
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
          onChange={(event) => setSplit(Number(event.target.value))}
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
