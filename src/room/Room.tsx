import {
  memo,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type MutableRefObject,
  type ReactNode,
  type RefObject,
} from 'react';
import { cx } from '../components/style';
import { findProject, type ProjectSlug } from '../data/projects';
import { roomCopy, roomObjects } from '../data/site';
import {
  box,
  dk,
  face,
  floor,
  NONE,
  onL,
  onR,
  P,
  SC,
  wallL,
  wallR,
  type Face,
  type Stroke,
  type Vec3,
} from './iso';
import './Room.css';

/* ---------- drawing primitives ---------- */

function Faces({ faces }: { faces: readonly Face[] }) {
  return (
    <>
      {faces.map((f, i) => (
        <polygon key={i} points={f.points} style={{ fill: f.fill }} {...f.stroke} />
      ))}
    </>
  );
}

function Line({ a, b, ...stroke }: { a: Vec3; b: Vec3 } & Stroke) {
  const [x1, y1] = P(...a);
  const [x2, y2] = P(...b);
  return <line x1={x1} y1={y1} x2={x2} y2={y2} {...stroke} />;
}

function Dot({ at, ...rest }: { at: Vec3; r: number; fill: string; stroke?: string; strokeWidth?: number }) {
  const [cx, cy] = P(...at);
  return <circle cx={cx} cy={cy} {...rest} />;
}

/* ---------- static geometry (computed once) ---------- */

const SHELL: Face[] = [
  ...box(-0.35, -0.35, 0, 0.35, 7.35, 5.5, 'var(--wall)'),
  ...box(0, -0.35, 0, 9, 0.35, 5.5, 'var(--wall)'),
  wallR(0, 9, 0, 0.22, 'var(--wood)'),
  wallL(0, 7, 0, 0.22, 'var(--wood)'),
  face(
    [
      [-0.35, 7, 0],
      [9, 7, 0],
      [9, 7, -0.45],
      [-0.35, 7, -0.45],
    ],
    dk('var(--floor)', 72),
  ),
  face(
    [
      [9, -0.35, 0],
      [9, 7, 0],
      [9, 7, -0.45],
      [9, -0.35, -0.45],
    ],
    dk('var(--floor)', 58),
  ),
  floor(0, 9, 0, 7, 'var(--floor)'),
];
const PLANKS = [1, 2, 3, 4, 5, 6];
const RUG: Face[] = [
  floor(2.3, 7.7, 2.1, 5.4, 'color-mix(in srgb,var(--b) 55%,var(--floor))'),
  floor(2.6, 7.4, 2.4, 5.1, 'none', {
    stroke: '#fff',
    strokeOpacity: 0.6,
    strokeWidth: 2,
    strokeDasharray: '6 6',
  }),
  face(
    [
      [1.5, 0.4, 0.02],
      [3.4, 0.4, 0.02],
      [4.2, 3.6, 0.02],
      [2.3, 3.6, 0.02],
    ],
    'var(--beam)',
    NONE,
  ),
];
const WINDOW: Face[] = [
  wallR(1.1, 3.1, 2.2, 4.6, 'var(--paper)'),
  wallR(1.22, 2.98, 2.32, 4.48, 'var(--sky)', NONE),
];
const SILL = box(1, 0, 2.1, 2.2, 0.3, 0.1, 'var(--paper)');

const PANEL: Stroke = { stroke: '#111', strokeOpacity: 0.25, strokeWidth: 2.5 };
const DOOR: Face[] = [
  wallL(4.55, 6.25, 0, 3.85, 'var(--wood)'),
  wallL(4.7, 6.1, 0, 3.7, '#ff6a3d'),
  wallL(4.9, 5.9, 2.0, 3.4, 'none', PANEL, 0.03),
  wallL(4.9, 5.9, 0.35, 1.75, 'none', PANEL, 0.03),
];
const DOORMAT = floor(0.15, 1.3, 4.75, 6.05, '#ffd84d');

const PINBOARD: Face[] = [
  wallR(7.25, 8.85, 2.25, 4.25, 'var(--wood)'),
  wallR(7.35, 8.75, 2.35, 4.15, 'var(--cork)', NONE),
];

const SHELF_BACK: Face[] = [
  face(
    [
      [0.03, 1.2, 0],
      [0.03, 3.6, 0],
      [0.03, 3.6, 4.6],
      [0.03, 1.2, 4.6],
    ],
    'var(--wood2)',
  ),
  ...box(0, 1.2, 0, 1.1, 0.12, 4.45, 'var(--wood)'),
  ...box(0, 1.32, 0, 1.1, 2.16, 0.3, 'var(--wood)'),
];
const POT = box(0.3, 2.85, 0.3, 0.55, 0.45, 0.35, '#fbfaf6');
const BOARD_1 = box(0, 1.32, 1.75, 1.1, 2.16, 0.12, 'var(--wood)');
const ORANGE_BOX = box(0.25, 2.85, 1.87, 0.7, 0.6, 0.45, '#ff6a3d');
const BOARD_2 = box(0, 1.32, 3.2, 1.1, 2.16, 0.12, 'var(--wood)');
const SHELF_TOP: Face[] = [
  ...box(0.25, 1.5, 3.32, 0.6, 0.75, 0.5, '#7fb0ff'),
  ...box(0.3, 2.55, 3.32, 0.5, 0.5, 0.75, '#fbfaf6'),
  ...box(0, 3.48, 0, 1.1, 0.12, 4.45, 'var(--wood)'),
  ...box(0, 1.2, 4.45, 1.1, 2.4, 0.15, 'var(--wood)'),
];

interface BookSpec {
  slug: ProjectSlug;
  x: number;
  y: number;
  z: number;
  d: number;
  h: number;
  colour: string;
  text: string;
}
const BOOK_W = 0.85;
const BOOKS: BookSpec[] = [
  { slug: 'luma', x: 0.2, y: 1.4, z: 0.3, d: 0.42, h: 1.25, colour: '#ffd84d', text: '#111' },
  { slug: 'minuteflow', x: 0.2, y: 1.84, z: 0.3, d: 0.42, h: 1.2, colour: '#26262b', text: '#fbfaf6' },
  { slug: 'bioscan', x: 0.2, y: 2.28, z: 0.3, d: 0.4, h: 1.15, colour: '#86e3a8', text: '#111' },
  { slug: 'mediqueue', x: 0.2, y: 1.4, z: 1.87, d: 0.4, h: 1.15, colour: '#7fb0ff', text: '#111' },
  { slug: 'nutritrack', x: 0.2, y: 1.82, z: 1.87, d: 0.4, h: 1.1, colour: '#ff9ccf', text: '#111' },
];
const bookFaces = (b: BookSpec) => box(b.x, b.y, b.z, BOOK_W, b.d, b.h, b.colour);
/** The Attribiq book is only a dashed outline: its case study is being written. */
const DRAFT_SLUG: ProjectSlug = 'attribiq';
const DRAFT_BOOK = face(
  [
    [1.0, 2.24, 1.87],
    [1.0, 2.62, 1.87],
    [1.0, 2.62, 2.9],
    [1.0, 2.24, 2.9],
  ],
  'rgba(255,255,255,.08)',
  { stroke: '#fbfaf6', strokeWidth: 1.6, strokeDasharray: '5 4' },
);
const projectName = (slug: ProjectSlug) => findProject(slug)?.name ?? slug;

const DESK_BACK: Face[] = [
  ...box(3.6, 0.1, 0, 0.15, 0.15, 1.75, 'var(--wood2)'),
  ...box(6.0, 0.1, 0, 0.95, 1.4, 1.75, 'var(--wood2)'),
];
const HANDLE: Stroke = { stroke: '#fbfaf6', strokeWidth: 3, strokeLinecap: 'round', opacity: 0.8 };
const DESK_FRONT: Face[] = [
  ...box(3.6, 1.35, 0, 0.15, 0.15, 1.75, 'var(--wood2)'),
  ...box(3.45, 0, 1.75, 3.65, 1.6, 0.17, 'var(--wood)'),
];

const COMPUTER: Face[] = [
  ...box(4.75, 0.2, 1.92, 0.7, 0.45, 0.05, '#2a2a30'),
  ...box(5.03, 0.25, 1.97, 0.14, 0.14, 0.4, '#2a2a30'),
  ...box(4.2, 0.15, 2.3, 1.8, 0.14, 1.18, '#1b1b20'),
  face(
    [
      [4.3, 0.3, 2.4],
      [5.9, 0.3, 2.4],
      [5.9, 0.3, 3.38],
      [4.3, 0.3, 3.38],
    ],
    'var(--screen)',
    NONE,
  ),
];
const KEYBOARD = box(4.45, 0.75, 1.92, 1.2, 0.38, 0.05, '#2a2a30');

const DESK_ITEMS: Face[] = [
  ...box(6.1, 0.5, 1.92, 0.62, 0.48, 0.08, '#7fb0ff'),
  ...box(6.14, 0.53, 2.0, 0.55, 0.42, 0.07, '#ff6a3d'),
  ...box(6.8, 0.62, 1.92, 0.24, 0.24, 0.32, '#ffd84d'),
];

const CHAIR_AND_POT: Face[] = [
  ...box(4.65, 2.05, 0, 0.8, 0.8, 0.1, '#2a2a30'),
  ...box(5, 2.4, 0.1, 0.1, 0.1, 0.9, '#2a2a30'),
  ...box(4.55, 2, 1, 1, 0.85, 0.16, '#1d1d22'),
  ...box(4.55, 2.78, 1.16, 1, 0.14, 1.15, '#1d1d22'),
  ...box(8.15, 1.75, 0, 0.55, 0.55, 0.55, '#fbfaf6'),
];

/** Hotspot positions and colours, in room-object order. */
const HOTSPOTS: { at: Vec3; colour: string }[] = [
  { at: [0, 5.4, 4.35], colour: '#ff6a3d' },
  { at: [0.55, 2.4, 5.0], colour: '#ffd84d' },
  { at: [5.1, 0.2, 3.85], colour: '#7fb0ff' },
  { at: [6.45, 0.75, 2.55], colour: '#86e3a8' },
  { at: [8.05, 0, 4.7], colour: '#ff9ccf' },
];

/* ---------- interactive pieces ---------- */

const isActivate = (e: KeyboardEvent) => e.key === 'Enter' || e.key === ' ';

interface ObjProps {
  index: number;
  glow: boolean;
  onOpen: (i: number) => void;
  children: ReactNode;
}

/** A room object: focusable button that opens its page. */
function Obj({ index, glow, onOpen, children }: ObjProps) {
  return (
    <g
      className={cx('obj', glow && 'near')}
      tabIndex={0}
      role="button"
      aria-label={roomObjects[index]?.label}
      onClick={() => onOpen(index)}
      onKeyDown={(e) => {
        if (isActivate(e)) {
          e.preventDefault();
          e.stopPropagation();
          onOpen(index);
        }
      }}
    >
      {children}
    </g>
  );
}

function BookSpine({ b, lifted }: { b: BookSpec; lifted: boolean }) {
  return (
    <g className={cx('book', lifted && 'lift')}>
      <Faces faces={bookFaces(b)} />
      <g transform={onL(b.x + BOOK_W, b.y + b.d, b.z + b.h)}>
        <text
          transform={`translate(${((b.d * SC) / 2 + 4).toFixed(1)} ${(b.h * SC - 7).toFixed(1)}) rotate(-90)`}
          fontFamily="Inter,sans-serif"
          fontSize="11"
          fontWeight="700"
          fill={b.text}
        >
          {projectName(b.slug)}
        </text>
      </g>
    </g>
  );
}

function DraftSpine({ lifted }: { lifted: boolean }) {
  return (
    <g className={cx('book', lifted && 'lift')}>
      <Faces faces={[DRAFT_BOOK]} />
      <g transform={onL(1.0, 2.62, 2.9)}>
        <text
          transform="translate(25 51) rotate(-90)"
          fontFamily="Inter,sans-serif"
          fontSize="11"
          fontWeight="700"
          fill="#fbfaf6"
        >
          {projectName(DRAFT_SLUG)}
        </text>
      </g>
    </g>
  );
}

const transparent = (faces: Face[]): Face[] =>
  faces.map((f) => ({ ...f, fill: 'transparent', stroke: NONE }));
const BOOK_TARGETS: { slug: ProjectSlug; faces: Face[]; label: string }[] = [
  ...BOOKS.map((b) => ({ slug: b.slug, faces: transparent(bookFaces(b)), label: projectName(b.slug) })),
  {
    slug: DRAFT_SLUG,
    faces: transparent([DRAFT_BOOK]),
    label: projectName(DRAFT_SLUG) + roomCopy.draftBookSuffix,
  },
];

/* ---------- the room ---------- */

/**
 * The drawing spans x 23.5–833.4, y 2.4–803.2 in room coordinates. The viewBox
 * adds the same 28-unit margin on every side so the room sits centred in its box.
 * Keep .scene's aspect-ratio in Room.css in step with the width/height here.
 */
const VIEWBOX = '-4.5 -25.6 866 857';

export interface RoomProps {
  /** Object the avatar is standing at, or -1. */
  near: number;
  onOpen: (i: number) => void;
  onBook: (slug: ProjectSlug) => void;
  hotspotRefs: MutableRefObject<(SVGGElement | null)[]>;
  avatarRef: RefObject<SVGGElement>;
  avatarFaceRef: RefObject<SVGGElement>;
}

/**
 * The isometric room. Book buttons are drawn as transparent targets right
 * after the bookshelf (same paint order) rather than inside it, so they are
 * not buttons nested in a button.
 */
export const Room = memo(function Room({
  near,
  onOpen,
  onBook,
  hotspotRefs,
  avatarRef,
  avatarFaceRef,
}: RoomProps) {
  const [hoverBook, setHoverBook] = useState<ProjectSlug | null>(null);
  const [focusBook, setFocusBook] = useState<ProjectSlug | null>(null);
  const lifted = (slug: ProjectSlug) => hoverBook === slug || focusBook === slug;
  // Hovering a book also lit the shelf in the prototype (the book was inside it).
  const glow = (i: number) => near === i || (i === 1 && hoverBook !== null);

  const onBookFocus = (slug: ProjectSlug) => (e: FocusEvent<SVGGElement>) =>
    setFocusBook(e.currentTarget.matches(':focus-visible') ? slug : null);

  return (
    <svg viewBox={VIEWBOX} role="group" aria-label={roomCopy.roomLabel}>
      {/* shell */}
      <Faces faces={SHELL} />
      {PLANKS.map((y) => (
        <Line
          key={y}
          a={[0, y, 0.01]}
          b={[9, y, 0.01]}
          stroke="var(--wood2)"
          strokeOpacity={0.3}
          strokeWidth={1.5}
        />
      ))}
      <Faces faces={RUG} />

      {/* window */}
      <Faces faces={WINDOW} />
      <Dot at={[2.55, 0.03, 4.0]} r={13} fill="#ffd84d" />
      <Line a={[2.1, 0.03, 2.32]} b={[2.1, 0.03, 4.48]} stroke="var(--paper)" strokeWidth={5} />
      <Line a={[1.22, 0.03, 3.4]} b={[2.98, 0.03, 3.4]} stroke="var(--paper)" strokeWidth={5} />
      <Faces faces={SILL} />

      {/* door: contact */}
      <Obj index={0} glow={glow(0)} onOpen={onOpen}>
        <Faces faces={DOOR} />
        <Dot at={[0.04, 4.95, 1.85]} r={6} fill="#fbfaf6" stroke="#111" strokeWidth={1.5} />
        <g transform={onL(0.04, 6.0, 3.1)}>
          <rect x="6" y="0" width="66" height="22" rx="4" fill="#ffd84d" stroke="#111" strokeWidth="1.5" />
          <text
            x="39"
            y="15.5"
            textAnchor="middle"
            fontFamily="Inter,sans-serif"
            fontSize="12"
            fontWeight="700"
            fill="#111"
          >
            {roomCopy.doorSign}
          </text>
        </g>
        <Faces faces={[DOORMAT]} />
      </Obj>

      {/* pinboard: education */}
      <Obj index={4} glow={glow(4)} onOpen={onOpen}>
        <Faces faces={PINBOARD} />
        <g transform={onR(7.35, 0.03, 4.15)}>
          <rect x="6" y="7" width="30" height="24" fill="#ff9ccf" />
          <rect x="10" y="13" width="20" height="3" fill="#111" opacity=".5" />
          <rect x="10" y="20" width="15" height="3" fill="#111" opacity=".3" />
          <rect x="41" y="5" width="32" height="28" fill="#fbfaf6" />
          <polyline
            points="44,20 49,28 54,18 60,11 65,14 70,11"
            fill="none"
            stroke="#ff6a3d"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="6" y="40" width="34" height="27" fill="#ffd84d" />
          <text x="23" y="59" textAnchor="middle" fontFamily="Anton,sans-serif" fontSize="13" fill="#111">
            {roomCopy.pinboardNote}
          </text>
          <rect x="46" y="40" width="27" height="33" fill="#fbfaf6" />
          <rect x="49" y="43" width="21" height="18" fill="#86e3a8" />
          <circle cx="21" cy="8" r="2.6" fill="#ff6a3d" />
          <circle cx="57" cy="6" r="2.6" fill="#ff6a3d" />
          <circle cx="23" cy="41" r="2.6" fill="#ff6a3d" />
          <circle cx="59" cy="41" r="2.6" fill="#ff6a3d" />
        </g>
      </Obj>

      {/* bookshelf: projects */}
      <Obj index={1} glow={glow(1)} onOpen={onOpen}>
        <Faces faces={SHELF_BACK} />
        {BOOKS.slice(0, 3).map((b) => (
          <BookSpine key={b.slug} b={b} lifted={lifted(b.slug)} />
        ))}
        <Faces faces={POT} />
        <path
          transform={`translate(${P(0.58, 3.08, 0.65).join(' ')})`}
          d="M0 0c-6-22 4-34 18-40c-2 16-6 30-18 40zM0 0c2-18-6-28-18-32c0 14 6 26 18 32z"
          fill="#3fae6a"
        />
        <Faces faces={BOARD_1} />
        {BOOKS.slice(3).map((b) => (
          <BookSpine key={b.slug} b={b} lifted={lifted(b.slug)} />
        ))}
        <DraftSpine lifted={lifted(DRAFT_SLUG)} />
        <Faces faces={ORANGE_BOX} />
        <Faces faces={BOARD_2} />
        <Faces faces={SHELF_TOP} />
      </Obj>

      {/* book buttons: open their project directly */}
      <g>
        {BOOK_TARGETS.map((t) => (
          <g
            key={t.slug}
            className="bookhit"
            tabIndex={0}
            role="button"
            aria-label={t.label}
            onClick={() => onBook(t.slug)}
            onKeyDown={(e) => {
              if (isActivate(e)) {
                e.preventDefault();
                e.stopPropagation();
                onBook(t.slug);
              }
            }}
            onPointerEnter={() => setHoverBook(t.slug)}
            onPointerLeave={() => setHoverBook((s) => (s === t.slug ? null : s))}
            onFocus={onBookFocus(t.slug)}
            onBlur={() => setFocusBook((s) => (s === t.slug ? null : s))}
          >
            <Faces faces={t.faces} />
          </g>
        ))}
      </g>

      {/* desk */}
      <Faces faces={DESK_BACK} />
      <Line a={[6.3, 1.5, 1.3]} b={[6.65, 1.5, 1.3]} {...HANDLE} />
      <Line a={[6.3, 1.5, 0.6]} b={[6.65, 1.5, 0.6]} {...HANDLE} />
      <Faces faces={DESK_FRONT} />

      {/* computer: experience */}
      <Obj index={2} glow={glow(2)} onOpen={onOpen}>
        <Faces faces={COMPUTER} />
        <g transform={onR(4.3, 0.3, 3.38)}>
          <circle cx="6" cy="6" r="2.2" fill="#ff5f57" />
          <circle cx="12.5" cy="6" r="2.2" fill="#febc2e" />
          <circle cx="19" cy="6" r="2.2" fill="#28c840" />
          <rect x="6" y="14" width="34" height="6" rx="2" fill="#ffd84d" />
          <rect x="6" y="25" width="62" height="4" rx="2" fill="#7fb0ff" />
          <rect x="12" y="33" width="50" height="4" rx="2" fill="#ff9ccf" />
          <rect x="6" y="41" width="40" height="4" rx="2" fill="#86e3a8" />
        </g>
        <Faces faces={KEYBOARD} />
      </Obj>

      {/* desk items: about */}
      <Obj index={3} glow={glow(3)} onOpen={onOpen}>
        <Faces faces={DESK_ITEMS} />
      </Obj>

      {/* chair, plant */}
      <Faces faces={CHAIR_AND_POT} />
      <path
        transform={`translate(${P(8.42, 2.02, 0.55).join(' ')})`}
        d="M0 0c-16-26-6-52 8-62c4 22 0 44-8 62zM0 0c-4-22-22-34-38-34c6 18 20 30 38 34zM0 0c8-18 26-24 36-22c-6 14-20 22-36 22z"
        fill="#3fae6a"
        stroke="#141414"
        strokeOpacity=".4"
      />

      {/* hotspots (decorative duplicates of the tags) */}
      {HOTSPOTS.map((h, i) => {
        const [x, y] = P(...h.at);
        return (
          <g
            key={i}
            className="hs"
            aria-hidden="true"
            ref={(el) => {
              hotspotRefs.current[i] = el;
            }}
            onClick={() => onOpen(i)}
          >
            <circle className="ring" cx={x} cy={y} r="9" fill={h.colour} />
            <circle cx={x} cy={y} r="9" fill={h.colour} stroke="#111" strokeWidth="2" />
            <path
              d={`M${x - 4} ${y}h8M${x} ${y - 4}v8`}
              stroke="#111"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>
        );
      })}

      {/* avatar */}
      <g className="av" ref={avatarRef}>
        <ellipse cx="0" cy="2" rx="22" ry="6" fill="#000" opacity=".2" />
        <g ref={avatarFaceRef}>
          <g className="bob" transform="scale(.74)">
            <rect x="-13" y="-48" width="11" height="48" rx="5" fill="#1d1e36" />
            <rect x="2" y="-48" width="11" height="48" rx="5" fill="#1d1e36" />
            <rect
              x="-20"
              y="-104"
              width="40"
              height="62"
              rx="16"
              fill="#ff9ccf"
              stroke="#111"
              strokeWidth="1.5"
            />
            <rect x="4" y="-96" width="10" height="44" rx="5" fill="#f27fb8" />
            <circle cx="0" cy="-122" r="18" fill="#c58b68" />
            <path d="M-18 -120a18 18 0 0 1 34-10q-12-2-20 6q-6 8-14 4z" fill="#1d1e36" />
            <circle cx="-15" cy="-134" r="9" fill="#1d1e36" />
            <circle cx="9" cy="-121" r="2" fill="#1d1e36" />
          </g>
        </g>
      </g>
    </svg>
  );
});
