import type { PageHeader, Tone } from './types';

export const aboutPage: PageHeader = {
  windowLabel: 'desk / about.txt',
  title: 'About me',
  intro: 'Curious, organised, and happiest when an idea turns into something people can use.',
};

export const photo = {
  /** Being added. Put the image in /public and set e.g. '/gargi.jpg'. */
  src: null as string | null,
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
      title: 'AI, GenAI and automation',
      text: 'LLM applications, AI workflow automation, Python AI tools',
      tone: 'y',
    },
    {
      title: 'Product and product engineering',
      text: 'Technical product work, feature development, user workflows',
      tone: 'p',
    },
    { title: 'Software development', text: 'Full-stack, backend, Python and JavaScript', tone: 'g' },
  ] satisfies { title: string; text: string; tone: Tone }[],
};

export const drawnTo = {
  title: 'Drawn to',
  topics: ['Generative AI', 'Healthcare tech', 'Productivity tools', 'User-centred software'],
};

export const aboutCta = "Let's talk →";
