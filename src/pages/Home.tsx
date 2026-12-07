import { useRef } from 'react';
import { Sticker } from '../components/Sticker';
import { Window } from '../components/Window';
import { profile } from '../data/profile';
import { roomCopy, roomObjects } from '../data/site';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Room } from '../room/Room';
import { RoomTags } from '../room/RoomTags';
import { useWalker } from '../room/useWalker';
import './Home.css';

export default function Home() {
  useDocumentTitle(roomCopy.pageTitle);
  const { near, open, openBook, stageRef, avatarRef, avatarFaceRef } = useWalker();
  const hotspotRefs = useRef<(SVGGElement | null)[]>([]);
  const nearObj = near >= 0 ? roomObjects[near] : undefined;
  const k = roomCopy.keys;

  return (
    <section className="view fill">
      <Window label={roomCopy.windowLabel} className="room">
        <div className="grid">
          <div className="stage" ref={stageRef} tabIndex={0} role="group" aria-label={roomCopy.stageLabel}>
            {/* The drawing gets its own box so the key hints below never cover it. */}
            <div className="scene">
              <Room
                near={near}
                onOpen={open}
                onBook={openBook}
                hotspotRefs={hotspotRefs}
                avatarRef={avatarRef}
                avatarFaceRef={avatarFaceRef}
              />
            </div>
            <RoomTags hotspotRefs={hotspotRefs} near={near} onOpen={open} />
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
            {/* Announces the nearby object to screen readers (visually hidden). */}
            <p className="sr-only" aria-live="polite">
              {nearObj && (
                <>
                  {roomCopy.nearBefore}
                  {nearObj.name}
                  {roomCopy.nearMiddle}
                  {k.open}
                  {roomCopy.nearAfter}
                </>
              )}
            </p>
          </div>
        </div>
      </Window>
    </section>
  );
}
