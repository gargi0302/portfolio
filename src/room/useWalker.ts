import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ProjectSlug } from '../data/projects';
import { roomObjects } from '../data/site';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { nearestObject, P, PATH_LENGTH, pathPoint, STOPS } from './iso';
import { walker } from './walkerStore';

/** Walking speed with A/D, and the auto-walk speed when you click an object, in path units per second.
    Lower = slower. (The prototype used 3.2 and 9.) */
const KEY_SPEED = 2;
const AUTO_SPEED = 4.5;
/** Longest frame step, so a background tab doesn't teleport the avatar. */
const MAX_DT = 0.05;

interface EngineBindings {
  avatar: SVGGElement | null;
  avatarFace: SVGGElement | null;
  onNear: (n: number) => void;
  reduce: boolean;
}

/** The walk loop as a plain closure: no React state, updates the SVG directly. */
function createEngine() {
  const hooks: EngineBindings = { avatar: null, avatarFace: null, onNear: () => {}, reduce: false };
  const keys = new Set<'L' | 'R'>();
  let target: number | null = null;
  let onArrive: (() => void) | null = null;
  let raf = 0;
  let last = 0;
  let near = nearestObject(walker.d);
  let active = true;

  const place = () => {
    const [px, py] = pathPoint(walker.d);
    const [x, y] = P(px, py);
    hooks.avatar?.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    hooks.avatarFace?.setAttribute('transform', walker.dir < 0 ? 'scale(-1 1)' : '');
  };

  const checkNear = () => {
    const n = nearestObject(walker.d);
    if (n !== near) {
      near = n;
      if (active) hooks.onNear(n);
    }
  };

  const loop = (t: number) => {
    const dt = Math.min(MAX_DT, (t - (last || t)) / 1000);
    last = t;
    let mv = 0;
    if (keys.has('L')) mv = -1;
    else if (keys.has('R')) mv = 1;
    if (mv) {
      target = null;
      walker.d += mv * KEY_SPEED * dt;
      walker.dir = mv < 0 ? -1 : 1;
    } else if (target !== null) {
      const q = target - walker.d;
      if (Math.abs(q) < 0.06) {
        walker.d = target;
        target = null;
        const cb = onArrive;
        onArrive = null;
        cb?.();
      } else {
        walker.dir = q < 0 ? -1 : 1;
        walker.d += walker.dir * Math.min(Math.abs(q), AUTO_SPEED * dt);
      }
    }
    walker.d = Math.max(0, Math.min(PATH_LENGTH, walker.d));
    place();
    checkNear();
    const moving = mv !== 0 || target !== null;
    hooks.avatar?.classList.toggle('walk', moving);
    if (moving && active) raf = requestAnimationFrame(loop);
    else {
      raf = 0;
      last = 0;
    }
  };

  const kick = () => {
    if (!raf && active) raf = requestAnimationFrame(loop);
  };

  return {
    place,
    /** Connect the engine to the rendered SVG and React state. */
    bind(b: Partial<EngineBindings>) {
      Object.assign(hooks, b);
    },
    get near() {
      return near;
    },
    press(dir: 'L' | 'R') {
      keys.add(dir);
      kick();
    },
    release(dir: 'L' | 'R') {
      keys.delete(dir);
    },
    releaseAll() {
      keys.clear();
    },
    /** Walk to distance d, then call done. Jumps straight there with reduced motion. */
    walkTo(d: number, done: () => void) {
      if (hooks.reduce || Math.abs(d - walker.d) < 0.05) {
        const diff = d - walker.d;
        if (diff) walker.dir = diff < 0 ? -1 : 1;
        walker.d = d;
        place();
        checkNear();
        done();
        return;
      }
      target = d;
      onArrive = done;
      kick();
    },
    start() {
      active = true;
      near = nearestObject(walker.d);
    },
    /** Stop everything; the avatar's position stays in the walker store. */
    stop() {
      active = false;
      keys.clear();
      target = null;
      onArrive = null;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
      hooks.avatar?.classList.remove('walk');
    },
  };
}

const inField = (e: KeyboardEvent) =>
  e.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);

/**
 * Avatar movement along the walk path: requestAnimationFrame loop, A/D (and
 * arrows when the room has focus), E or Enter to open, walk-then-navigate,
 * near-object detection. With reduced motion it jumps instead of walking.
 */
export function useWalker() {
  const navigate = useNavigate();
  const reduce = usePrefersReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<SVGGElement>(null);
  const avatarFaceRef = useRef<SVGGElement>(null);
  const [near, setNear] = useState(() => nearestObject(walker.d));
  const [engine] = useState(createEngine);

  // Connect the engine to the SVG and draw the avatar where it was left, before first paint.
  useLayoutEffect(() => {
    engine.bind({ avatar: avatarRef.current, avatarFace: avatarFaceRef.current, onNear: setNear });
    engine.place();
  }, [engine]);

  useEffect(() => {
    engine.bind({ reduce });
  }, [engine, reduce]);

  /** Walk to room object i, then open its page. */
  const open = useCallback(
    (i: number) => {
      const obj = roomObjects[i];
      const stop = STOPS[i];
      if (obj && stop !== undefined) engine.walkTo(stop, () => navigate(obj.path));
    },
    [engine, navigate],
  );

  /** Walk to the bookshelf, then open one project. */
  const openBook = useCallback(
    (slug: ProjectSlug) => engine.walkTo(STOPS[1], () => navigate(`/projects/${slug}`)),
    [engine, navigate],
  );

  // Keyboard, only while the room is on screen.
  useEffect(() => {
    engine.start();
    const onKeyDown = (e: KeyboardEvent) => {
      if (inField(e) || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      const stage = stageRef.current;
      const inRoom = !!stage && stage.contains(document.activeElement);
      if (k === 'a' || (k === 'arrowleft' && inRoom)) {
        e.preventDefault();
        engine.press('L');
      } else if (k === 'd' || (k === 'arrowright' && inRoom)) {
        e.preventDefault();
        engine.press('R');
      } else if (k === 'e' || (k === 'enter' && document.activeElement === stage)) {
        const obj = roomObjects[engine.near];
        if (obj) {
          e.preventDefault();
          navigate(obj.path);
        }
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === 'a' || k === 'arrowleft') engine.release('L');
      if (k === 'd' || k === 'arrowright') engine.release('R');
    };
    const onBlur = () => engine.releaseAll();
    addEventListener('keydown', onKeyDown);
    addEventListener('keyup', onKeyUp);
    addEventListener('blur', onBlur);
    return () => {
      removeEventListener('keydown', onKeyDown);
      removeEventListener('keyup', onKeyUp);
      removeEventListener('blur', onBlur);
      engine.stop();
    };
  }, [engine, navigate]);

  return { near, open, openBook, reduce, stageRef, avatarRef, avatarFaceRef };
}
