import { CAT_SIT, getCatColors } from "@/lib/pixel/cat";

/* =========================================================
   PORTRAIT
   The person from the shophouse, up close, with the roof cat.
   Stands in until there is a photo.
========================================================= */

const WIDTH = 32;
const HEIGHT = 20;

const PERSON = [
  "......hhhhhh......",
  "....hhhHHHhhhh....",
  "...hhHHhhhhhhhh...",
  "...hhhhhhhhhhhh...",
  "...hhhhhhhhhhhh...",
  "...hhhshhhsshhh...",
  "...hhssssssssSh...",
  "...hsskssssksSh...",
  "...ssskssssksSs...",
  "...ssssssssssSs...",
  "....ssSssssSsS....",
  "....sssSSSSssS....",
  ".....sssssssS.....",
  "......SSSSSS......",
  ".......ssss.......",
  "....rrrssssrrr....",
  "..rrrrrrrrrrrrrr..",
  ".rrrrrrrrrrrrrrrr.",
  ".rrRrrrrrrrrrrRrr.",
  ".rrRrrrrrrrrrrRrr.",
];

const PERSON_COLORS: Record<string, string> = {
  h: "#2b2036",
  H: "#46324f",
  s: "#f0b48c",
  S: "#d8936c",
  k: "#1d1a2e",
  r: "#ff5a36",
  R: "#cf3d1e",
};

const SUN = [
  "..yyyyyy..",
  ".yyyyyyyy.",
  "yyyyyyyyyy",
  "yyyyyyyyyy",
  "yyyyyyyyyy",
  "yyyyyyyyyy",
  "yyyyyyyyyy",
  "yyyyyyyyyy",
  ".yyyyyyyy.",
  "..yyyyyy..",
];

type SpriteProps = {
  rows: readonly string[];
  colors: Record<string, string>;
  x: number;
  y: number;
};

function Sprite({ rows, colors, x, y }: SpriteProps) {
  const paths = Object.entries(colors).map(([key, color]) => {
    const path = rows
      .flatMap((row, top) =>
        [...row].map((cell, left) =>
          cell === key ? `M${x + left} ${y + top}h1v1h-1z` : "",
        ),
      )
      .join("");

    return path && <path key={key} d={path} fill={color} />;
  });

  return <>{paths}</>;
}

export default function Portrait() {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Pixel portrait of Kanes with a cat">
      <rect width={WIDTH} height={HEIGHT} fill="#d9d0fb" />

      <Sprite rows={SUN} colors={{ y: "#ffd84d" }} x={20} y={2} />
      <Sprite rows={PERSON} colors={PERSON_COLORS} x={5} y={0} />
      <Sprite
        rows={CAT_SIT}
        colors={getCatColors(false)}
        x={21}
        y={HEIGHT - CAT_SIT.length}
      />
    </svg>
  );
}
