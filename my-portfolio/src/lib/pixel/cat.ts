/* =========================================================
   CAT
   Lives on the roof in the hero and walks along the menu
========================================================= */

/* The eye glows at night. A dark one would vanish into the background */
export function getCatColors(night: boolean) {
  return { o: "#e8843c", O: "#fff6ea", k: night ? "#ffd84d" : "#1d1a2e" };
}

export const CAT_WIDTH = 12;
export const CAT_HEIGHT = 8;

export const CAT_STAND = [
  "........o.o.",
  "........ooo.",
  "o.......oko.",
  "o......oooo.",
  ".o...ooooo..",
  ".oooooooo...",
  "..oOOOooo...",
  "..o.o..o.o..",
];

export const CAT_TAIL = [
  "........o.o.",
  "........ooo.",
  "........oko.",
  ".oo....oooo.",
  "o....ooooo..",
  ".oooooooo...",
  "..oOOOooo...",
  "..o.o..o.o..",
];

export const CAT_STEP = [
  "........o.o.",
  "........ooo.",
  "o.......oko.",
  "o......oooo.",
  ".o...ooooo..",
  ".oooooooo...",
  "..oOOOooo...",
  "...oo...oo..",
];

export const CAT_SIT = [
  "......o.o...",
  "......ooo...",
  "......oko...",
  ".....oooo...",
  "....oooo....",
  "...ooooo....",
  "o..oooooo...",
  ".ooooooooo..",
];
