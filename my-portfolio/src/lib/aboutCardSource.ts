import { readFileSync } from "node:fs";
import { join } from "node:path";

/* =========================================================
   ABOUT CARD SOURCE
   The About section shows the code of its own card. Reading
   the file at build time keeps the two from drifting apart.
========================================================= */

export function getAboutCardSource(): string {
  const file = readFileSync(
    join(process.cwd(), "src/components/about/AboutKanes.tsx"),
    "utf8",
  );

  const start = file.indexOf("export function");

  if (start === -1) {
    throw new Error("AboutKanes.tsx has no exported function to show");
  }

  /* Tabs let small screens narrow the indent */
  return file.slice(start).trimEnd().replaceAll("  ", "\t");
}
