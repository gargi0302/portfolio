import type { Tone } from './types';

/** Shared copy for the site chrome: logo, dock items, call to action. */
export const site = {
  name: 'Gargi Joshi',
  initials: 'GJ',
  role: 'AI · product · full-stack',
  cta: "Let's talk",
} as const;

export type NavIcon = 'room' | 'projects' | 'experience' | 'about' | 'education';

export interface NavItem {
  label: string;
  to: string;
  icon: NavIcon;
  /** Icon tile colour. */
  tone: Tone;
}

export const nav: NavItem[] = [
  { label: 'Room', to: '/', icon: 'room', tone: 'paper' },
  { label: 'Projects', to: '/projects', icon: 'projects', tone: 'y' },
  { label: 'Experience', to: '/experience', icon: 'experience', tone: 'b' },
  { label: 'About', to: '/about', icon: 'about', tone: 'g' },
  { label: 'Education', to: '/education', icon: 'education', tone: 'p' },
];

/* ---------- the room (home) ---------- */

export interface RoomObject {
  /** Page the object opens. */
  path: string;
  /** Accessible name of the object in the room. */
  label: string;
  /** Used in the hint: "You're at {name}." */
  name: string;
  /** Floating label over the object's hotspot. */
  tag: { label: string; tone: Tone; rotate: number };
}

/** Objects in walk order: door, bookshelf, computer, desk, pinboard. */
export const roomObjects: RoomObject[] = [
  {
    path: '/contact',
    label: 'Door: contact and résumé',
    name: 'the door: contact',
    tag: { label: 'Contact', tone: 'o', rotate: -3 },
  },
  {
    path: '/projects',
    label: 'Bookshelf: projects',
    name: 'the bookshelf: projects',
    tag: { label: 'Projects', tone: 'y', rotate: 2 },
  },
  {
    path: '/experience',
    label: 'Computer: experience and skills',
    name: 'the computer: experience',
    tag: { label: 'Experience', tone: 'b', rotate: -2 },
  },
  {
    path: '/about',
    label: 'Desk: about me',
    name: 'the desk: about me',
    tag: { label: 'About', tone: 'g', rotate: 3 },
  },
  {
    path: '/education',
    label: 'Pinboard: education',
    name: 'the pinboard: education',
    tag: { label: 'Education', tone: 'p', rotate: -3 },
  },
];

/** The five big numbered buttons on the home panel. object = index into roomObjects. */
export const homeButtons: { object: number; title: string; sub: string; tone: Tone }[] = [
  { object: 1, title: 'Projects', sub: 'Six builds, three full case studies', tone: 'y' },
  { object: 2, title: 'Experience & skills', sub: 'Datamatics, Harmiton and my stack', tone: 'b' },
  { object: 3, title: 'About me', sub: "How I build, what I'm looking for", tone: 'g' },
  { object: 4, title: 'Education', sub: 'B.Tech IT 2027, BloomBox', tone: 'p' },
  { object: 0, title: 'Contact', sub: 'Email, LinkedIn, phone', tone: 'o' },
];

export const roomCopy = {
  windowLabel: "gargi's-room.app",
  pageTitle: 'Room',
  stageLabel: 'Interactive room. Use A and D or the arrow keys to walk, E to open.',
  roomLabel:
    'A 3D room with a door, a bookshelf of project books, a desk with a computer and a mug, and a pinboard',
  doorSign: 'Say hello',
  pinboardNote: '2027',
  draftBookSuffix: ', in progress',
  hintDesktop: 'Walk up to an object and the matching button lights up.',
  hintTouch: 'Tap a glowing dot in the room, or a button above.',
  /** "You're at {name}. Press [E] or click to open." */
  nearBefore: "You're at ",
  nearMiddle: '. Press ',
  nearAfter: ' or click to open.',
  keys: { left: 'A', right: 'D', open: 'E', move: 'to move', openText: 'to open', click: 'or just click' },
  keysTouch: 'Tap a glowing dot to open',
};
