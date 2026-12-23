import { createPen } from "./pen";

/* =========================================================
   SKYLINE SCENE
   Bangkok at night along the bottom of the contact section
========================================================= */

export const SKYLINE_HEIGHT = 76;

const FAR = "#3a2a86";
const NEAR = "#1d1350";
const EDGE = "#4a37a0";
const LIGHTS = ["#ffd84d", "#ff9d85", "#a6e8cf"];

/* Stable pseudo-random number, so windows do not jump between frames */
function noise(n: number) {
  const value = Math.sin(n * 127.1) * 43758.5453;

  return value - Math.floor(value);
}

export function drawSkyline(
  ctx: CanvasRenderingContext2D,
  { width, time, frame }: { width: number; time: number; frame: number },
) {
  const pen = createPen(ctx);
  const rail = 60;

  ctx.clearRect(0, 0, width, SKYLINE_HEIGHT);

  /* Stars */
  for (let i = 0; i < width / 9; i += 1) {
    const bright = (frame + i * 7) % 40 > 5;

    pen.box(
      bright ? "#d8ccff" : "#5a47b0",
      noise(i) * width,
      noise(i + 50) * 34,
    );
  }

  /* Far towers */
  for (let x = 0, i = 0; x < width; i += 1) {
    const w = 8 + Math.floor(noise(i + 9) * 12);
    const h = 14 + Math.floor(noise(i + 31) * 26);

    pen.box(FAR, x, rail - h, w, h);
    x += w + Math.floor(noise(i + 77) * 5);
  }

  /* Near blocks with lit windows */
  for (let x = -4, i = 0; x < width; i += 1) {
    const w = 14 + Math.floor(noise(i + 200) * 14);
    const h = 8 + Math.floor(noise(i + 300) * 20);
    const top = rail - h;

    pen.box(NEAR, x, top, w, h);
    pen.box(EDGE, x, top, w, 1);

    for (let wy = top + 3; wy < rail - 3; wy += 4) {
      for (let wx = x + 2; wx < x + w - 2; wx += 4) {
        const seed = noise(wx * 3 + wy * 17);
        const blink = seed > 0.93 && (frame + wx) % 60 < 20;

        if (seed > 0.5 && !blink) {
          pen.box(LIGHTS[Math.floor(seed * 30) % 3], wx, wy, 2, 2);
        }
      }
    }
    x += w + 1;
  }

  /* A tower with blocks missing from its side */
  const tower = Math.round(width * 0.72);

  pen.box(NEAR, tower, 8, 15, rail - 8);
  pen.box(EDGE, tower, 8, 1, rail - 8);
  [
    [12, 12, 3, 4], [10, 18, 5, 3], [13, 23, 2, 4], [0, 28, 3, 4],
    [11, 30, 4, 3], [0, 36, 2, 3], [12, 38, 3, 3],
  ].forEach(([x, y, w, h]) => pen.box(FAR, tower + x, y, w, h));
  for (let y = 11; y < rail - 4; y += 4) {
    if (noise(y) > 0.35) pen.box("#ffd84d", tower + 5, y, 3, 1);
  }
  pen.box(frame % 16 < 8 ? "#ff5a36" : "#7a3040", tower + 7, 6, 1, 2);

  /* Temple spire by the river */
  const spire = Math.round(width * 0.24);

  pen.box("#f0b48c", spire, 14, 1, 8);
  [
    [1, 22, 5], [2, 27, 5], [3, 32, 6], [5, 38, 6], [8, 44, 7], [12, 51, 9],
  ].forEach(([half, y, h], index) => {
    pen.box(index % 2 ? "#d8936c" : "#f0b48c", spire - half, y, half * 2 + 1, h);
    pen.box("#ffe0c2", spire - half, y, half * 2 + 1, 1);
  });

  /* Elevated railway */
  pen.box("#6a55c4", 0, rail, width, 2);
  pen.box("#2a1d6e", 0, rail + 2, width, 2);
  for (let x = 6; x < width; x += 28) {
    pen.box("#4a37a0", x, rail + 4, 4, 12);
    pen.box("#6a55c4", x - 2, rail + 4, 8, 1);
  }

  /* Train */
  const length = 66;
  const x = Math.round(((time * 22) % (width + length + 160)) - length);

  for (let car = 0; car < 3; car += 1) {
    const cx = x + car * 22;

    pen.box("#f6f1ea", cx, rail - 8, 21, 7);
    pen.box("#ff5a36", cx, rail - 3, 21, 1);
    pen.box("#3e7fc4", cx, rail - 2, 21, 1);
    for (let w = 2; w < 18; w += 5) pen.box("#ffd84d", cx + w, rail - 7, 3, 3);
    pen.box("#1d1a2e", cx + 2, rail - 1, 4, 1);
    pen.box("#1d1a2e", cx + 15, rail - 1, 4, 1);
  }
  pen.box("#b6dcff", x + 63, rail - 7, 2, 3);
}
