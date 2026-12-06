/** Sticker colours from the design tokens, plus plain white. */
export type Tone = 'y' | 'p' | 'g' | 'b' | 'o' | 'paper' | 'white';

/** A rotated sticker label. rotate is in degrees; omit it for the default -2deg. */
export interface StickerSpec {
  label: string;
  tone?: Tone;
  rotate?: number;
}

/** Pages' window header: title-bar path, big heading and the intro line. */
export interface PageHeader {
  windowLabel: string;
  title: string;
  intro: string;
}

/** A link that isn't live yet. null = "being added". */
export type PendingLink = string | null;
