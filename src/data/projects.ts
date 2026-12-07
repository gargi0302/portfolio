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
  /** Big yellow line under the name (Luma). */
  kicker?: string;
  /** Plain line under the kicker (Luma). */
  subline?: string;
  tagline: string;
  /** Paragraph above the stack chips (Luma). */
  summary?: string;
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
  text?: string;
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

export type ArchitectureAside = Extract<CaseAside, { kind: 'architecture' }>;

export interface CaseStudy {
  layout?: undefined;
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

/** The small white card at the bottom of a pillar. Example content is always labelled. */
export type PillarMini =
  | { kind: 'roadmap'; label: string; goal: string; levels: string[] }
  | { kind: 'pills'; label: string; items: string[] }
  | {
      kind: 'capture';
      label: string;
      example: string;
      draft: string[];
      confirm: string;
      more: string[];
    };

/** The story-style case study (Luma). Sections render in this order. */
export interface StoryStudy {
  layout: 'story';
  apps: {
    title: string;
    /** Accessible name for the crossed-out stickers. */
    replacedLabel: string;
    replaced: string[];
    windowLabel: string;
    /** Accessible name for the module tiles. */
    tilesLabel: string;
    tiles: { name: string; sticker?: string }[];
  };
  spotlight: {
    title: string;
    intro: string;
    figure: { value: string; text: string };
    byHand: { title: string; groups: { name: string; fields: string[] }[] };
    or: string;
    byPrompt: { title: string; label: string; prompt: string };
    result: { title: string; fields: string[]; note: string };
    everyTitle: string;
    every: string[];
    note: string;
  };
  pillars: { title: string; tone: Tone; text: string; mini: PillarMini }[];
  figures: { value: string; text: string; tone: Tone }[];
  modules: { title: string; items: { title: string; text: string }[] };
  band: { title: string; text: string; chips: string[] };
  hood: { title: string; decisions: { title: string; text: string }[]; architecture: ArchitectureAside };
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
  study: CaseStudy | StoryStudy;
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
      tagline: 'Your Life OS.',
      blurb:
        'One workspace for planning, habits, fitness, money, learning and content, with a custom tracker builder (31 field types) and AI shortcuts.',
      chips: ['React', 'Express', 'MongoDB', 'OpenAI API', 'Custom trackers'],
      wide: true,
      cta: 'Open case study →',
    },
    cover: {
      tone: 'dark',
      sticker: { label: 'Flagship', tone: 'y', rotate: 4 },
      kicker: 'Your Life OS.',
      subline: 'A personal operating system for everyday life.',
      tagline: 'Grow with intention.',
      summary:
        "Stop juggling a to-do app, a calorie app, a Pomodoro timer and a habit tracker. Luma puts your whole life in one place: plan where you're going, track everything on the way, build your own trackers, and let AI handle the busywork.",
      stack: [
        'React',
        'Vite',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Tailwind CSS',
        'OpenAI API',
        'Semantic search (RAG)',
        'PWA',
        'Vercel',
        'Render',
      ],
      note: 'GitHub link coming soon.',
    },
    study: {
      layout: 'story',
      apps: {
        title: 'Eight apps… one Life OS',
        replacedLabel: 'Apps Luma replaces',
        replaced: [
          'To-do list',
          'Calorie counter',
          'Pomodoro timer',
          'Habit tracker',
          'Expense app',
          'Workout log',
          'Journal',
          'Goal planner',
        ],
        windowLabel: 'luma',
        tilesLabel: 'Modules in Luma',
        tiles: [
          { name: 'Dashboard' },
          { name: 'Goals & roadmaps' },
          { name: 'Time blocks' },
          { name: 'To-dos' },
          { name: 'Calendar' },
          { name: 'Habits' },
          { name: 'Custom trackers', sticker: 'build your own' },
          { name: 'Nutrition & meals' },
          { name: 'Workouts' },
          { name: 'Expenses' },
          { name: 'Study & focus' },
          { name: 'LeetCode' },
          { name: 'Content planner' },
          { name: 'Brain dump' },
          { name: 'Cycle (private)' },
        ],
      },
      spotlight: {
        title: 'Build any tracker you want',
        intro:
          "Luma doesn't box you into its built-in categories. If the tracker you need doesn't exist, you make it, by adding fields yourself or by describing it in a prompt. AI drafts it, you review it, then save.",
        figure: { value: '31', text: 'field types' },
        byHand: {
          title: 'By hand',
          groups: [
            { name: 'Basics', fields: ['Text', 'Number', 'Currency', 'Percentage'] },
            { name: 'Time & progress', fields: ['Duration', 'Progress', 'Rating', 'Yes/No', 'Date & time'] },
            { name: 'Choices', fields: ['Dropdown', 'Tags'] },
            { name: 'Contact', fields: ['Email', 'Phone', 'Website', 'Location'] },
            { name: 'Fun', fields: ['Colour', 'Emoji'] },
            { name: 'Rich', fields: ['Markdown', 'Auto-number'] },
            { name: 'Power', fields: ['Formulas', 'Relations', 'Lookups', 'Rollups'] },
          ],
        },
        or: 'or',
        byPrompt: {
          title: 'By prompt',
          label: 'Example prompt',
          prompt: 'Track the books I read: title, author, pages, rating',
        },
        result: {
          title: 'Your tracker',
          fields: ['Title · Text', 'Author · Text', 'Pages · Number', 'Rating · Rating'],
          note: 'Review the AI draft, then save.',
        },
        everyTitle: 'Every tracker gets',
        every: [
          '6 views (list, table, board, journal, cards, compact)',
          'Saved filtered views',
          'Search across trackers',
          'Charts & custom widgets',
          'CSV import & export',
          'Bulk editing',
          'Archive & restore',
          'Automations from field values',
          'Pin & hide',
          'Share templates with friends',
        ],
        note: 'Under the hood: user-defined fields drive the data model, the forms and the views.',
      },
      pillars: [
        {
          title: 'Plan your life',
          tone: 'y',
          text: 'Turn a big goal into a roadmap: milestones, sub-steps, weekly actions and monthly targets. Then plan the day with time blocks, to-dos, an urgent/important matrix and a calendar.',
          mini: {
            kind: 'roadmap',
            label: 'Example roadmap',
            goal: 'Run a half marathon',
            levels: ['Milestones', 'Sub-steps', 'Weekly actions', 'Monthly targets'],
          },
        },
        {
          title: 'Track everyday life',
          tone: 'p',
          text: 'Habits and streaks, nutrition and macros, meal plans with recipes and shopping lists, workouts, expenses and income, study sessions, LeetCode and private cycle tracking, all built in.',
          mini: {
            kind: 'pills',
            label: 'All built in',
            items: [
              'Habits',
              'Nutrition',
              'Meal plans',
              'Workouts',
              'Expenses',
              'Study',
              'LeetCode',
              'Cycle (private)',
            ],
          },
        },
        {
          title: 'AI shortcuts',
          tone: 'g',
          text: "Type it like you'd text a friend and Luma drafts the entry. AI also drafts goal roadmaps, meal and workout plans, content ideas and new trackers, and gives spending insights. Powered by the OpenAI API.",
          mini: {
            kind: 'capture',
            label: 'Examples. AI drafts, you confirm.',
            example: 'Spent ₹250 on lunch.',
            draft: ['Expense', '₹250', 'Lunch'],
            confirm: 'Confirm',
            more: ['Add a meeting tomorrow at 3 PM', 'I completed a 45-minute workout'],
          },
        },
      ],
      figures: [
        { value: '31', text: 'field types', tone: 'y' },
        { value: '6', text: 'tracker views', tone: 'p' },
        { value: '14', text: 'achievement badges', tone: 'g' },
        { value: '12', text: 'ambient focus scenes', tone: 'b' },
        { value: '11', text: 'currencies (INR default)', tone: 'o' },
      ],
      modules: {
        title: 'Everything inside',
        items: [
          {
            title: 'Plan',
            text: 'Goals with roadmaps and milestones, time blocks with streaks, dated to-dos you can carry forward, calendar with recurring events and push reminders.',
          },
          {
            title: 'Track',
            text: 'Habits with 7-day progress, nutrition and macro targets, recipes and shopping lists, strength and cardio workouts, expenses with recurring and one-tap repeat entries.',
          },
          {
            title: 'Learn and focus',
            text: 'Study sessions by subject, Pomodoro, stopwatch and countdown with a flip clock, picture-in-picture mini player and live session sharing, a LeetCode catalogue.',
          },
          {
            title: 'Reflect',
            text: 'A private brain-dump diary with page-flip design, weekly reviews and 30-day analytics.',
          },
          {
            title: 'Create',
            text: 'Content planner from Idea → Scripting → Filming → Editing → Scheduled → Published, on a board, calendar or list.',
          },
          {
            title: 'Together',
            text: 'Friends by email, selective sharing, XP and levels, streak recovery, a friend leaderboard.',
          },
        ],
      },
      band: {
        title: 'Built to be returned to',
        text: 'Notifications that nudge without nagging.',
        chips: [
          'Push on mobile and desktop',
          '9 AM ready-to-log reminder',
          '9 PM daily digest',
          'Streak-saving reminders',
          'Sunday progress nudge',
          'Monday weekly recap',
          'Monthly recap',
          'In-app inbox',
        ],
      },
      hood: {
        title: 'Under the hood',
        decisions: [
          { title: 'AI writes drafts, never records', text: "Every AI output waits for the user's review." },
          {
            title: 'A custom tracker engine',
            text: 'User-defined fields drive a flexible data model, plus configurable forms and views.',
          },
          {
            title: 'Search as its own service',
            text: 'A separate semantic-search (RAG) service lets people search tracker entries in plain language.',
          },
          {
            title: 'Many modules, still personal',
            text: 'An onboarding quiz picks your modules, and the sidebar and dashboard can be reordered and hidden.',
          },
          {
            title: 'Guard rails',
            text: 'Rate limits on sign-in and AI, plus an owner-only admin panel with audit logs.',
          },
        ],
        architecture: {
          kind: 'architecture',
          label: 'Luma architecture',
          top: {
            title: 'Client',
            text: 'React + Vite + Tailwind, installable PWA with offline app shell, on Vercel',
          },
          link: '↕ REST API and push notifications',
          middle: { title: 'API', text: 'Express on Render' },
          fan: '↙ ↓ ↘',
          row: [
            { title: 'MongoDB' },
            { title: 'OpenAI API', hot: true },
            { title: 'Semantic search service' },
          ],
        },
      },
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
