import type { PendingLink, StickerSpec, Tone } from './types';

export type ProjectSlug = 'luma' | 'minuteflow' | 'bioscan' | 'mediqueue' | 'nutritrack' | 'attribiq';

/** The card on the /projects grid. */
export interface ProjectCard {
  tagline: string;
  blurb: string;
  chips?: string[];
  /** Wide cards span 3 of 6 columns (Luma, MinuteFlow). */
  wide?: boolean;
  cta: string;
}

/** The coloured header of a case study, also used for the card cover. */
export interface ProjectCover {
  /** 'dark' = near-black cover; otherwise a sticker colour. */
  tone: 'dark' | Tone;
  sticker?: StickerSpec;
  tagline: string;
  stack: string[];
  /** Small line under the stack chips (category, and what's still being added). */
  note: string;
}

export interface FlowSpec {
  /** Accessible name for the numbered list. */
  label: string;
  steps: string[];
}

export interface ArchNode {
  title: string;
  text: string;
  /** Highlighted in yellow. */
  hot?: boolean;
}

/** The right-hand column of a case study. Each project uses one kind. */
export type CaseAside =
  | {
      kind: 'architecture';
      label: string;
      top: ArchNode;
      link: string;
      middle: ArchNode;
      fan: string;
      row: ArchNode[];
    }
  | {
      kind: 'sample';
      transcriptTitle: string;
      transcript: { speaker: string; line: string }[];
      minutesTitle: string;
      summary: string;
      decision: { label: string; text: string; impact: { label: string; tone: Tone }; by: string };
      actionHeaders: [string, string, string, string];
      actions: { action: string; owner: string; due: string; priority: { label: string; tone: Tone } }[];
      caption: string;
    }
  | { kind: 'pipeline'; flow: FlowSpec; warning: string }
  | { kind: 'lanes'; heading: string; lanes: { who: string; steps: string[] }[]; note: string }
  | { kind: 'formulas'; blocks: { heading: string; lines: string[] }[]; note: string };

export interface CaseStudy {
  problem: string;
  built: string;
  /** Numbered steps under "What I built". */
  flow?: FlowSpec;
  /** Bullet list under "What I built". */
  highlights?: string[];
  aside: CaseAside;
  figures?: { value: string; text: string; tone: Tone }[];
  modules?: { title: string; text: string }[];
  decisions?: { title: string; text: string }[];
  next?: string[];
}

/** Links that will be filled in later. null shows nothing extra. */
export interface ProjectLinks {
  github: PendingLink;
  demo: PendingLink;
}

interface ProjectBase {
  slug: ProjectSlug;
  name: string;
  /** Path shown in the window title bar. */
  windowLabel: string;
  links: ProjectLinks;
  /** Image paths under /public, for later. Not rendered while empty. */
  screenshots: string[];
}

export interface PublishedProject extends ProjectBase {
  status: 'published';
  card: ProjectCard;
  cover: ProjectCover;
  study: CaseStudy;
}

export interface DraftProject extends ProjectBase {
  status: 'draft';
  /** Handwritten note on the dashed strip in the projects grid. */
  stripNote: string;
  /** Handwritten note on the draft case-study page. */
  pageNote: string;
}

export type Project = PublishedProject | DraftProject;

const pending: ProjectLinks = { github: null, demo: null };

export const projectsPage = {
  windowLabel: 'bookshelf / projects',
  title: 'Projects',
  intro: 'Six books on the shelf. The thick ones, Luma, MinuteFlow and BioScan+, have full case studies.',
  allProjects: 'All projects',
  sections: { problem: 'The problem', built: 'What I built', next: "What I'm improving next" },
};

/** All six projects, in bookshelf and pager order. */
export const projects: Project[] = [
  {
    slug: 'luma',
    status: 'published',
    name: 'Luma',
    windowLabel: 'bookshelf / luma',
    links: pending,
    screenshots: [],
    card: {
      tagline: 'Grow with intention.',
      blurb:
        'A connected life-tracking app with a 31-field-type tracker builder, AI drafts you confirm, and RAG search.',
      chips: ['React', 'Express', 'MongoDB', 'RAG', 'PWA'],
      wide: true,
      cta: 'Open case study →',
    },
    cover: {
      tone: 'dark',
      sticker: { label: 'Flagship', tone: 'y', rotate: 4 },
      tagline: 'Grow with intention.',
      stack: [
        'React',
        'Vite',
        'Express.js',
        'MongoDB',
        'RAG semantic search',
        'AI integrations',
        'PWA',
        'Vercel',
        'Render',
      ],
      note: 'Personal life management, productivity and AI. GitHub, live demo and screenshots being added.',
    },
    study: {
      problem:
        "Life gets tracked in separate apps: one for tasks, another for habits, workouts, money, study and meals. Nothing connects, so there's no single place to plan your week, see your progress and reflect on it.",
      built:
        'Luma is one connected web app for planning, tracking, learning and content creation, built around consistent tracking, planning and reflection. A customisable dashboard pulls it together with streaks, active goals, a weekly review and 30-day analytics across habits, spending and study.',
      flow: {
        label: 'How logging works in Luma',
        steps: [
          'Log with one tap, or describe it in plain words',
          'AI turns it into a draft entry',
          'You review and confirm',
          'Dashboard, streaks and weekly review update',
        ],
      },
      aside: {
        kind: 'architecture',
        label: 'Luma architecture',
        top: {
          title: 'React + Vite client',
          text: 'Installable PWA with an offline app shell, deployed on Vercel',
        },
        link: '↕ REST API and push notifications',
        middle: {
          title: 'Express API on Render',
          text: 'Rate limits on sign-in and AI features, owner-only admin panel with audit logs',
        },
        fan: '↙ ↓ ↘',
        row: [
          { title: 'MongoDB', text: 'Users, modules, trackers, social graph' },
          { title: 'AI layer', text: 'Drafts only, saved after you confirm', hot: true },
          { title: 'Search service', text: 'Separate RAG semantic search over tracker entries' },
        ],
      },
      figures: [
        { value: '31', text: 'field types in the custom tracker builder', tone: 'y' },
        { value: '6', text: 'views per tracker: list, table, board, journal, card, compact', tone: 'p' },
        { value: '14', text: 'achievement badges, plus XP, levels and a friend leaderboard', tone: 'g' },
        { value: '12', text: 'ambient environments with sound in the focus timer', tone: 'b' },
      ],
      modules: [
        {
          title: 'Plan',
          text: 'Time-block schedule, dated to-dos with a drag-and-drop urgent/important matrix, calendar with repeats and reminders, goals with milestones and AI roadmaps, a private brain-dump diary.',
        },
        {
          title: 'Track',
          text: 'Habits and streaks, nutrition with macro goals, meal planning with shopping lists, workouts, expenses across 11 currencies, optional private cycle tracking.',
        },
        {
          title: 'Custom trackers',
          text: 'Formulas, relations, lookups and rollups between entries, saved filtered views, charts and widgets, CSV import and export, bulk edit and automations.',
        },
        {
          title: 'Learn',
          text: 'Study sessions by subject with scores and notes, Pomodoro and flip-clock focus timer with a picture-in-picture mini player, a LeetCode progress catalogue.',
        },
        {
          title: 'Create and share',
          text: 'Content planner from idea to published on a Kanban board, friends, selective sharing of individual items, live study sessions.',
        },
        {
          title: 'AI',
          text: 'A companion that chats using your last 30 days of activity, unlocked at level five. Quick Capture turns plain language into expenses, tasks, events or workouts.',
        },
      ],
      decisions: [
        {
          title: 'AI writes drafts, never records',
          text: 'Every AI output, from Quick Capture to goal roadmaps and meal plans, waits for the user to review it. Nothing is saved without confirmation.',
        },
        {
          title: 'Search as its own service',
          text: 'Semantic search over tracker entries runs as a separate RAG service, apart from the main Express API.',
        },
        {
          title: 'A tracker builder instead of more modules',
          text: "31 field types and relations let people model anything Luma doesn't ship as a module, without new code.",
        },
        {
          title: 'Built to be returned to',
          text: "Push notifications, streak-saving reminders, weekly highlights and a streak unfreeze after one missed day, so a single slip doesn't erase progress.",
        },
      ],
    },
  },
  {
    slug: 'minuteflow',
    status: 'published',
    name: 'MinuteFlow',
    windowLabel: 'bookshelf / minuteflow',
    links: pending,
    screenshots: [],
    card: {
      tagline: 'Transcripts in, decisions and tasks out.',
      blurb: 'AI meeting minutes with workspaces, access control and action items that become tasks.',
      chips: ['React', 'MongoDB', 'JWT', 'Groq API'],
      wide: true,
      cta: 'Open case study →',
    },
    cover: {
      tone: 'dark',
      sticker: { label: 'Flagship', tone: 'p', rotate: -3 },
      tagline: 'Meeting transcripts in, decisions and tasks out.',
      stack: ['JavaScript', 'React components', 'Tailwind CSS', 'MongoDB', 'JWT auth', 'Groq API'],
      note: 'AI meeting intelligence and collaboration. GitHub, live demo and screenshots being added.',
    },
    study: {
      problem:
        'After a meeting someone has to turn a long transcript into minutes, then chase who agreed to do what. Decisions and action items get lost between the notes and the task list.',
      built:
        'A collaborative workspace where a transcript, pasted or captured live with browser speech-to-text in Chrome and Edge, becomes structured Minutes of Meeting. Groq extracts the summary, agenda, decisions with their impact, and action items with assignee, deadline and priority. Action items become tasks automatically.',
      flow: {
        label: 'How MinuteFlow works',
        steps: [
          'Create a meeting in a workspace',
          'Paste or dictate the transcript',
          'Groq structures the minutes',
          'Action items become tasks',
          'Filter, regenerate, export to PDF',
        ],
      },
      aside: {
        kind: 'sample',
        transcriptTitle: 'Transcript',
        transcript: [
          { speaker: 'Riya', line: "Let's lock the launch for the 14th." },
          { speaker: 'Arjun', line: 'Works if QA finishes checkout tests by Friday.' },
          { speaker: 'Riya', line: 'Arjun owns QA sign-off then. Meera, can you draft the release note?' },
          { speaker: 'Meera', line: 'Yes, by Thursday.' },
        ],
        minutesTitle: 'Minutes',
        summary: 'Launch set for the 14th, depending on checkout QA.',
        decision: {
          label: 'Decision:',
          text: 'Launch on the 14th',
          impact: { label: 'High impact', tone: 'o' },
          by: 'by Riya',
        },
        actionHeaders: ['Action', 'Owner', 'Due', 'Priority'],
        actions: [
          {
            action: 'QA sign-off on checkout',
            owner: 'Arjun',
            due: 'Fri',
            priority: { label: 'High', tone: 'o' },
          },
          {
            action: 'Draft release note',
            owner: 'Meera',
            due: 'Thu',
            priority: { label: 'Medium', tone: 'y' },
          },
        ],
        caption: '↑ a sample meeting to show the output format, not a screenshot',
      },
      modules: [
        {
          title: 'Workspaces',
          text: 'The creator becomes admin. Others join with 8-character invite codes. Members, meetings and pending actions at a glance.',
        },
        {
          title: 'Access control',
          text: 'Open or restricted meetings, organiser permissions, member access lists, lock icons and a request-access flow.',
        },
        {
          title: 'Minutes view',
          text: 'Impact and priority indicators, a priority distribution chart, filters by attendee and assignee, A4 PDF export with tables and page numbers.',
        },
        {
          title: 'Tasks',
          text: 'A My Tasks page with pending, in-progress and done states, priority and status filters, and an open-task count in the navbar.',
        },
        {
          title: 'Auth and profiles',
          text: 'Hashed passwords, JWT sessions valid for seven days, protected routes, profile photos resized to 200 × 200 in the browser before upload.',
        },
        {
          title: 'Interface',
          text: 'Notion-inspired, Inter and Tailwind, light and dark themes remembered in the browser, success and error toasts.',
        },
      ],
      next: [
        'Store agenda, decisions and actions as structured fields instead of one AI text block',
        'Show each person only the tasks assigned to them, and keep AI-extracted deadlines',
        "Validate AI output and show a clear message when it's malformed",
        'Notify organisers when someone requests access, and harden authorisation before a public launch',
      ],
    },
  },
  {
    slug: 'bioscan',
    status: 'published',
    name: 'BioScan+',
    windowLabel: 'bookshelf / bioscan+',
    links: pending,
    screenshots: [],
    card: {
      tagline: 'Medical reports, organised with AI.',
      blurb: 'Report upload, NLP and OpenAI-assisted analysis, structured reports and patient records.',
      cta: 'Open case study →',
    },
    cover: {
      tone: 'g',
      sticker: { label: 'AI + health', tone: 'white', rotate: 3 },
      tagline: 'Medical reports, read and organised with AI.',
      stack: ['Node.js', 'Express.js', 'MongoDB', 'OpenAI API', 'NLP'],
      note: 'AI, NLP and healthcare technology. GitHub, live demo and screenshots being added.',
    },
    study: {
      problem:
        'Lab reports are dense and hard to read. They also pile up over time with no single place to keep and find them.',
      built:
        'A healthcare platform where users upload a medical report and the system processes it with NLP and the OpenAI API to generate a structured report they can store, retrieve and manage. It also offers home blood-test booking and doctor discovery.',
      aside: {
        kind: 'pipeline',
        flow: {
          label: 'BioScan+ report pipeline',
          steps: [
            'Upload a medical report',
            'Text is processed with NLP',
            'OpenAI API assists the analysis',
            'A structured report is generated',
            'Saved to patient records',
            'Explore relevant doctors',
          ],
        },
        warning:
          "BioScan+ helps organise and explain reports. It is not a clinically validated diagnostic tool and doesn't replace a doctor.",
      },
    },
  },
  {
    slug: 'mediqueue',
    status: 'published',
    name: 'MediQueue',
    windowLabel: 'bookshelf / mediqueue',
    links: pending,
    screenshots: [],
    card: {
      tagline: 'Harmiton internship project',
      blurb: 'MERN hospital appointment platform with automatic queue and token management.',
      cta: 'Open project →',
    },
    cover: {
      tone: 'b',
      sticker: { label: 'Harmiton internship', tone: 'white', rotate: -3 },
      tagline: 'Booking and clinic queues, for patients and doctors.',
      stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
      note: 'Team project from my Harmiton Webtech internship, January to April 2026. GitHub and screenshots being added.',
    },
    study: {
      problem:
        'Clinic visits mean booking by phone and waiting in a crowded room with no idea how long it will take. Prescriptions and payments sit on paper.',
      built:
        'A MERN-stack hospital appointment platform with separate interfaces for patients, doctors and hospital staff. It digitises appointment scheduling, clinic queue visibility, prescriptions and payment status. I built frontend components and backend functionality for booking and managing appointments across roles, and implemented the automatic queue and token management.',
      aside: {
        kind: 'lanes',
        heading: 'One visit, two sides',
        lanes: [
          {
            who: 'Patient',
            steps: [
              '1 Book',
              '3 Get queue number',
              '5 Watch position',
              '7 Open prescription',
              '8 Pay in portal',
            ],
          },
          {
            who: 'Doctor',
            steps: [
              '2 Appointment joins queue',
              '4 See clinic queue',
              '6 Issue prescription',
              '9 See payment status',
            ],
          },
        ],
        note: 'Multi-user architecture with patient and doctor workflows, scheduling, queue management and prescriptions.',
      },
    },
  },
  {
    slug: 'nutritrack',
    status: 'published',
    name: 'NutriTrack',
    windowLabel: 'bookshelf / nutritrack',
    links: pending,
    screenshots: [],
    card: {
      tagline: 'Nutrition for Indian diets.',
      blurb: 'Calorie and macro tracking with 40 Indian foods, a Flask API and meal plans.',
      cta: 'Open project →',
    },
    cover: {
      tone: 'p',
      tagline: 'Calorie and nutrition tracking built around Indian food.',
      stack: ['React', 'Python Flask', 'SQLite', 'REST APIs'],
      note: 'HealthTech, full-stack. GitHub and screenshots being added.',
    },
    study: {
      problem:
        "Most calorie apps are built around foods most Indian households don't eat, and give everyone the same targets.",
      built:
        'A tracker with 40 seeded Indian foods, from roti and idli to dal and paneer, logged in 8 units and scaled from per-100 g values. A health profile with diet preference, allergies and conditions sets a personal calorie target.',
      highlights: [
        'Dashboard with a calorie ring, macro donut and 7-day chart against the goal line',
        'Water logger with an eight-glass target',
        'Two 7-day meal plans with shopping lists linked to Blinkit, Zepto, BigBasket and Amazon Fresh',
        'NutriBot: a rule-based helper with about 26 keyword-matched answers, not an LLM',
      ],
      aside: {
        kind: 'formulas',
        blocks: [
          {
            heading: 'How the target is set',
            lines: [
              'BMI = weight (kg) / height (m)²',
              'target = Mifflin-St Jeor × activity (1.2 to 1.725)',
              '  −500 to lose · +300 to gain',
              '  −100 more for PCOS/PCOD',
            ],
          },
          {
            heading: 'Flask API',
            lines: [
              'POST /api/auth/register · POST /api/auth/login',
              'GET/POST /api/profile · POST /api/calculate',
              'GET/POST /api/tracker · GET /api/dashboard',
              'GET /api/foods',
            ],
          },
        ],
        note: 'App rules for estimates, not clinical advice.',
      },
      next: [
        'Meal plans that respect vegan and eggetarian diets',
        'Use allergies and health conditions to filter foods and plans',
        'Dates in local time for Indian users',
      ],
    },
  },
  {
    slug: 'attribiq',
    status: 'draft',
    name: 'Attribiq',
    windowLabel: 'bookshelf / attribiq (draft)',
    links: pending,
    screenshots: [],
    stripNote: 'case study being written, the dashed book on the shelf',
    pageNote: 'This case study is being written. Check back soon.',
  },
];

export const findProject = (slug: string | undefined): Project | undefined =>
  projects.find((p) => p.slug === slug);

/** Previous and next project, wrapping around the ends. */
export function neighbours(slug: ProjectSlug): { prev: Project; next: Project } {
  const i = projects.findIndex((p) => p.slug === slug);
  const n = projects.length;
  const prev = projects[(i - 1 + n) % n];
  const next = projects[(i + 1) % n];
  if (!prev || !next) throw new Error(`Unknown project ${slug}`);
  return { prev, next };
}
