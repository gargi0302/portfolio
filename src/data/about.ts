import type { PageHeader, Tone } from './types';

export const aboutPage: Omit<PageHeader, 'intro'> = {
  windowLabel: 'desk / about.txt',
  title: 'About me',
};

export const photo = {
  /** Being added. Put the image in /public and set e.g. '/gargi.jpg'. */
  src: '/gargi.jpg' as string | null,
  alt: 'Gargi Joshi',
  placeholder: 'Your photo goes here',
  caption: "that's me, Gargi",
};

export const lead =
  "Curious, organised, and happiest when an idea turns into something people can use. I'm an Information Technology engineering student who enjoys turning practical problems into working products. I work across full-stack development, AI integrations and product workflows, and I'm most interested in technology that makes everyday processes simpler and smarter.";

export const lookingFor = {
  title: "What I'm looking for",
  priorities: [
    {
      title: 'Product Management',
      roles: 'Product Management Intern, Associate Product Manager Intern',
      text: 'Understanding what users need, deciding what to build and making it simple to use.',
      tone: 'y',
    },
    {
      title: 'AI Product',
      roles: 'AI Product Intern, Technical Product Management Intern, GenAI Product Intern',
      text: 'Product thinking for AI features, from finding the problem to shipping the solution.',
      tone: 'p',
    },
    {
      title: 'AI Automation & Applied AI',
      roles: 'AI Automation Intern, Applied AI Intern, Generative AI Intern',
      text: 'Finding where AI can make real work simpler, and building the tools that do it.',
      tone: 'g',
    },
    {
      title: 'Technical product & software',
      roles: 'Technical Product Intern, Product Engineering Intern, Software Development Intern',
      text: 'Working close to the code, from APIs and architecture to full-stack features.',
      tone: 'b',
    },
  ] satisfies { title: string; roles: string; text: string; tone: Tone }[],
};

export const aboutCta = "Let's talk →";

/** GitHub button next to the résumé. */
export const githubButton = { label: 'GitHub' };

/** Résumé button next to "Let's talk". The PDF lives in /public; replace the file to update it. */
export const resume = {
  href: '/Gargi_Joshi_Resume.pdf',
  label: 'Résumé (PDF)',
  /** Read by screen readers only, since the link opens a new tab. */
  newTab: '(opens in a new tab)',
};
