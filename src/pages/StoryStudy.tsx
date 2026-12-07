import { ChipStack } from '../components/Chip';
import { Sticker } from '../components/Sticker';
import { Window } from '../components/Window';
import { toneBg } from '../components/style';
import type { PillarMini, StoryStudy as StorySpec } from '../data/projects';
import type { Tone } from '../data/types';
import { Architecture, Decisions, Figures } from './CaseParts';
import './Story.css';

const CROSSED_TILT = [-3, 2, -1, 3, -2, 1, -3, 2];

function Apps({ apps }: { apps: StorySpec['apps'] }) {
  return (
    <section className="apps-sec">
      <h2>{apps.title}</h2>
      <div className="apps">
        <ul className="gone" aria-label={apps.replacedLabel}>
          {apps.replaced.map((a, i) => (
            <li key={a}>
              <Sticker label={a} tone="paper" rotate={CROSSED_TILT[i % CROSSED_TILT.length]} />
            </li>
          ))}
        </ul>
        <div className="go" aria-hidden="true">
          →
        </div>
        <Window label={apps.windowLabel} className="tiles-win">
          <ul className="tiles" aria-label={apps.tilesLabel}>
            {apps.tiles.map((t) => (
              <li key={t.name} className={t.sticker ? 'feat' : undefined}>
                {t.name}
                {t.sticker && <Sticker label={t.sticker} tone="white" rotate={3} />}
              </li>
            ))}
          </ul>
        </Window>
      </div>
    </section>
  );
}

function Spotlight({ spot }: { spot: StorySpec['spotlight'] }) {
  return (
    <section className="spot">
      <div className="spot-head">
        <div className="spot-fig">
          <b>{spot.figure.value}</b>
          <span>{spot.figure.text}</span>
        </div>
        <div>
          <h2>{spot.title}</h2>
          <p>{spot.intro}</p>
        </div>
      </div>
      <div className="build">
        <div className="card">
          <h3>{spot.byHand.title}</h3>
          <dl className="fields">
            {spot.byHand.groups.map((g) => (
              <div key={g.name}>
                <dt>{g.name}</dt>
                <dd>
                  <ChipStack items={g.fields} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="sep or">{spot.or}</div>
        <div className="card">
          <h3>{spot.byPrompt.title}</h3>
          <p className="note">{spot.byPrompt.label}</p>
          <p className="hand prompt">
            <q>{spot.byPrompt.prompt}</q>
          </p>
        </div>
        <div className="sep go" aria-hidden="true">
          →
        </div>
        <div className="card result">
          <h3>{spot.result.title}</h3>
          <ul className="pills">
            {spot.result.fields.map((f) => (
              <li key={f} className="pill">
                {f}
              </li>
            ))}
          </ul>
          <p className="rn">{spot.result.note}</p>
        </div>
      </div>
      <h3 className="every">{spot.everyTitle}</h3>
      <ChipStack items={spot.every} />
      <p className="note spot-note">{spot.note}</p>
    </section>
  );
}

function Mini({ mini, tone }: { mini: PillarMini; tone: Tone }) {
  switch (mini.kind) {
    case 'roadmap':
      return (
        <div className="mini">
          <p className="mini-l">{mini.label}</p>
          <p className="goal">{mini.goal}</p>
          <ol className="levels">
            {mini.levels.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ol>
        </div>
      );
    case 'pills':
      return (
        <div className="mini">
          <p className="mini-l">{mini.label}</p>
          <ul className="pills">
            {mini.items.map((i) => (
              <li key={i} className="pill" style={{ background: toneBg(tone) }}>
                {i}
              </li>
            ))}
          </ul>
        </div>
      );
    case 'capture':
      return (
        <div className="mini">
          <p className="mini-l">{mini.label}</p>
          <p className="hand">
            <q>{mini.example}</q>
          </p>
          <div className="draft">
            <span aria-hidden="true">→</span>
            <ul className="pills">
              {mini.draft.map((d) => (
                <li key={d} className="pill" style={{ background: toneBg(tone) }}>
                  {d}
                </li>
              ))}
            </ul>
            <span className="confirm">{mini.confirm}</span>
          </div>
          <ul className="more">
            {mini.more.map((m) => (
              <li key={m} className="hand">
                <q>{m}</q>
              </li>
            ))}
          </ul>
        </div>
      );
  }
}

/** The Luma case study: a story from "eight apps" to one Life OS. */
export function StoryStudy({ study }: { study: StorySpec }) {
  return (
    <div className="in story">
      <Apps apps={study.apps} />
      <Spotlight spot={study.spotlight} />
      <div className="pillars">
        {study.pillars.map((p) => (
          <div key={p.title} className="pillar" style={{ background: toneBg(p.tone) }}>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <Mini mini={p.mini} tone={p.tone} />
          </div>
        ))}
      </div>
      <Figures figures={study.figures} />
      <section>
        <h2>{study.modules.title}</h2>
        <div className="mods">
          {study.modules.items.map((m) => (
            <div key={m.title}>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="band">
        <div>
          <h2>{study.band.title}</h2>
          <p>{study.band.text}</p>
        </div>
        <ChipStack items={study.band.chips} />
      </section>
      <section>
        <h2>{study.hood.title}</h2>
        <div className="cols hood">
          <Decisions decisions={study.hood.decisions} />
          <Architecture aside={study.hood.architecture} />
        </div>
      </section>
    </div>
  );
}
