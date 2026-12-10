import type { PageHeader, Tone } from './types';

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

export interface Certification {
  /** Full course name, as printed on the certificate. */
  name: string;
  /** Who authorised the course. */
  issuer: string;
  date: string;
  /** Coursera's public verification page. */
  verify: string;
  tone: Tone;
}

export const certifications: {
  title: string;
  platform: string;
  verifyLabel: string;
  newTab: string;
  items: Certification[];
} = {
  title: 'Certifications',
  platform: 'Coursera',
  verifyLabel: 'Verify',
  newTab: '(opens in a new tab)',
  items: [
    {
      name: 'Supervised Machine Learning: Regression and Classification',
      issuer: 'DeepLearning.AI and Stanford Online',
      date: 'Nov 2026',
      verify: 'https://coursera.org/verify/UNX3MM696GOV',
      tone: 'y',
    },
    {
      name: 'Introduction to Generative AI for Software Development',
      issuer: 'DeepLearning.AI',
      date: 'Nov 2026',
      verify: 'https://coursera.org/verify/5RWLOU8T46X5',
      tone: 'p',
    },
    {
      name: 'Data Analysis and Visualization with Power BI',
      issuer: 'Microsoft',
      date: 'Nov 2026',
      verify: 'https://coursera.org/verify/8UABY7UPATCS',
      tone: 'b',
    },
    {
      name: 'Dynamic Programming, Greedy Algorithms',
      issuer: 'University of Colorado Boulder',
      date: 'Nov 2026',
      verify: 'https://coursera.org/verify/Z1XQ0229E04S',
      tone: 'g',
    },
    {
      name: 'UX Design Fundamentals',
      issuer: 'California Institute of the Arts',
      date: 'Oct 2025',
      verify: 'https://coursera.org/verify/C0MFPPKOX3EA',
      tone: 'o',
    },
    {
      name: 'Visual Elements of User Interface Design',
      issuer: 'California Institute of the Arts',
      date: 'Oct 2025',
      verify: 'https://coursera.org/verify/V13CXCHXWGOH',
      tone: 'y',
    },
  ],
};
