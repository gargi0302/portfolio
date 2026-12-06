import type { PageHeader, StickerSpec, Tone } from './types';

export const experiencePage: PageHeader = {
  windowLabel: 'computer / experience',
  title: 'Experience',
  intro: 'Two internships, and every tool listed next to the project where I actually used it.',
};

export interface Job {
  title: string;
  /** Company · team or place · dates */
  meta: string;
  tone: Tone;
  sticker: StickerSpec;
  bullets: string[];
  link?: { label: string; to: string };
}

export const jobs: Job[] = [
  {
    title: 'AI Automation Project Intern',
    meta: 'Datamatics Business Solutions Ltd. · MIS / iCars · May to August 2026',
    tone: 'y',
    sticker: { label: 'Internship', rotate: 4 },
    bullets: [
      'Learned the business processes and found operational problems',
      'Explored where AI and automation could help',
      'Built simple AI and automation tools',
      'Tested the solutions with users',
    ],
  },
  {
    title: 'Full-Stack Development Intern',
    meta: 'Harmiton Webtech · Mumbai · January to April 2026',
    tone: 'b',
    sticker: { label: 'Internship', rotate: -3 },
    bullets: [
      'Collaborated on MediQueue, a MERN-stack hospital appointment platform with separate interfaces for patients, doctors and hospital staff',
      'Built frontend components and backend functionality for booking and managing appointments across user roles',
      'Implemented automatic queue and token management to organise patient flow',
    ],
    link: { label: 'See MediQueue →', to: '/projects/mediqueue' },
  },
];
