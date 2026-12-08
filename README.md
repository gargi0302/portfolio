# Gargi Joshi — portfolio

A personal desktop of app windows. The home page is an isometric room: walk the avatar with
<kbd>A</kbd>/<kbd>D</kbd> and press <kbd>E</kbd> to open an object, or click anything.

Vite + React 18 + TypeScript, React Router v6, plain CSS, self-hosted fonts. No UI, animation or icon
libraries: the room is hand-written SVG. `reference.html` is the approved prototype and the visual source of
truth.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/ at http://localhost:4173
npm run lint       # ESLint
npm run format     # Prettier
```

## Editing content

All copy lives in `src/data`. Pages only render it, so you never need to touch a component to change text.

| File                     | What's in it                                                                                      |
| ------------------------ | ------------------------------------------------------------------------------------------------- |
| `src/data/profile.ts`    | Name, tagline, home stickers, email, LinkedIn, phone, location, GitHub, résumé, Contact page copy |
| `src/data/projects.ts`   | The six projects, in shelf and pager order: card, cover, case study sections, links               |
| `src/data/experience.ts` | Experience page header and the internship cards                                                   |
| `src/data/skills.ts`     | The "Built with" table and coursework chips                                                       |
| `src/data/education.ts`  | Degree, SGPA list, BloomBox, academics                                                            |
| `src/data/about.ts`      | About page: photo, intro paragraph, what I'm looking for                                          |
| `src/data/site.ts`       | Logo text, dock items, room objects and tags, room window label and key hints                     |

### A case study

Each published project in `projects.ts` has a `study` with `problem`, `built`, optional `flow` (numbered
steps), `highlights` (bullets), `figures`, `modules`, `decisions` and `next`, plus one `aside` for the
right-hand column. The aside has five kinds: `architecture`, `sample`, `pipeline`, `lanes` and `formulas`.
Leave out any optional section and it won't render. Luma instead uses `layout: 'story'` (`StoryStudy` in
`projects.ts`, rendered by `src/pages/StoryStudy.tsx`): apps it replaces, the custom tracker spotlight,
pillars, figures, modules, the notifications band and "Under the hood". Order in the `projects` array is the order on the shelf
and in the Prev / Next pager, which wraps around.

To publish Attribiq, change its entry from `status: 'draft'` to `status: 'published'` and give it a `card`,
`cover` and `study` like the others. It then appears in the grid instead of the dashed strip.

### Things that are "being added"

These are wired up and waiting for a value:

- **Résumé**: put the PDF at `public/resume.pdf` and set `resume: '/resume.pdf'` in `profile.ts`. A Résumé
  row appears on Contact.
- **Project links**: set `links.github` / `links.demo` on a project. They show next to the cover note. Also
  update the cover `note` text, which currently says the links are being added.
- **Photo**: `public/gargi.jpg`, set as `photo.src` in `about.ts`. Replace the file to change it; it fills the polaroid.
- **Project screenshots**: add paths to a project's `screenshots` array. They aren't rendered yet: the
  gallery's design still needs to be agreed.

Keep the honesty labels when editing: the MinuteFlow sample is "not a screenshot", NutriBot is "rule-based,
not an LLM", BioScan+ is "not a clinically validated diagnostic tool" and NutriTrack figures are "estimates,
not clinical advice".

## Theme

Light or dark follows the visitor's system setting until they press the sun/moon button in the navbar
(`src/components/ThemeToggle.tsx`). Their choice is saved in `localStorage` under `theme` and applied by a
small script in `index.html` before the page paints, by setting `data-theme` on `<html>`. All colours are
tokens in `src/styles/tokens.css`.

## How it's built

```
src/
  data/        content (see above)
  room/        iso.ts (projection + shapes), Room.tsx (the SVG), useWalker.ts (movement), RoomTags.tsx
  components/  Window, Sticker, Chip, Button, DockNav, Pager, Flow, ProjectCover
  pages/       one per route; every page except Home is lazy-loaded
  styles/      tokens.css, global.css, fonts.css
```

Routes: `/`, `/projects`, `/projects/:slug`, `/experience`, `/about`, `/education`, `/contact`. Unknown URLs
redirect to `/`. The avatar's position is kept in memory (`room/walkerStore.ts`), so it stays where it was
when you come back to the room.

### Day and night

The view out of the room's window follows the visitor's clock: the sun rises at 6:00, crosses the glass and
sets at 18:30, the sky turns orange around sunset, then the moon and stars come out and the room dims a little.
The times and sky colours are in `src/room/skyClock.ts`; the drawing is `src/room/Sky.tsx`.

### Loading screen

The loading screen is plain HTML and CSS at the top of `index.html`, so it appears before any JavaScript
loads. `src/loader.ts` fades it out once the app has mounted and the fonts are ready, after at least 0.9
seconds. Change its text in `index.html` and the minimum time in `src/loader.ts`.

## Checks

These need the preview server running (`npm run build && npm run preview`):

```bash
npm run smoke      # room behaviour: walking, near detection, E, book and button clicks, tags, copy buttons
npm run compare    # screenshots of reference.html vs the app at 1280/720/390, light and dark -> compare/index.html
npm run overflow   # no sideways scrolling at 360 and 720 px
node scripts/lh.mjs http://localhost:4173/ 3   # Lighthouse mobile; CPU=1 on slow machines
```

`npm run compare` loads the prototype's Google Fonts, so it needs internet access.

## Deploy (Vercel)

`vercel.json` sets the build (`npm run build` → `dist`), rewrites every path to `index.html` so deep links
like `/projects/luma` work on refresh, and caches the hashed files in `/assets` forever.

1. Push the repo to GitHub.
2. In Vercel: **Add New → Project**, import the repo, keep the detected settings, deploy.

Or from the terminal: `npx vercel` (preview) and `npx vercel --prod`.
