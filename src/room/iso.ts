/**
 * Isometric projection and shape helpers, ported from the prototype script.
 * Room units: X runs along the back-right wall (0..9), Y along the back-left
 * wall (0..7), Z is height. P() maps a room point to SVG coordinates in the
 * 860 x 820 viewBox.
 */

export type Vec3 = readonly [x: number, y: number, z: number];
export type Pt = readonly [x: number, y: number];

/** Pixels per unit of height. */
export const SC = 56;
const CX = 48.497;
const CY = 28;
const OX = 380;
const OY = 330;

export const P = (X: number, Y: number, Z = 0): Pt => [OX + (X - Y) * CX, OY + (X + Y) * CY - Z * SC];

/** SVG points attribute for a list of room points (1 decimal, as in the prototype). */
export const pts = (a: readonly Vec3[]): string =>
  a
    .map(([x, y, z]) =>
      P(x, y, z)
        .map((v) => v.toFixed(1))
        .join(','),
    )
    .join(' ');

/** Stroke presentation attributes, spread onto an SVG element. */
export interface Stroke {
  stroke?: string;
  strokeOpacity?: number;
  strokeWidth?: number;
  strokeLinejoin?: 'round';
  strokeLinecap?: 'round';
  strokeDasharray?: string;
  opacity?: number;
}

/** The default dark outline every face gets. */
export const ST: Stroke = {
  stroke: '#141414',
  strokeOpacity: 0.55,
  strokeWidth: 1.2,
  strokeLinejoin: 'round',
};
/** No outline. */
export const NONE: Stroke = {};

/** One filled polygon. fill is CSS (so var() and color-mix() work). */
export interface Face {
  points: string;
  fill: string;
  stroke: Stroke;
}

export const face = (a: readonly Vec3[], fill: string, stroke: Stroke = ST): Face => ({
  points: pts(a),
  fill,
  stroke,
});

/** Darken / lighten a CSS colour: keep k% of it, mixed with black / white. */
export const dk = (c: string, k: number): string => `color-mix(in srgb,${c} ${k}%,#000)`;
export const lt = (c: string, k: number): string => `color-mix(in srgb,${c} ${k}%,#fff)`;

/** A box at (x,y,z) of size w (X) x d (Y) x h (Z): top, right and front faces. */
export const box = (
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
  c: string,
  stroke: Stroke = ST,
): Face[] => [
  face(
    [
      [x, y, z + h],
      [x + w, y, z + h],
      [x + w, y + d, z + h],
      [x, y + d, z + h],
    ],
    lt(c, 84),
    stroke,
  ),
  face(
    [
      [x + w, y, z],
      [x + w, y + d, z],
      [x + w, y + d, z + h],
      [x + w, y, z + h],
    ],
    dk(c, 80),
    stroke,
  ),
  face(
    [
      [x, y + d, z],
      [x + w, y + d, z],
      [x + w, y + d, z + h],
      [x, y + d, z + h],
    ],
    c,
    stroke,
  ),
];

/** Rectangle flat on the back-right wall (constant Y). */
export const wallR = (
  x0: number,
  x1: number,
  z0: number,
  z1: number,
  c: string,
  stroke = ST,
  y = 0.02,
): Face =>
  face(
    [
      [x0, y, z0],
      [x1, y, z0],
      [x1, y, z1],
      [x0, y, z1],
    ],
    c,
    stroke,
  );

/** Rectangle flat on the back-left wall (constant X). */
export const wallL = (
  y0: number,
  y1: number,
  z0: number,
  z1: number,
  c: string,
  stroke = ST,
  x = 0.02,
): Face =>
  face(
    [
      [x, y0, z0],
      [x, y1, z0],
      [x, y1, z1],
      [x, y0, z1],
    ],
    c,
    stroke,
  );

/** Rectangle on the floor. */
export const floor = (x0: number, x1: number, y0: number, y1: number, c: string, stroke = ST): Face =>
  face(
    [
      [x0, y0, 0.01],
      [x1, y0, 0.01],
      [x1, y1, 0.01],
      [x0, y1, 0.01],
    ],
    c,
    stroke,
  );

/** Transform that lays 2D content flat on the back-right wall at (x,y,z). */
export const onR = (x: number, y: number, z: number): string =>
  `translate(${P(x, y, z).join(' ')}) matrix(.866 .5 0 1 0 0)`;
/** Transform that lays 2D content flat on the back-left wall at (x,y,z). */
export const onL = (x: number, y: number, z: number): string =>
  `translate(${P(x, y, z).join(' ')}) matrix(.866 -.5 0 1 0 0)`;

/* ---------- walk path ---------- */

/** Length of the first leg (from the door, along Y) and of the whole path. */
const L1 = 2.45;
export const PATH_LENGTH = 8.85;

/** Room position at distance d along the walk path: up from the door, then right along the desk. */
export const pathPoint = (d: number): readonly [number, number] =>
  d <= L1 ? [1.9, 5.6 - d] : [1.9 + (d - L1), 3.15];

/** Where the avatar stops for each room object (door, shelf, computer, desk, pinboard). */
export const STOPS = [0.3, 2.45, 5.65, 7.0, 8.6] as const;
/** How close counts as "near" each object. */
const RADII = [0.8, 0.9, 0.65, 0.6, 0.8] as const;

/** Index of the nearest object within reach, or -1. */
export function nearestObject(d: number): number {
  let n = -1;
  let best = Infinity;
  STOPS.forEach((s, i) => {
    const q = Math.abs(d - s);
    if (q < (RADII[i] ?? 0) && q < best) {
      best = q;
      n = i;
    }
  });
  return n;
}
