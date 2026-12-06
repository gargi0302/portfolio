import type { CSSProperties } from 'react';
import type { Tone } from '../data/types';

/** CSS value for a tone: `var(--y)` etc., or #fff for white. */
export const toneBg = (t: Tone): string => (t === 'white' ? '#fff' : `var(--${t})`);

/** Inline style with CSS custom properties, e.g. vars({ '--r': '4deg' }). */
export const vars = (v: Record<`--${string}`, string | undefined>, base: CSSProperties = {}): CSSProperties =>
  ({ ...base, ...v }) as CSSProperties;

/** Sticker-style inline style: background tone plus optional --r rotation in degrees. */
export const stickerStyle = (tone?: Tone, rotate?: number, base: CSSProperties = {}): CSSProperties =>
  vars(
    { '--r': rotate === undefined ? undefined : `${rotate}deg` },
    tone ? { background: toneBg(tone), ...base } : base,
  );

export const cx = (...c: (string | false | null | undefined)[]): string => c.filter(Boolean).join(' ');
