/**
 * Pixel-art constellations, drawn as an SVG grid of 1×1 squares with crisp
 * edges so they stay sharp at any size. Stars twinkle gently; lines stay put.
 *
 * Each constellation is just data (star positions + which stars connect), so
 * adding a new one means adding a new entry to CONSTELLATIONS below.
 */

type Kind = "big" | "small-cyan" | "small-pink" | "gold" | "gold-small" | "dot";
type Star = { x: number; y: number; kind: Kind; delay?: number };
type Px = [number, number, string];

type ConstellationData = {
  width: number; // viewBox size in grid pixels
  height: number;
  stars: Star[];
  edges: [number, number][]; // indexes into stars
  lineColor: string;
  dashed?: boolean; // draw lines as 2-on / 1-off dashes
};

const PINK = "#ee6fa6";
const PINK_LIGHT = "#f7b6d2";
const CYAN = "#93dfe6";
const CYAN_LIGHT = "#c6f0f3";
const WHITE = "#ffffff";
const CREAM = "#fff3d6";
const GOLD = "#ffc965";
const GOLD_GLOW = "rgba(255, 190, 90, 0.45)";
const GOLD_LINE = "#f7dca0";

// Pixel patterns relative to each star's centre
const PATTERNS: Record<Kind, Px[]> = {
  big: [
    [0, 0, WHITE],
    ...[1, 2, 3, 4].flatMap((d): Px[] => [
      [d, 0, d < 3 ? PINK : PINK_LIGHT],
      [-d, 0, d < 3 ? PINK : PINK_LIGHT],
      [0, d, d < 3 ? PINK : PINK_LIGHT],
      [0, -d, d < 3 ? PINK : PINK_LIGHT],
    ]),
    [1, 1, PINK_LIGHT], [-1, 1, PINK_LIGHT], [1, -1, PINK_LIGHT], [-1, -1, PINK_LIGHT],
    [2, 2, PINK], [-2, 2, PINK], [2, -2, PINK], [-2, -2, PINK],
  ],
  "small-cyan": [
    [0, 0, WHITE],
    [1, 0, CYAN], [-1, 0, CYAN], [0, 1, CYAN], [0, -1, CYAN],
    [2, 0, CYAN_LIGHT], [-2, 0, CYAN_LIGHT], [0, 2, CYAN_LIGHT], [0, -2, CYAN_LIGHT],
    [1, 1, CYAN_LIGHT], [-1, 1, CYAN_LIGHT], [1, -1, CYAN_LIGHT], [-1, -1, CYAN_LIGHT],
  ],
  "small-pink": [
    [0, 0, WHITE],
    [1, 0, PINK], [-1, 0, PINK], [0, 1, PINK], [0, -1, PINK],
    [1, 1, PINK_LIGHT], [-1, 1, PINK_LIGHT], [1, -1, PINK_LIGHT], [-1, -1, PINK_LIGHT],
    [2, 0, PINK_LIGHT], [-2, 0, PINK_LIGHT], [0, 2, PINK_LIGHT], [0, -2, PINK_LIGHT],
  ],
  // Warm glowing orb: cream core, gold ring, soft amber halo
  gold: [
    ...[-3, -2, -1, 0, 1, 2, 3].flatMap((dx) =>
      [-3, -2, -1, 0, 1, 2, 3]
        .filter((dy) => dx * dx + dy * dy <= 10 && dx * dx + dy * dy > 4)
        .map((dy): Px => [dx, dy, GOLD_GLOW]),
    ),
    [1, 1, GOLD], [-1, 1, GOLD], [1, -1, GOLD], [-1, -1, GOLD],
    [2, 0, GOLD], [-2, 0, GOLD], [0, 2, GOLD], [0, -2, GOLD],
    [0, 0, WHITE], [1, 0, CREAM], [-1, 0, CREAM], [0, 1, CREAM], [0, -1, CREAM],
  ],
  "gold-small": [
    [2, 0, GOLD_GLOW], [-2, 0, GOLD_GLOW], [0, 2, GOLD_GLOW], [0, -2, GOLD_GLOW],
    [1, 1, GOLD_GLOW], [-1, 1, GOLD_GLOW], [1, -1, GOLD_GLOW], [-1, -1, GOLD_GLOW],
    [1, 0, GOLD], [-1, 0, GOLD], [0, 1, GOLD], [0, -1, GOLD],
    [0, 0, CREAM],
  ],
  // Invisible end point, so a line can trail off into nothing
  dot: [],
};

const RADIUS: Record<Kind, number> = {
  big: 6, "small-cyan": 4, "small-pink": 4, gold: 4, "gold-small": 3, dot: 0,
};

export const CONSTELLATIONS = {
  // Pink + cyan constellation (left of the card)
  pink: {
    width: 116,
    height: 100,
    lineColor: CYAN,
    stars: [
      { x: 18, y: 34, kind: "small-cyan", delay: 0.0 },
      { x: 39, y: 36, kind: "big", delay: 1.2 },
      { x: 57, y: 54, kind: "big", delay: 0.4 },
      { x: 90, y: 54, kind: "big", delay: 2.0 },
      { x: 105, y: 64, kind: "small-pink", delay: 0.9 },
      { x: 43, y: 79, kind: "big", delay: 1.6 },
      { x: 49, y: 89, kind: "small-cyan", delay: 2.6 },
    ],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [5, 6]],
  },
  // Golden constellation (under the moon)
  gold: {
    width: 100,
    height: 74,
    lineColor: GOLD_LINE,
    dashed: true,
    stars: [
      { x: 20, y: 28, kind: "gold", delay: 0.3 },      // 0
      { x: 20, y: 44, kind: "gold-small", delay: 1.7 }, // 1
      { x: 20, y: 58, kind: "gold", delay: 2.4 },      // 2
      { x: 43, y: 38, kind: "gold", delay: 0.9 },      // 3
      { x: 62, y: 21, kind: "gold", delay: 2.0 },      // 4
      { x: 54, y: 56, kind: "gold", delay: 1.2 },      // 5
      { x: 69, y: 48, kind: "gold-small", delay: 2.8 }, // 6
      { x: 87, y: 34, kind: "gold", delay: 0.5 },      // 7
      { x: 78, y: 9, kind: "gold-small", delay: 1.5 },  // 8
      { x: 94, y: 43, kind: "dot" },                    // 9  trailing end
      { x: 38, y: 26, kind: "dot" },                    // 10 trailing end
      { x: 57, y: 37, kind: "dot" },                    // 11 trailing end
    ],
    edges: [
      [0, 1], [1, 2], [0, 10], [2, 3], [3, 4], [1, 5], [5, 6],
      [6, 7], [4, 7], [8, 7], [7, 9], [3, 11],
    ],
  },
} satisfies Record<string, ConstellationData>;

/** Stepped (Bresenham) pixel line between two stars, leaving a gap near each star. */
function linePixels(a: Star, b: Star, dashed?: boolean): [number, number][] {
  const out: [number, number][] = [];
  let x = a.x;
  let y = a.y;
  const dx = Math.abs(b.x - a.x);
  const dy = -Math.abs(b.y - a.y);
  const sx = a.x < b.x ? 1 : -1;
  const sy = a.y < b.y ? 1 : -1;
  let err = dx + dy;
  let step = 0;
  for (;;) {
    const da = Math.hypot(x - a.x, y - a.y);
    const db = Math.hypot(x - b.x, y - b.y);
    if (da > RADIUS[a.kind] && db > RADIUS[b.kind]) {
      if (!dashed || step % 3 !== 2) out.push([x, y]);
      step++;
    }
    if (x === b.x && y === b.y) break;
    const e2 = 2 * err;
    if (e2 >= dy) { err += dy; x += sx; }
    if (e2 <= dx) { err += dx; y += sy; }
  }
  return out;
}

export default function Constellation({
  data,
  className = "",
}: {
  data: ConstellationData;
  className?: string;
}) {
  const linePx = data.edges.flatMap(([i, j]) => linePixels(data.stars[i], data.stars[j], data.dashed));

  return (
    <svg
      viewBox={`0 0 ${data.width} ${data.height}`}
      shapeRendering="crispEdges"
      className={className}
      style={{ filter: "drop-shadow(0.6px 0.6px 0 rgba(26, 43, 74, 0.35))" }}
      aria-hidden="true"
    >
      <g fill={data.lineColor}>
        {linePx.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} />
        ))}
      </g>

      {data.stars.map((s, i) => (
        <g
          key={i}
          style={{
            animation: "constellation-twinkle 4.2s ease-in-out infinite",
            animationDelay: `${s.delay ?? 0}s`,
            transformBox: "fill-box",
            transformOrigin: "center",
          }}
        >
          {PATTERNS[s.kind].map(([dx, dy, fill]) => (
            <rect key={`${dx},${dy}`} x={s.x + dx} y={s.y + dy} width={1} height={1} fill={fill} />
          ))}
        </g>
      ))}
    </svg>
  );
}
