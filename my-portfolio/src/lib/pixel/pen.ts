/* =========================================================
   PIXEL PEN
   Small helpers for scenes drawn in code, one unit per pixel
========================================================= */

export type Pen = {
  /* Filled rectangle, one pixel by default */
  box: (color: string, x: number, y: number, w?: number, h?: number) => void;
  /* Checkerboard fill, for shading between two flat colors */
  dither: (color: string, x: number, y: number, w: number, h: number) => void;
  /* Rows of characters, each mapped to a color. "." is empty */
  sprite: (
    rows: readonly string[],
    colors: Record<string, string>,
    x: number,
    y: number,
    flip?: boolean,
  ) => void;
  /* Filled circle */
  disc: (color: string, cx: number, cy: number, r: number) => void;
  /* Hanging cable from one point to another */
  cable: (
    color: string,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    sag: number,
  ) => void;
  text: (color: string, value: string, x: number, y: number) => void;
};

/* 3 x 5 letters for signs */
const GLYPHS: Record<string, readonly string[]> = {
  D: ["##.", "#.#", "#.#", "#.#", "##."],
  E: ["###", "#..", "##.", "#..", "###"],
  I: ["###", ".#.", ".#.", ".#.", "###"],
  U: ["#.#", "#.#", "#.#", "#.#", "###"],
  V: ["#.#", "#.#", "#.#", "#.#", ".#."],
  X: ["#.#", "#.#", ".#.", "#.#", "#.#"],
};

export function createPen(ctx: CanvasRenderingContext2D): Pen {
  const box: Pen["box"] = (color, x, y, w = 1, h = 1) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };

  const sprite: Pen["sprite"] = (rows, colors, x, y, flip = false) => {
    rows.forEach((row, dy) => {
      for (let i = 0; i < row.length; i += 1) {
        const color = colors[row[i]];

        if (color) box(color, x + (flip ? row.length - 1 - i : i), y + dy);
      }
    });
  };

  return {
    box,
    sprite,

    dither(color, x, y, w, h) {
      for (let dy = 0; dy < h; dy += 1) {
        for (let dx = (x + y + dy) % 2; dx < w; dx += 2) {
          box(color, x + dx, y + dy);
        }
      }
    },

    disc(color, cx, cy, r) {
      for (let dy = -r; dy <= r; dy += 1) {
        const half = Math.round(Math.sqrt(r * r - dy * dy));

        box(color, cx - half, cy + dy, half * 2, 1);
      }
    },

    cable(color, x1, y1, x2, y2, sag) {
      for (let x = x1; x <= x2; x += 1) {
        const p = (x - x1) / (x2 - x1);

        box(color, x, y1 + (y2 - y1) * p + sag * 4 * p * (1 - p));
      }
    },

    text(color, value, x, y) {
      [...value].forEach((letter, index) => {
        sprite(GLYPHS[letter] ?? [], { "#": color }, x + index * 4, y);
      });
    },
  };
}
