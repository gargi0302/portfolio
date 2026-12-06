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
