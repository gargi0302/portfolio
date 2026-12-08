import { face, P, type Face } from './iso';
import { skyFor, useMinute } from './skyClock';

/*
 * The time-of-day pieces of the room. Each reads the clock itself, so the rest
 * of the (memoised) room never re-renders when the minute changes.
 */

/** Where the sun and moon travel: left (rising) to right (setting), in an arc. */
const arc = (t: number): [number, number] => {
  const [x, y] = P(1.35 + t * 1.5, 0.03, 2.1 + Math.sin(Math.PI * t) * 2.0);
  return [x, y];
};
const STARS: [x: number, z: number, r: number][] = [
  [1.4, 4.25, 1.6],
  [1.75, 3.9, 1.2],
  [2.0, 4.35, 1.4],
  [2.45, 4.15, 1.1],
  [2.8, 4.3, 1.6],
  [1.55, 3.6, 1.1],
  [2.7, 3.75, 1.3],
  [2.3, 3.55, 1],
  [1.9, 2.9, 1.1],
  [2.6, 2.75, 1.2],
];

/** The glass: sky gradient, sun or moon and stars. Drawn between the frame and the bars. */
export function WindowSky({ glass }: { glass: Face }) {
  const s = skyFor(useMinute());
  return (
    <g aria-hidden="true">
      <defs>
        <linearGradient id="sky-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={s.top} />
          <stop offset="1" stopColor={s.bottom} />
        </linearGradient>
        <clipPath id="glass-clip">
          <polygon points={glass.points} />
        </clipPath>
      </defs>
      <polygon points={glass.points} fill="url(#sky-grad)" />
      <g clipPath="url(#glass-clip)">
        {s.stars > 0 &&
          STARS.map(([x, z, r]) => {
            const [cx, cy] = P(x, 0.03, z);
            return <circle key={`${x}-${z}`} cx={cx} cy={cy} r={r} fill="#fff" opacity={s.stars * 0.9} />;
          })}
        {s.sun !== null && <Sun at={arc(s.sun)} colour={s.sunColour} />}
        {s.moon !== null && <Moon at={arc(s.moon)} />}
      </g>
    </g>
  );
}

function Sun({ at: [cx, cy], colour }: { at: [number, number]; colour: string }) {
  return (
    <>
      <circle cx={cx} cy={cy} r={22} fill={colour} opacity={0.25} />
      <circle cx={cx} cy={cy} r={13} fill={colour} />
    </>
  );
}

function Moon({ at: [cx, cy] }: { at: [number, number] }) {
  return (
    <>
      <circle cx={cx} cy={cy} r={18} fill="#f4f0d8" opacity={0.12} />
      <circle cx={cx} cy={cy} r={11} fill="#f4f0d8" />
      <circle cx={cx - 3} cy={cy - 2} r={2.4} fill="#d9d3b4" />
      <circle cx={cx + 4} cy={cy + 3} r={1.6} fill="#d9d3b4" />
    </>
  );
}

/** The patch of light the window throws on the floor: sunlight, then sunset orange, then faint moonlight. */
const BEAM_POINTS = face(
  [
    [1.5, 0.4, 0.02],
    [3.4, 0.4, 0.02],
    [4.2, 3.6, 0.02],
    [2.3, 3.6, 0.02],
  ],
  'none',
).points;

export function WindowBeam() {
  const s = skyFor(useMinute());
  const day = 1 - s.dark;
  const fill =
    s.dark > 0.85
      ? 'rgba(170,180,255,0.09)'
      : `color-mix(in srgb, #ffb070 ${Math.round(s.warm * 70)}%, #fffbe8)`;
  const opacity = s.dark > 0.85 ? 1 : 0.12 + day * 0.28;
  return <polygon points={BEAM_POINTS} fill={fill} opacity={opacity} aria-hidden="true" />;
}

/**
 * Dims the whole room as it gets dark, and warms it at sunrise and sunset.
 * Clipped to the room's outline so the page around it is untouched.
 */
export function RoomLight({ outline }: { outline: readonly Face[] }) {
  const s = skyFor(useMinute());
  if (s.dark < 0.02 && s.warm < 0.02) return null;
  return (
    <g aria-hidden="true" pointerEvents="none">
      <defs>
        <clipPath id="room-clip">
          {outline.map((f, i) => (
            <polygon key={i} points={f.points} />
          ))}
        </clipPath>
      </defs>
      <g clipPath="url(#room-clip)">
        <rect x="0" y="0" width="860" height="820" fill="#ff8a3d" opacity={s.warm * 0.07} />
        <rect
          x="0"
          y="0"
          width="860"
          height="820"
          style={{ fill: 'light-dark(rgba(20,22,80,0.32), rgba(4,5,20,0.24))' }}
          opacity={s.dark}
        />
      </g>
    </g>
  );
}
