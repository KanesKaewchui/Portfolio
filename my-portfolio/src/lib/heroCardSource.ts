import { readFileSync } from "node:fs";
import { join } from "node:path";

/* =========================================================
   HERO CARD SOURCE
   The hero shows the code of the card beside it. Reading the
   file at build time keeps the two from drifting apart.
========================================================= */

export function getHeroCardSource(): string {
  const file = readFileSync(
    join(process.cwd(), "src/components/track/HeroCard.tsx"),
    "utf8",
  );

  const start = file.indexOf("export default function");

  if (start === -1) {
    throw new Error("HeroCard.tsx has no default export to show in the hero");
  }

  return file.slice(start).trimEnd();
}
