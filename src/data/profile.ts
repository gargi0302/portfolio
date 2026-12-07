import type { PendingLink, StickerSpec, Tone } from './types';

export const profile = {
  firstName: 'Gargi',
  lastName: 'Joshi',
  tagline: 'Building technology that makes everyday workflows smarter.',
  stickers: [
    { label: 'Product', tone: 'y', rotate: -3 },
    { label: 'AI & automation', tone: 'p', rotate: 2 },
    { label: 'Full-stack', tone: 'g', rotate: -1 },
  ] satisfies StickerSpec[],

  email: 'gargijoshi3205@gmail.com',
  linkedin: {
    url: 'https://www.linkedin.com/in/gargi-joshi0302',
    display: 'linkedin.com/in/gargi-joshi0302',
  },
  phone: { display: '+91 90826 72381', tel: '+919082672381', copy: '+91 9082672381' },
  location: 'Mumbai, India',

  /** Being added. Set to a URL to turn the GitHub row into a link. */
  github: null as PendingLink,
  /** Being added. Set to '/resume.pdf' (file in /public) to add a résumé row on Contact. */
  resume: null as PendingLink,
};

export interface ContactRow {
  label: string;
  tone: Tone;
  text: string;
  href?: string;
  /** Opens in a new tab. */
  external?: boolean;
  /** Value put on the clipboard by the Copy button. */
  copy?: string;
  /** Greyed "being added" text. */
  pending?: boolean;
}

export const contactPage = {
  windowLabel: 'door / contact',
  title: "Let's talk",
  intro:
    "I'm looking for internships in product management, AI product and AI automation, and technical product or software development.",
  copy: 'Copy',
  copied: 'Copied',
  copyFailed: 'Select to copy',
  back: '← Back to the room',
  githubPending: 'Profile link being added',
};

export const contactRows: ContactRow[] = [
  { label: 'Email', tone: 'y', text: profile.email, href: `mailto:${profile.email}`, copy: profile.email },
  {
    label: 'LinkedIn',
    tone: 'p',
    text: profile.linkedin.display,
    href: profile.linkedin.url,
    external: true,
    copy: profile.linkedin.url,
  },
  {
    label: 'Phone',
    tone: 'g',
    text: profile.phone.display,
    href: `tel:${profile.phone.tel}`,
    copy: profile.phone.copy,
  },
  { label: 'Based in', tone: 'b', text: profile.location },
  profile.github
    ? {
        label: 'GitHub',
        tone: 'white',
        text: profile.github,
        href: profile.github,
        external: true,
        copy: profile.github,
      }
    : { label: 'GitHub', tone: 'white', text: contactPage.githubPending, pending: true },
  ...(profile.resume
    ? [
        {
          label: 'Résumé',
          tone: 'white',
          text: 'PDF',
          href: profile.resume,
          external: true,
        } satisfies ContactRow,
      ]
    : []),
];
