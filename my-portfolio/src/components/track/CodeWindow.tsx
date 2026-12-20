"use client";

import { useEffect, useState, type ReactNode } from "react";

/* =========================================================
   CODE WINDOW
   Editor-style panel on the /frontend hero. The text types
   itself in once, and shows in full for reduced motion.
========================================================= */

export type CodeRun = {
  /* Expression shown after the prompt, and the value it prints */
  input: string;
  output: string;
};

export type CodeField = {
  key: string;
  value: string | readonly string[];
};

type CodeWindowProps = {
  fileName: string;
  variable: string;
  fields: readonly CodeField[];
  runs?: readonly CodeRun[];
};

/* ---------------------------------------------------------
   CONSTANTS
--------------------------------------------------------- */

const TYPE_DURATION_MS = 1400;

/* ---------------------------------------------------------
   TOKENS
--------------------------------------------------------- */

type Token = {
  text: string;
  kind: "keyword" | "name" | "key" | "string" | "punct";
};

function buildLines(variable: string, fields: readonly CodeField[]): Token[][] {
  const lines: Token[][] = [
    [
      { text: "const ", kind: "keyword" },
      { text: variable, kind: "name" },
      { text: " = {", kind: "punct" },
    ],
  ];

  for (const field of fields) {
    const line: Token[] = [
      { text: `  ${field.key}`, kind: "key" },
      { text: ": ", kind: "punct" },
    ];

    if (typeof field.value === "string") {
      line.push({ text: `"${field.value}"`, kind: "string" });
    } else {
      line.push({ text: "[", kind: "punct" });

      field.value.forEach((item, index) => {
        if (index > 0) line.push({ text: ", ", kind: "punct" });
        line.push({ text: `"${item}"`, kind: "string" });
      });

      line.push({ text: "]", kind: "punct" });
    }

    line.push({ text: ",", kind: "punct" });
    lines.push(line);
  }

  lines.push([{ text: "};", kind: "punct" }]);

  return lines;
}

/* ---------------------------------------------------------
   COMPONENT
--------------------------------------------------------- */

export default function CodeWindow({
  fileName,
  variable,
  fields,
  runs = [],
}: CodeWindowProps) {
  const [ranCount, setRanCount] = useState(0);

  const lines = buildLines(variable, fields);
  const total = lines.reduce(
    (sum, line) =>
      sum + line.reduce((n, token) => n + token.text.length, 0) + 1,
    0,
  );

  /* Server render and no-JS show the full text */
  const [shown, setShown] = useState(total);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const start = performance.now();

    setShown(0);

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / TYPE_DURATION_MS);

      setShown(Math.round(progress * total));

      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [total]);

  /* Cut the tokens at the typed position */
  let remaining = shown;
  let caretPlaced = false;
  const rendered: ReactNode[] = lines.map((line, lineIndex) => {
    const parts: ReactNode[] = [];

    line.forEach((token, tokenIndex) => {
      if (remaining <= 0) return;

      const text = token.text.slice(0, remaining);
      remaining -= token.text.length;

      parts.push(
        <span
          key={tokenIndex}
          className={`code-token code-token--${token.kind}`}>
          {text}
        </span>,
      );
    });

    remaining -= 1;

    /* Caret sits at the end of the line being typed */
    const isLast = lineIndex === lines.length - 1;
    if (!caretPlaced && (remaining < 0 || isLast)) {
      caretPlaced = true;
      parts.push(<span key="caret" className="code-caret" />);
    }

    return (
      <span key={lineIndex} className="code-line">
        <span className="code-line-number" aria-hidden="true">
          {lineIndex + 1}
        </span>

        <span className="code-line-text">{parts}</span>
      </span>
    );
  });

  return (
    <figure className="code-window">
      <figcaption className="code-window-bar">
        <span className="code-window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>

        <span className="code-window-file">{fileName}</span>

        {runs.length > 0 && (
          <button
            type="button"
            className="code-window-run"
            onClick={() =>
              setRanCount((count) => (count >= runs.length ? 0 : count + 1))
            }>
            {ranCount >= runs.length ? "Clear" : "Run"}
            <span aria-hidden="true">
              {ranCount >= runs.length ? " ⟲" : " ▶"}
            </span>
          </button>
        )}
      </figcaption>

      {/* Screen readers get the full text at once */}
      <pre className="code-window-body" aria-hidden="true">
        <code>{rendered}</code>
      </pre>

      {runs.length > 0 && (
        <div
          className={`code-console${ranCount > 0 ? " is-open" : ""}`}
          aria-live="polite">
          {runs.slice(0, ranCount).map((run) => (
            <div key={run.input} className="code-console-entry">
              <span className="code-console-input">
                <span aria-hidden="true">&gt; </span>
                {run.input}
              </span>

              <span className="code-console-output">{run.output}</span>
            </div>
          ))}

          {ranCount === 0 && (
            <span className="code-console-hint">
              Press Run to query the object
            </span>
          )}
        </div>
      )}

      <p className="sr-only">
        {fields
          .map(
            (field) =>
              `${field.key}: ${typeof field.value === "string" ? field.value : field.value.join(", ")}`,
          )
          .join(". ")}
      </p>
    </figure>
  );
}
