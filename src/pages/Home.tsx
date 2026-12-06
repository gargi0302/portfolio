import { useRef, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { Sticker } from '../components/Sticker';
import { Window } from '../components/Window';
import { cx, toneBg } from '../components/style';
import { profile } from '../data/profile';
import { homeButtons, roomCopy, roomObjects } from '../data/site';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Room } from '../room/Room';
import { RoomTags } from '../room/RoomTags';
import { useWalker } from '../room/useWalker';
import './Home.css';

/** A plain left click (not a new-tab click) that the walk can take over. */
const isPlainClick = (e: MouseEvent) =>
  e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

export default function Home() {
  useDocumentTitle(roomCopy.pageTitle);
  const { near, open, openBook, reduce, stageRef, avatarRef, avatarFaceRef } = useWalker();
  const hotspotRefs = useRef<(SVGGElement | null)[]>([]);
  const [hover, setHover] = useState<number | null>(null);
  const nearObj = near >= 0 ? roomObjects[near] : undefined;
  const k = roomCopy.keys;

  return (
    <section className="view">
      <Window label={roomCopy.windowLabel} className="room">
        <div className="grid">
          <div className="stage" ref={stageRef} tabIndex={0} role="group" aria-label={roomCopy.stageLabel}>
            <Room
              near={near}
              highlight={hover}
              onOpen={open}
              onBook={openBook}
              hotspotRefs={hotspotRefs}
              avatarRef={avatarRef}
              avatarFaceRef={avatarFaceRef}
            />
            <RoomTags stageRef={stageRef} hotspotRefs={hotspotRefs} near={near} onOpen={open} />
            <div className="keys" aria-hidden="true">
              <span className="dsk">
                <kbd className="k">{k.left}</kbd>
                <kbd className="k">{k.right}</kbd> {k.move}
              </span>
              <span className="dsk">
                <kbd className="k go-key">{k.open}</kbd> {k.openText}
              </span>
              <span className="dsk muted">{k.click}</span>
              <span className="mob">{roomCopy.keysTouch}</span>
            </div>
          </div>
          <div className="panel">
            <div className="stks">
              {profile.stickers.map((s) => (
                <Sticker key={s.label} {...s} />
              ))}
            </div>
            <h1>
              {profile.firstName}
              <br />
              {profile.lastName}
            </h1>
            <p className="tl">{profile.tagline}</p>
            <div className="gos">
              {homeButtons.map((b, n) => (
                <Link
                  key={b.object}
                  className={cx('go', near === b.object && 'on')}
                  to={roomObjects[b.object]?.path ?? '/'}
                  style={{ background: toneBg(b.tone) }}
                  onClick={(e) => {
                    // Walk there first; with reduced motion the link just navigates.
                    if (reduce || !isPlainClick(e)) return;
                    e.preventDefault();
                    open(b.object);
                  }}
                  onMouseEnter={() => setHover(b.object)}
                  onMouseLeave={() => setHover(null)}
                >
                  <i>{String(n + 1).padStart(2, '0')}</i>
                  <span>
                    <b>{b.title}</b>
                    <small>{b.sub}</small>
                  </span>
                  <span className="ar">→</span>
                </Link>
              ))}
            </div>
            <p className="hint" aria-live="polite">
              {nearObj ? (
                <>
                  {roomCopy.nearBefore}
                  {nearObj.name}
                  {roomCopy.nearMiddle}
                  <kbd>{k.open}</kbd>
                  {roomCopy.nearAfter}
                </>
              ) : (
                <>
                  <span className="desk-only">{roomCopy.hintDesktop}</span>
                  <span className="tap">{roomCopy.hintTouch}</span>
                </>
              )}
            </p>
          </div>
        </div>
      </Window>
    </section>
  );
}
