import type { PageHeader } from './types';

export const educationPage: PageHeader = {
  windowLabel: 'pinboard / education',
  title: 'Education',
  intro: 'My grades climbed from the fourth semester on, alongside the projects on the shelf.',
};

export const degree = {
  title: 'B.Tech in Information Technology',
  meta: 'K. J. Somaiya School of Engineering · Fourth year · Graduating 2027',
  /** SGPA per semester, out of 10. Add a number to add a bar. */
  sgpa: [8.11, 6.75, 8.38, 9.46, 9.06, 9.43],
  scaleMax: 10,
  /** Semesters from this one on are highlighted green. */
  highlightFrom: 4,
  note: 'SGPA out of 10, bars start at zero.',
};

export const bloombox = {
  title: 'Creative Head, BloomBox',
  meta: 'Third year',
  bullets: ['Creative leadership, collaboration and communication across the team'],
};

export const academics = {
  title: 'Academics',
  bullets: [
    'Major project carried out under faculty guidance',
    'Strong results in Operating Systems and Cloud Computing',
  ],
};
