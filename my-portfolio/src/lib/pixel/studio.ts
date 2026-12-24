import type { ViewId } from "@/data/tracks";

import { createPen, type Pen } from "./pen";

/* =========================================================
   STUDIO SCENE
   A Bangkok shophouse cut open: the design studio is upstairs,
   the code room is downstairs, and one person works on both.
   A focused view keeps them on its floor.
========================================================= */

export const STUDIO_WIDTH = 200;
export const STUDIO_HEIGHT = 190;

const INK = "#1d1a2e";
const VERMILION = "#ff5a36";
const BUTTER = "#ffd84d";
const MINT = "#a6e8cf";
const LILAC = "#c9bcff";
const SKY = "#b6dcff";

/* Floor levels: the row that feet stand on */
const UPSTAIRS = 104;
const DOWNSTAIRS = 174;

const LADDER_X = 130;
const SEAT_X = 73;

/* =========================================================
   PERSON
========================================================= */

const PERSON_COLORS = {
  h: "#2b2036",
  H: "#46324f",
  s: "#f0b48c",
  S: "#d8936c",
  k: INK,
  r: VERMILION,
  R: "#cf3d1e",
  b: "#34407a",
  B: "#252e5c",
  w: "#f6f1ea",
  m: MINT,
};

const HEAD = [
  "...hhhhh...",
  "..hhHHhhh..",
  "..hhhhhhhh.",
  "..hhhsssh..",
  "..hhsssks..",
  "..hhsssss..",
  "...hsssS...",
  "....SS.....",
];

const HEADPHONES = [
  "...mmmmm...",
  "..mhHHhhm..",
  "..hhhhhhhh.",
  "..hmmsssh..",
  "..hmmssks..",
  "..hmmssss..",
  "...hsssS...",
  "....SS.....",
];

const TORSO = [
  "..rrrrrr...",
  ".rrrrrrrr..",
  ".rrRrrrrr..",
  ".rrRrrrrr..",
  ".rrRRrrrr..",
  "..rrsrrr...",
];

const LEGS_STAND = [
  "..bbbbbb...",
  "..bbBbbb...",
  "..bbBbbb...",
  "..bbBbbb...",
  "..bbBbbb...",
  "..wwwwww...",
];

const LEGS_STEP = [
  "..bbbbbb...",
  "..bbBbbb...",
  ".bbB.bbb...",
  ".bb...bbb..",
  "bb.....bb..",
  "ww.....www.",
];

const TORSO_TYPING = [
  "..rrrrrr....",
  ".rrrrrrrr...",
  ".rrRrrrrr...",
  ".rrRRRrrrss.",
  ".rrrrrrr..ss",
  "..rrrrr.....",
];

const TORSO_TYPING_DOWN = [
  "..rrrrrr....",
  ".rrrrrrrr...",
  ".rrRrrrrr...",
  ".rrRRrrr....",
  ".rrrRRRrrsss",
  "..rrrrr.....",
];

const LEGS_SIT = [
  "..bbbbbbbbb.",
  "..bbbbbbbbbb",
  "........BBbb",
  "........BBbb",
  "........BBbb",
  "........wwww",
];

const CLIMB = [
  "...hhhhh...",
  "..hhHHhhh..",
  "..hhhhhhh..",
  "..hhhhhhh.s",
  "..hhhhhhh.r",
  "s..hhhhh.rr",
  "r...hhh.rr.",
  "rr.rrrrrrr.",
  ".rrrrrrrr..",
  "..rrrrrrr..",
  "..rrRrrrr..",
  "..rrrrrrr..",
  "..rrrrrrr..",
  "..bbbbbbb..",
  "..bbbBbbb..",
  "..bbb.bbb..",
  "..bbb.www..",
  "..bbb......",
  "..www......",
];

/* =========================================================
   STATE
   The person moves along one route: desk upstairs, ladder,
   desk downstairs. Their place on it is measured in seconds
   at normal walking speed.
========================================================= */

const WORK = 9;
const WALK = 2.5;
const CLIMB_TIME = 3;
const ROUTE = WALK * 2 + CLIMB_TIME;

/* How much faster they move when the visitor picks a floor */
const HURRY = 4;

/* Seconds for the lights of a room to fade */
const FADE = 0.45;

export type StudioState = {
  time: number;
  /* 0 is the desk upstairs, ROUTE is the desk downstairs */
  place: number;
  goingDown: boolean;
  /* Seconds spent at the current desk */
  rested: number;
  /* Brightness of each room, 0 to 1 */
  lights: { up: number; down: number };
  /* True while the scene catches up with the view the visitor picked */
  responding: boolean;
};

/* A room is lit in the views it belongs to, and while someone is in it */
function getLights(view: ViewId, place: number) {
  return {
    up: view !== "frontend" || place < WALK ? 1 : 0,
    down: view !== "design" || place > WALK + CLIMB_TIME ? 1 : 0,
  };
}

export function createStudioState(view: ViewId, time: number): StudioState {
  const goingDown = view === "frontend";
  const place = goingDown ? ROUTE : 0;

  return {
    time,
    place,
    goingDown,
    rested: 0,
    lights: getLights(view, place),
    responding: false,
  };
}

function approach(value: number, target: number, step: number) {
  return value < target
    ? Math.min(target, value + step)
    : Math.max(target, value - step);
}

export function advanceStudio(
  previous: StudioState,
  view: ViewId,
  time: number,
): StudioState {
  const elapsed = time - previous.time;
  let { goingDown, rested } = previous;

  const end = goingDown ? ROUTE : 0;

  rested = previous.place === end ? rested + elapsed : 0;

  if (view !== "all") {
    goingDown = view === "frontend";
  } else if (rested >= WORK) {
    goingDown = !goingDown;
    rested = 0;
  }

  const target = goingDown ? ROUTE : 0;
  const speed = view === "all" ? 1 : HURRY;
  const place = approach(previous.place, target, elapsed * speed);

  const goal = getLights(view, place);
  const lights = {
    up: approach(previous.lights.up, goal.up, elapsed / FADE),
    down: approach(previous.lights.down, goal.down, elapsed / FADE),
  };

  return {
    time,
    place,
    goingDown,
    rested,
    lights,
    responding:
      (view !== "all" && place !== target) ||
      lights.up !== goal.up ||
      lights.down !== goal.down,
  };
}

type Actor =
  | { pose: "work"; floor: "up" | "down" }
  | { pose: "walk"; floor: "up" | "down"; x: number; left: boolean }
  | { pose: "climb"; y: number };

function getActor({ place, goingDown }: StudioState): Actor {
  if (place === 0) return { pose: "work", floor: "up" };
  if (place === ROUTE) return { pose: "work", floor: "down" };

  if (place > WALK && place < ROUTE - WALK) {
    const climbed = (place - WALK) / CLIMB_TIME;

    return { pose: "climb", y: UPSTAIRS + (DOWNSTAIRS - UPSTAIRS) * climbed };
  }

  const floor = place <= WALK ? "up" : "down";
  const fromDesk = floor === "up" ? place : ROUTE - place;

  return {
    pose: "walk",
    floor,
    x: SEAT_X + ((LADDER_X - SEAT_X) * fromDesk) / WALK,
    left: goingDown === (floor === "down"),
  };
}

function drawActor(pen: Pen, actor: Actor, frame: number) {
  if (actor.pose === "climb") {
    pen.sprite(
      CLIMB,
      PERSON_COLORS,
      LADDER_X,
      actor.y - CLIMB.length,
      Math.floor(actor.y / 6) % 2 === 0,
    );
    return;
  }

  const floor = actor.floor === "up" ? UPSTAIRS : DOWNSTAIRS;
  const head = actor.floor === "up" ? HEAD : HEADPHONES;

  if (actor.pose === "walk") {
    const step = Math.floor(actor.x / 6) % 2 === 0;
    const y = floor - 20 - (step ? 0 : 1);

    pen.sprite(head, PERSON_COLORS, actor.x, y, actor.left);
    pen.sprite(TORSO, PERSON_COLORS, actor.x, y + 8, actor.left);
    pen.sprite(
      step ? LEGS_STEP : LEGS_STAND,
      PERSON_COLORS,
      actor.x,
      floor - 6,
      actor.left,
    );
    return;
  }

  const nod = frame % 24 < 3 ? 1 : 0;
  const typing = frame % 3 === 0 && frame % 20 < 14;

  pen.sprite(LEGS_SIT, PERSON_COLORS, SEAT_X, floor - 8);
  pen.sprite(
    typing ? TORSO_TYPING_DOWN : TORSO_TYPING,
    PERSON_COLORS,
    SEAT_X,
    floor - 14,
  );
  pen.sprite(head, PERSON_COLORS, SEAT_X, floor - 22 + nod);
}

function drawChair(pen: Pen, floor: number, color: string, shade: string) {
  pen.box(color, SEAT_X - 2, floor - 17, 3, 11);
  pen.box(shade, SEAT_X - 2, floor - 17, 1, 11);
  pen.box(color, SEAT_X - 1, floor - 6, 11, 2);
  pen.box(shade, SEAT_X + 4, floor - 4, 2, 2);
  pen.box(INK, SEAT_X, floor - 2, 10, 1);
  pen.box(INK, SEAT_X, floor - 1, 2, 1);
  pen.box(INK, SEAT_X + 8, floor - 1, 2, 1);
}

/* =========================================================
   BACKDROP
========================================================= */

function drawBackdrop(pen: Pen, time: number, frame: number, night: boolean) {
  /* Sun or moon */
  if (night) {
    pen.disc("#f6e9b8", 158, 40, 22);
    pen.disc("#e3d199", 151, 34, 4);
    pen.disc("#e3d199", 166, 47, 3);
    pen.box("#e3d199", 160, 28, 3, 2);

    const stars = [
      [12, 14], [34, 30], [62, 8], [88, 14], [108, 5], [186, 10], [193, 66],
      [8, 58], [186, 92],
    ];

    stars.forEach(([x, y], index) => {
      const bright = (frame + index * 5) % 26 > 4;

      pen.box(bright ? "#f6f1ea" : "#6a6288", x, y);
      if (index % 3 === 0 && bright) {
        pen.box("#8d84ad", x - 1, y);
        pen.box("#8d84ad", x + 1, y);
        pen.box("#8d84ad", x, y - 1);
        pen.box("#8d84ad", x, y + 1);
      }
    });
  } else {
    pen.disc(BUTTER, 156, 42, 28);
  }

  /* City behind the shophouse */
  const far = night ? "#231f33" : "#efe5d6";
  const near = night ? "#2b263f" : "#e6d9c6";
  const pane = night ? "#5b4f86" : "#f5ede1";

  const farBlocks = [
    [4, 96, 10], [14, 78, 12], [28, 104, 16], [150, 88, 12], [164, 70, 14],
    [180, 100, 16],
  ];

  farBlocks.forEach(([x, y, w]) => pen.box(far, x, y, w, 174 - y));
  pen.box(far, 19, 70, 2, 8);
  pen.box(far, 170, 60, 2, 10);

  const nearBlocks = [
    [6, 122, 16], [24, 134, 22], [152, 118, 20], [176, 128, 18],
  ];

  nearBlocks.forEach(([x, y, w], block) => {
    pen.box(near, x, y, w, 174 - y);

    for (let wy = y + 4; wy < 166; wy += 6) {
      for (let wx = x + 3; wx < x + w - 3; wx += 5) {
        if ((wx * 7 + wy * 3 + block) % 5 < 3) pen.box(pane, wx, wy, 2, 3);
      }
    }
  });

  /* Clouds */
  const cloud = night ? "#39334f" : "#ffffff";
  const shade = night ? "#2f2a42" : "#eadfce";

  [
    { x: 16, y: 26, reach: 12 },
    { x: 162, y: 66, reach: 10 },
  ].forEach(({ x, y, reach }) => {
    /* Clouds drift back and forth, so they never cut off at the edge */
    const cx = x + Math.sin(time / 9) * reach;

    pen.box(cloud, cx + 6, y, 9, 2);
    pen.box(cloud, cx + 3, y + 2, 17, 2);
    pen.box(cloud, cx, y + 4, 24, 3);
    pen.box(shade, cx + 2, y + 6, 20, 1);
  });
}

/* =========================================================
   STREET
========================================================= */

const SCOOTER = [
  "..................kk..",
  "................kkk...",
  "................rr....",
  "...kkkkkkk......rrw...",
  "..kkkkkkkkk....rrr....",
  "..rrrrrrrrr....rrr....",
  ".rrrrRRRRrrr..rrr.....",
  ".rrrRRRRRRrrrrrrr.....",
  "..kkkkRRRRrrrrrkkkk...",
  ".kkggkkRRRRRRRkkggkk..",
  ".kg..gk......kkg..gk..",
  ".kg..gk.......kg..gk..",
  ".kkggkk.......kkggkk..",
  "..kkkk.........kkkk...",
];

const CAT_UP = [
  "........o.o.",
  "........ooo.",
  "o.......oko.",
  "o......oooo.",
  ".o...ooooo..",
  ".oooooooo...",
  "..oOOOooo...",
  "..o.o..o.o..",
];

const CAT_TAIL = [
  "........o.o.",
  "........ooo.",
  "........oko.",
  ".oo....oooo.",
  "o....ooooo..",
  ".oooooooo...",
  "..oOOOooo...",
  "..o.o..o.o..",
];

function drawStreet(pen: Pen, frame: number, night: boolean) {
  const pave = night ? "#4a4362" : "#cfc2b0";
  const paveLight = night ? "#5b5376" : "#e2d7c6";
  const paveDark = night ? "#332e48" : "#a99a86";

  pen.box(paveLight, 2, 174, 196, 2);
  pen.box(pave, 2, 176, 196, 6);
  pen.box(paveDark, 2, 182, 196, 3);
  for (let x = 14; x < 196; x += 16) pen.box(paveDark, x, 176, 1, 6);
  pen.dither(paveDark, 44, 176, 110, 2);

  /* Street plants */
  drawPot(pen, 37, 174, "#e0603f");
}

function drawPot(pen: Pen, x: number, floor: number, color: string) {
  pen.box(color, x, floor - 5, 7, 5);
  pen.box("#b84426", x + 5, floor - 4, 2, 4);
  pen.box(color, x - 1, floor - 6, 9, 2);
  pen.box("#2f8a63", x + 1, floor - 12, 2, 6);
  pen.box("#46b083", x + 3, floor - 15, 2, 9);
  pen.box("#2f8a63", x + 5, floor - 11, 2, 5);
  pen.box("#46b083", x - 1, floor - 10, 2, 3);
  pen.box("#6ccf9f", x + 3, floor - 15, 1, 4);
  pen.box("#46b083", x + 7, floor - 12, 1, 3);
}

function drawPole(pen: Pen, night: boolean) {
  const pole = night ? "#6a6288" : "#a3978a";
  const dark = night ? "#4a4362" : "#7d7268";
  const wire = night ? "#0e0c16" : "#4a4560";

  pen.box(pole, 14, 48, 4, 126);
  pen.box(dark, 17, 48, 1, 126);
  pen.box(dark, 6, 54, 20, 2);
  pen.box(dark, 8, 62, 16, 2);
  [7, 12, 19, 24].forEach((x) => pen.box("#e9e4fb", x, 51, 2, 3));
  /* Transformer */
  pen.box(dark, 18, 70, 8, 12);
  pen.box(pole, 18, 70, 6, 12);
  pen.box(BUTTER, 20, 74, 2, 3);

  /* The famous tangle of cables */
  pen.cable(wire, 24, 52, 47, 58, 5);
  pen.cable(wire, 24, 53, 47, 62, 8);
  pen.cable(wire, 22, 63, 47, 66, 7);
  pen.cable(wire, 22, 64, 47, 110, -3);
  pen.cable(wire, 0, 58, 7, 53, 1);
  pen.cable(wire, 0, 68, 9, 63, 1);
  pen.box(wire, 16, 66, 3, 3);
  pen.box(wire, 15, 67, 5, 1);
}

function drawCart(pen: Pen, frame: number, night: boolean) {
  /* Umbrella */
  pen.box("#7d7268", 179, 134, 1, 26);
  for (let i = 0; i < 6; i += 1) {
    const half = 3 + i * 3;

    for (let x = -half; x < half; x += 1) {
      const stripe = Math.floor((x + 36) / 6) % 2 === 0;

      pen.box(stripe ? VERMILION : "#fff6ea", 179 + x, 128 + i);
    }
  }
  pen.box(VERMILION, 178, 126, 3, 2);
  for (let x = 162; x < 197; x += 6) pen.box("#cf3d1e", x, 134, 3, 1);

  /* Bulb */
  pen.box(INK, 170, 134, 1, 4);
  pen.box(night ? "#fff2b0" : BUTTER, 169, 138, 3, 3);
  if (night) pen.dither("#ffd84d", 165, 137, 11, 7);

  /* Glass case and pot */
  pen.box("#dff3ff", 165, 147, 14, 9);
  pen.box(INK, 165, 147, 14, 1);
  pen.box(INK, 165, 147, 1, 9);
  pen.box("#e8843c", 168, 149, 3, 5);
  pen.box("#c4622a", 172, 149, 3, 5);
  pen.box("#8f98a8", 183, 150, 9, 6);
  pen.box("#c3cad6", 183, 150, 7, 2);
  pen.box("#6a7282", 182, 149, 11, 1);

  /* Steam */
  const puff = Math.floor(frame / 2) % 6;
  const steam = night ? "#a7a0ba" : "#ffffff";

  pen.box(steam, 186 + (puff % 2), 146 - puff, 2, 2);
  pen.box(steam, 189 - (puff % 2), 143 - ((puff + 3) % 6), 1, 2);

  /* Body and wheels */
  pen.box("#2f8a63", 163, 156, 32, 10);
  pen.box("#46b083", 163, 156, 32, 2);
  pen.box("#fff6ea", 167, 159, 12, 4);
  pen.box(VERMILION, 169, 160, 8, 1);
  pen.box(VERMILION, 169, 162, 5, 1);
  [167, 186].forEach((x) => {
    pen.box(INK, x, 166, 6, 8);
    pen.box(INK, x - 1, 167, 8, 6);
    pen.box("#a7a0ba", x + 1, 168, 4, 4);
    pen.box(INK, x + 2, 169, 2, 2);
  });
}

/* =========================================================
   SHELL AND ROOF
========================================================= */

function drawShell(pen: Pen, frame: number, night: boolean) {
  const wall = night ? "#8d5c6b" : "#f0a58f";
  const light = night ? "#a8707c" : "#ffc4ae";
  const dark = night ? "#6b4356" : "#cc7a66";

  /* Side walls and slabs */
  pen.box(wall, 44, 44, 6, 130);
  pen.box(dark, 48, 44, 2, 130);
  pen.box(light, 44, 44, 1, 130);
  pen.box(wall, 146, 44, 6, 130);
  pen.box(dark, 146, 44, 2, 130);
  pen.box(dark, 151, 44, 1, 130);
  for (let y = 52; y < 172; y += 9) {
    pen.box(dark, 45, y, 3, 1);
    pen.box(dark, 148, y + 4, 3, 1);
  }

  pen.box(light, 42, 42, 112, 2);
  pen.box(wall, 42, 44, 112, 5);
  pen.box(dark, 42, 49, 112, 3);
  for (let x = 46; x < 152; x += 8) pen.box(dark, x, 45, 4, 2);

  pen.box(light, 44, 104, 108, 1);
  pen.box(wall, 44, 105, 108, 4);
  pen.box(dark, 44, 109, 108, 3);

  /* Hanging signs */
  pen.box(INK, 152, 60, 4, 1);
  pen.box(INK, 152, 80, 4, 1);
  pen.box(INK, 155, 56, 13, 28);
  pen.box(LILAC, 156, 57, 11, 26);
  pen.box("#e4dcff", 156, 57, 11, 1);
  pen.text(INK, "UX", 158, 61);
  pen.text(INK, "UI", 158, 69);
  pen.box(VERMILION, 160, 77, 3, 3);

  pen.box(INK, 152, 118, 4, 1);
  pen.box(INK, 155, 114, 17, 11);
  pen.box(MINT, 156, 115, 15, 9);
  pen.box("#d2f7e8", 156, 115, 15, 1);
  pen.text(INK, "DEV", 158, 117);

  /* Air conditioner with a turning fan */
  pen.box("#7d8796", 152, 90, 14, 12);
  pen.box("#eef1f6", 152, 90, 13, 11);
  pen.box("#c3cad6", 152, 98, 13, 3);
  pen.disc("#8f98a8", 158, 95, 4);
  if (frame % 2 === 0) {
    pen.box(INK, 155, 95, 7, 1);
    pen.box(INK, 158, 92, 1, 7);
  } else {
    [-2, -1, 0, 1, 2].forEach((d) => {
      pen.box(INK, 158 + d, 95 + d);
      pen.box(INK, 158 + d, 95 - d);
    });
  }
  pen.box("#7d8796", 153, 102, 2, 3);
  pen.box("#7d8796", 162, 102, 2, 3);
}

function drawRoof(pen: Pen, frame: number, night: boolean) {
  const metal = night ? "#77809a" : "#c3cad6";
  const metalLight = night ? "#98a2bd" : "#eef1f6";
  const metalDark = night ? "#4d5571" : "#8f98a8";

  /* Water tank */
  pen.box(metalDark, 122, 36, 2, 6);
  pen.box(metalDark, 138, 36, 2, 6);
  pen.box(metal, 120, 16, 22, 20);
  pen.box(metalLight, 123, 16, 3, 20);
  pen.box(metalDark, 137, 16, 5, 20);
  pen.dither(metalDark, 133, 16, 4, 20);
  pen.box(metal, 123, 13, 16, 3);
  pen.box(metalLight, 126, 13, 3, 1);
  [21, 28].forEach((y) => pen.box(metalDark, 120, y, 22, 1));
  pen.box(metalDark, 143, 30, 2, 12);

  /* Antenna */
  pen.box(metalDark, 114, 10, 1, 32);
  pen.box(metalDark, 109, 12, 11, 1);
  pen.box(metalDark, 111, 16, 7, 1);
  pen.box(frame % 14 < 7 ? VERMILION : "#7a3040", 114, 9);

  /* Laundry */
  pen.box("#a97b52", 58, 22, 1, 20);
  pen.box("#a97b52", 100, 22, 1, 20);
  pen.cable(INK, 58, 23, 100, 23, 2);

  const sway = Math.floor(frame / 5) % 2;

  [
    { x: 62, color: LILAC, shade: "#a898f0" },
    { x: 74, color: MINT, shade: "#6ccf9f" },
    { x: 86, color: BUTTER, shade: "#dbb32c" },
  ].forEach(({ x, color, shade }, index) => {
    const lean = (sway + index) % 2;

    pen.box(color, x - 1, 25, 11, 3);
    pen.box(color, x + 1, 28, 7, 4);
    pen.box(color, x + 1 + lean, 32, 7, 4);
    pen.box(shade, x + 6, 28, 2, 4);
    pen.box(shade, x + 6 + lean, 32, 2, 4);
  });

  drawPot(pen, 47, 42, "#3e7fc4");

  /* Cat on the edge */
  pen.sprite(
    frame % 18 < 5 ? CAT_TAIL : CAT_UP,
    { o: "#e8843c", O: "#fff6ea", k: INK },
    100,
    34,
  );
}

/* =========================================================
   ROOMS
========================================================= */

function drawLadder(pen: Pen) {
  /* Opening in the slab */
  pen.box("#17142a", LADDER_X - 1, 104, 13, 8);

  pen.box("#a97b52", LADDER_X, 94, 2, 80);
  pen.box("#a97b52", LADDER_X + 9, 94, 2, 80);
  pen.box("#7f5a3a", LADDER_X + 10, 94, 1, 80);
  for (let y = 97; y < 174; y += 6) {
    pen.box("#c99a6c", LADDER_X + 2, y, 7, 1);
  }
}

function drawDesignRoom(pen: Pen, night: boolean) {
  const wall = "#e7defF";

  pen.box(wall, 50, 52, 96, 52);
  pen.dither("#d8ccff", 50, 52, 96, 3);
  pen.box("#d3c6fb", 50, 88, 96, 16);
  pen.box("#b9a8f2", 50, 87, 96, 1);
  for (let x = 58; x < 146; x += 8) pen.box("#c4b5f7", x, 88, 1, 14);
  pen.box("#a97b52", 50, 102, 96, 2);

  /* Window */
  pen.box("#ffffff", 53, 57, 20, 20);
  pen.box(night ? "#2a2650" : SKY, 55, 59, 16, 16);
  if (night) {
    pen.box("#f6e9b8", 65, 62, 3, 3);
    pen.box("#ffffff", 58, 66);
    pen.box("#ffffff", 61, 61);
  } else {
    pen.box("#ffffff", 57, 64, 6, 2);
    pen.box("#ffffff", 64, 69, 5, 2);
  }
  pen.box("#ffffff", 62, 59, 1, 16);
  pen.box("#cbbdf5", 52, 77, 22, 2);

  /* Board: a wireframe flow */
  pen.box("#7f5a3a", 80, 56, 40, 19);
  pen.box("#e3b887", 81, 57, 38, 17);
  pen.dither("#d6a771", 81, 70, 38, 4);
  [84, 97, 110].forEach((x, index) => {
    pen.box("#ffffff", x, 60, 7, 10);
    pen.box([LILAC, BUTTER, MINT][index], x + 1, 61, 5, 3);
    pen.box("#b9b2d6", x + 1, 65, 5, 1);
    pen.box("#b9b2d6", x + 1, 67, 3, 1);
  });
  pen.box(VERMILION, 91, 65, 6, 1);
  pen.box(VERMILION, 104, 65, 6, 1);
  pen.box(VERMILION, 87, 58, 1, 2);
  pen.box(VERMILION, 113, 58, 1, 2);

  /* Color swatches by the ladder */
  [VERMILION, BUTTER, "#46b083", "#3e7fc4"].forEach((color, index) =>
    pen.box(color, 125, 58 + index * 5, 5, 4),
  );

  /* Cabinet with books and a plant */
  pen.box("#a97b52", 52, 90, 17, 12);
  pen.box("#c99a6c", 52, 90, 17, 1);
  pen.box("#7f5a3a", 60, 91, 1, 11);
  [VERMILION, "#3e7fc4", BUTTER].forEach((color, index) =>
    pen.box(color, 54 + index * 2, 94, 1, 7),
  );
  pen.box("#fff6ea", 63, 95, 4, 2);
  drawPot(pen, 55, 90, "#fff6ea");
}

function drawDesignDesk(pen: Pen, frame: number) {
  /* Screen: a layout with a moving cursor */
  pen.box(INK, 95, 76, 25, 16);
  pen.box("#ffffff", 96, 77, 23, 13);
  pen.box("#ece6ff", 96, 77, 5, 13);
  [79, 82, 85].forEach((y) => pen.box("#b9a8f2", 97, y, 3, 1));

  const selected = Math.floor(frame / 16) % 3;
  const blocks = [
    { x: 103, y: 79, w: 14, h: 4, color: LILAC },
    { x: 103, y: 85, w: 6, h: 4, color: BUTTER },
    { x: 111, y: 85, w: 6, h: 4, color: MINT },
  ];

  blocks.forEach((block, index) => {
    if (index === selected) {
      pen.box(VERMILION, block.x - 1, block.y - 1, block.w + 2, block.h + 2);
    }
    pen.box(block.color, block.x, block.y, block.w, block.h);
  });

  const target = blocks[selected];

  pen.box(INK, target.x + target.w - 2, target.y + 2, 1, 3);
  pen.box(INK, target.x + target.w - 1, target.y + 3, 1, 2);

  pen.box("#8f98a8", 106, 92, 3, 2);

  /* Desk */
  pen.box("#fff6ea", 82, 94, 42, 2);
  pen.box("#d8c7ae", 82, 96, 42, 1);
  pen.box("#a97b52", 85, 97, 2, 7);
  pen.box("#a97b52", 119, 97, 2, 7);
  pen.box("#c99a6c", 108, 97, 11, 5);
  pen.box(INK, 113, 99, 2, 1);
  /* Tablet and pencils */
  pen.box(INK, 84, 93, 9, 1);
  pen.box(VERMILION, 121, 89, 1, 5);
  pen.box(BUTTER, 122, 90, 1, 4);

}

function drawCodeRoom(pen: Pen, frame: number) {
  pen.box("#332b5c", 50, 112, 96, 62);
  pen.dither("#2a2350", 50, 112, 96, 4);

  /* Bricks */
  for (let y = 118; y < 170; y += 6) {
    for (let x = 52 + ((y / 6) % 2) * 6; x < 144; x += 18) {
      pen.box("#3d346c", x, y, 7, 2);
    }
  }
  pen.box("#7f5a3a", 50, 172, 96, 2);
  pen.box("#a97b52", 50, 172, 96, 1);

  /* Neon tag, with a rare flicker */
  const lit = frame % 90 < 86;
  const neon = lit ? MINT : "#3f6b66";

  if (lit) pen.dither("#416d74", 54, 117, 25, 13);
  pen.sprite(
    [
      "...#.....#.#...",
      "..#.....#...#..",
      ".#.....#.....#.",
      "#.....#.......#",
      ".#...#.......#.",
      "..#.#.......#..",
      "...##......#...",
    ],
    { "#": neon },
    59,
    120,
  );

  /* Shelf */
  pen.box("#a97b52", 88, 132, 36, 2);
  pen.box("#7f5a3a", 88, 134, 36, 1);
  [
    [VERMILION, 8], [BUTTER, 7], [SKY, 9], [LILAC, 8], ["#46b083", 6],
  ].forEach(([color, height], index) =>
    pen.box(
      color as string,
      91 + index * 3,
      132 - (height as number),
      2,
      height as number,
    ),
  );
  /* Game console and cactus */
  pen.box("#eef1f6", 109, 124, 6, 8);
  pen.box("#6fa287", 110, 125, 4, 3);
  pen.box(VERMILION, 113, 129);
  pen.box("#e0603f", 118, 129, 4, 3);
  pen.box("#46b083", 119, 123, 2, 6);
  pen.box("#46b083", 117, 125, 2, 1);
  pen.box("#46b083", 121, 124, 1, 2);

  /* Server rack */
  pen.box(INK, 52, 142, 16, 30);
  pen.box("#4b4478", 53, 143, 14, 28);
  for (let row = 0; row < 5; row += 1) {
    const y = 145 + row * 5;

    pen.box("#241e44", 54, y, 12, 3);
    [0, 1, 2].forEach((led) => {
      const on = (frame * (led + 2) + row * 7 + led * 3) % 11 > 4;

      pen.box(
        on ? [MINT, BUTTER, VERMILION][led] : "#4b4478",
        56 + led * 2,
        y + 1,
      );
    });
    pen.box("#6d63a6", 62, y + 1, 3, 1);
  }
}

const CODE_COLORS = [LILAC, MINT, "#ff9d85", BUTTER, SKY];

function drawScreen(
  pen: Pen,
  x: number,
  y: number,
  w: number,
  h: number,
  scroll: number,
) {
  pen.box(INK, x, y, w, h);
  pen.box("#0f0c1f", x + 1, y + 1, w - 2, h - 3);

  for (let row = 0; row * 2 < h - 5; row += 1) {
    const line = row + scroll;
    const indent = [0, 2, 4, 4, 2, 0, 2][line % 7];
    const first = 2 + ((line * 5) % 4);
    const second = 2 + ((line * 3) % 5);
    const limit = w - 4;

    pen.box(
      CODE_COLORS[line % 5],
      x + 2 + indent,
      y + 2 + row * 2,
      Math.min(first, limit - indent),
    );
    if (indent + first + 1 + second < limit) {
      pen.box(
        CODE_COLORS[(line + 2) % 5],
        x + 3 + indent + first,
        y + 2 + row * 2,
        second,
      );
    }
  }
}

function drawCodeDesk(pen: Pen, frame: number, typing: boolean) {
  const scroll = typing ? Math.floor(frame / 6) : 0;

  drawScreen(pen, 92, 145, 20, 15, scroll);
  drawScreen(pen, 113, 142, 11, 18, Math.floor(scroll / 2) + 3);
  pen.box("#6d63a6", 101, 160, 3, 2);
  pen.box("#6d63a6", 117, 160, 3, 2);

  /* Desk, keyboard, and mug */
  pen.box("#c99a6c", 82, 162, 44, 2);
  pen.box("#7f5a3a", 82, 164, 44, 1);
  pen.box("#7f5a3a", 85, 165, 2, 7);
  pen.box("#7f5a3a", 121, 165, 2, 7);
  pen.box("#e9e4fb", 84, 161, 8, 1);
  pen.box(VERMILION, 107, 159, 3, 3);
  pen.box(VERMILION, 110, 160, 1, 1);

  const puff = Math.floor(frame / 3) % 4;

  pen.box("#8d84ad", 108 + (puff % 2), 157 - puff);
}

/* =========================================================
   SCENE
========================================================= */

export type StudioOptions = {
  night: boolean;
  /* Seconds since the scene started */
  time: number;
  /* Animation frame, counted at the scene's own frame rate */
  frame: number;
};

export function drawStudio(
  ctx: CanvasRenderingContext2D,
  state: StudioState,
  { night, time, frame }: StudioOptions,
) {
  const pen = createPen(ctx);
  const actor = getActor(state);
  const isUp = actor.pose !== "climb" && actor.floor === "up";
  const isDown = actor.pose !== "climb" && actor.floor === "down";

  ctx.clearRect(0, 0, STUDIO_WIDTH, STUDIO_HEIGHT);

  drawBackdrop(pen, time, frame, night);
  drawStreet(pen, frame, night);
  drawRoof(pen, frame, night);
  drawShell(pen, frame, night);

  drawDesignRoom(pen, night);
  drawCodeRoom(pen, frame);

  /* The floor nobody uses in a focused view has its lights off */
  const dim = (light: number, y: number, h: number) => {
    if (light < 1) pen.box(`rgba(23, 20, 42, ${(1 - light) / 2})`, 50, y, 96, h);
  };

  dim(state.lights.up, 52, 52);
  dim(state.lights.down, 112, 62);

  drawLadder(pen);

  drawChair(pen, UPSTAIRS, "#ff9d85", "#cf5a3e");
  drawChair(pen, DOWNSTAIRS, "#4f8fd6", "#2f5f9c");

  /* Sitting puts the desk in front of the person, walking puts it behind */
  if (actor.pose === "work") drawActor(pen, actor, frame);

  drawDesignDesk(pen, isUp && actor.pose === "work" ? frame : 0);
  drawCodeDesk(pen, frame, isDown && actor.pose === "work");

  if (actor.pose !== "work") drawActor(pen, actor, frame);

  drawPole(pen, night);
  pen.sprite(
    SCOOTER,
    { k: INK, r: "#3e7fc4", R: "#2f5f9c", w: BUTTER, g: "#a7a0ba" },
    16,
    160,
  );
  drawCart(pen, frame, night);
}
