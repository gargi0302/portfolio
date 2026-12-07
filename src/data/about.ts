import type { PageHeader, Tone } from './types';

export const aboutPage: PageHeader = {
  windowLabel: 'desk / about.txt',
  title: 'About me',
  intro: 'Curious, organised, and happiest when an idea turns into something people can use.',
};

export const photo = {
  /** Being added. Put the image in /public and set e.g. '/gargi.jpg'. */
  src: '/gargi.jpg' as string | null,
  alt: 'Gargi Joshi',
  placeholder: 'Your photo goes here',
  caption: "that's me, Gargi",
};

export const lead =
  "I'm an Information Technology engineering student who enjoys turning practical problems into working products. I work across full-stack development, AI integrations and product workflows, and I'm most interested in technology that makes everyday processes simpler and smarter.";

export const principles: { title: string; text: string }[] = [
  {
    title: 'AI drafts, people decide',
    text: 'In Luma, the AI only prepares drafts. Nothing is saved until the user confirms it.',
  },
  {
    title: 'Structure over walls of text',
    text: 'MinuteFlow turns a transcript into decisions, owners and deadlines that someone can act on.',
  },
  {
    title: "Say what it isn't",
    text: 'NutriBot is labelled rule-based and BioScan+ is labelled non-diagnostic. Being honest about limits is part of the product.',
  },
];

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
  alsoOpen: 'Also open to: Solutions Engineering Intern',
};

export const drawnTo = {
  title: 'Drawn to',
  topics: ['Generative AI', 'Healthcare tech', 'Productivity tools', 'User-centred software'],
};

export const aboutCta = "Let's talk →";
