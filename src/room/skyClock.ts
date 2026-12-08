/**
 * The view out of the room's window follows the visitor's local time: the sun
 * rises at SUNRISE, crosses the glass and sets at SUNSET, then the moon and
 * stars come out. Everything here is pure maths on minutes since midnight.
 */
import { useSyncExternalStore } from 'react';

/** Fixed day length, in minutes since midnight (we don't ask for location). */
export const SUNRISE = 6 * 60;
export const SUNSET = 18 * 60 + 30;
const DAY = SUNSET - SUNRISE;
const NIGHT = 24 * 60 - DAY;

/* ---------- the clock ---------- */

const minutesNow = () => {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
};

const subscribe = (notify: () => void) => {
  const id = window.setInterval(notify, 30_000);
  document.addEventListener('visibilitychange', notify);
  return () => {
    window.clearInterval(id);
    document.removeEventListener('visibilitychange', notify);
  };
};

/** Minutes since local midnight, updated every half minute. */
export const useMinute = (): number => useSyncExternalStore(subscribe, minutesNow);

/* ---------- colour helpers ---------- */

type RGB = [number, number, number];
const hex = (h: string): RGB => [
  parseInt(h.slice(1, 3), 16),
  parseInt(h.slice(3, 5), 16),
  parseInt(h.slice(5, 7), 16),
];
const mix = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];
const css = (c: RGB) => `rgb(${c.map(Math.round).join(',')})`;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** Sky gradient (top, horizon) through the day. Minutes since midnight. */
type Stop = [minute: number, top: string, bottom: string];
const MIDNIGHT: Stop = [0, '#070920', '#141a45'];
const SKY: Stop[] = [
  [0, '#070920', '#141a45'],
  [300, '#0b0f33', '#1c2257'],
  [345, '#2a2e6e', '#c0708a'],
  [390, '#7aa6e0', '#ffc28a'],
  [450, '#8cc7f5', '#fff0c8'],
  [720, '#6fb8f2', '#dff3ff'],
  [990, '#7dbcf0', '#fff0c0'],
  [1065, '#8a8fd0', '#ffb070'],
  [1110, '#4a3f8a', '#ff7a50'],
  [1155, '#1d2154', '#6b4a8a'],
  [1215, '#0b0f33', '#1c2257'],
  [1440, '#070920', '#141a45'],
];

const skyAt = (m: number): [string, string] => {
  const i = Math.max(
    1,
    SKY.findIndex(([at]) => at > m),
  );
  const [m0, t0, b0] = SKY[i - 1] ?? MIDNIGHT;
  const [m1, t1, b1] = SKY[i] ?? MIDNIGHT;
  const t = (m - m0) / (m1 - m0);
  return [css(mix(hex(t0), hex(t1), t)), css(mix(hex(b0), hex(b1), t))];
};

/* ---------- the state of the sky ---------- */

export interface Sky {
  top: string;
  bottom: string;
  /** How far across the window the sun or moon is (0 = rising, 1 = setting); outside 0–1 it is hidden. */
  sun: number | null;
  moon: number | null;
  sunColour: string;
  /** 0 at noon, 1 in the middle of the night. */
  dark: number;
  /** Golden-hour warmth, 0–1. */
  warm: number;
  stars: number;
}

export function skyFor(m: number): Sky {
  const minute = ((m % 1440) + 1440) % 1440;
  const day = (minute - SUNRISE) / DAY;
  const night = ((((minute - SUNSET) % 1440) + 1440) % 1440) / NIGHT;
  const isDay = day >= 0 && day <= 1;
  // How high the sun is: 1 at noon, 0 on the horizon, -1 at midnight.
  const altitude = isDay ? Math.sin(Math.PI * day) : -Math.sin(Math.PI * night);
  const [top, bottom] = skyAt(minute);
  const dark = 1 - smooth(-0.3, 0.2, altitude);
  return {
    top,
    bottom,
    sun: day > -0.06 && day < 1.06 ? day : null,
    moon: night > 0.04 && night < 0.96 ? night : null,
    sunColour: css(mix(hex('#ff7a3d'), hex('#ffd84d'), smooth(0, 0.35, altitude))),
    dark,
    warm: clamp01(1 - Math.abs(altitude - 0.04) / 0.3),
    stars: smooth(0.55, 0.95, dark),
  };
}
