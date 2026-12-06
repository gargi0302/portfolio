import { useLayoutEffect, useRef, type MutableRefObject } from 'react';
import { stickerStyle } from '../components/style';
import { roomObjects } from '../data/site';

interface Props {
  hotspotRefs: MutableRefObject<(SVGGElement | null)[]>;
  near: number;
  onOpen: (i: number) => void;
}

/**
 * HTML labels floating over the SVG hotspots. Positioned from the hotspots'
 * on-screen boxes, and re-placed whenever the stage resizes.
 */
export function RoomTags({ hotspotRefs, near, onOpen }: Props) {
  const tagRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useLayoutEffect(() => {
    // The stage is the tags' parent. (Its own ref isn't attached yet when a child's layout effect runs.)
    const stage = tagRefs.current[0]?.parentElement;
    if (!stage) return;
    const place = () => {
      const r = stage.getBoundingClientRect();
      if (!r.width) return;
      tagRefs.current.forEach((tag, i) => {
        const hs = hotspotRefs.current[i];
        if (!tag || !hs) return;
        const c = hs.getBoundingClientRect();
        tag.style.left = `${c.left + c.width / 2 - r.left}px`;
        tag.style.top = `${c.top + c.height / 2 - r.top}px`;
      });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [hotspotRefs]);

  return (
    <>
      {roomObjects.map((o, i) => (
        <button
          key={o.path}
          type="button"
          ref={(el) => {
            tagRefs.current[i] = el;
          }}
          className={i === near ? 'tag on' : 'tag'}
          style={stickerStyle(o.tag.tone, o.tag.rotate)}
          onClick={() => onOpen(i)}
        >
          {o.tag.label}
        </button>
      ))}
    </>
  );
}
