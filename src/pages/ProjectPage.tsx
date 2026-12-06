import { Navigate, useParams } from 'react-router-dom';
import { Flow } from '../components/Flow';
import { Pager } from '../components/Pager';
import { ProjectCover } from '../components/ProjectCover';
import { Window } from '../components/Window';
import { toneBg } from '../components/style';
import {
  findProject,
  projectsPage,
  type CaseAside,
  type CaseStudy,
  type ProjectSlug,
} from '../data/projects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './ProjectPage.css';

const S = projectsPage.sections;

function Aside({ aside }: { aside: CaseAside }) {
  switch (aside.kind) {
    case 'architecture':
      return (
        <div className="arch" role="group" aria-label={aside.label}>
          <div className="n">
            <b>{aside.top.title}</b>
            <span>{aside.top.text}</span>
          </div>
          <div className="ar">{aside.link}</div>
          <div className="n">
            <b>{aside.middle.title}</b>
            <span>{aside.middle.text}</span>
          </div>
          <div className="ar">{aside.fan}</div>
          <div className="row">
            {aside.row.map((n) => (
              <div key={n.title} className={n.hot ? 'n hot' : 'n'}>
                <b>{n.title}</b>
                <span>{n.text}</span>
              </div>
            ))}
          </div>
        </div>
      );
    case 'sample':
      return (
        <div>
          <div className="mf">
            <div className="card">
              <h5>{aside.transcriptTitle}</h5>
              {aside.transcript.map((t, i) => (
                <p key={i}>
                  <b>{t.speaker}:</b> {t.line}
                </p>
              ))}
            </div>
            <div className="go2" aria-hidden="true">
              →
            </div>
            <div className="card">
              <h5>{aside.minutesTitle}</h5>
              <p>{aside.summary}</p>
              <p>
                <b>{aside.decision.label}</b> {aside.decision.text}{' '}
                <span className="pill" style={{ background: toneBg(aside.decision.impact.tone) }}>
                  {aside.decision.impact.label}
                </span>{' '}
                {aside.decision.by}
              </p>
              <table className="ai">
                <thead>
                  <tr>
                    {aside.actionHeaders.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {aside.actions.map((a) => (
                    <tr key={a.action}>
                      <td>{a.action}</td>
                      <td>{a.owner}</td>
                      <td>{a.due}</td>
                      <td>
                        <span className="pill" style={{ background: toneBg(a.priority.tone) }}>
                          {a.priority.label}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="hand mf-caption">{aside.caption}</p>
        </div>
      );
    case 'pipeline':
      return (
        <div>
          <Flow flow={aside.flow} flush />
          <p className="warn">{aside.warning}</p>
        </div>
      );
    case 'lanes':
      return (
        <div>
          <h4>{aside.heading}</h4>
          {aside.lanes.map((l) => (
            <div key={l.who} className="lane">
              <b>{l.who}</b>
              <div>
                {l.steps.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
          ))}
          <p className="note lanes-note">{aside.note}</p>
        </div>
      );
    case 'formulas':
      return (
        <div className="formulas">
          {aside.blocks.map((b) => (
            <FormulaBlock key={b.heading} heading={b.heading} lines={b.lines} />
          ))}
          <p className="note formulas-note">{aside.note}</p>
        </div>
      );
  }
}

function FormulaBlock({ heading, lines }: { heading: string; lines: string[] }) {
  return (
    <>
      <h4>{heading}</h4>
      <div className="formula">
        {lines.map((l, i) => (
          <span key={i}>
            {i > 0 && <br />}
            {l}
          </span>
        ))}
      </div>
    </>
  );
}

function Study({ study }: { study: CaseStudy }) {
  return (
    <div className="in">
      <div className="cols">
        <div className="txt">
          <h4>{S.problem}</h4>
          <p>{study.problem}</p>
          <h4>{S.built}</h4>
          <p>{study.built}</p>
          {study.flow && <Flow flow={study.flow} />}
          {study.highlights && (
            <ul className="highlights">
              {study.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}
        </div>
        <Aside aside={study.aside} />
      </div>
      {study.figures && (
        <div className="figs">
          {study.figures.map((f) => (
            <div key={f.value} style={{ background: toneBg(f.tone) }}>
              <b>{f.value}</b>
              <span>{f.text}</span>
            </div>
          ))}
        </div>
      )}
      {study.modules && (
        <div className="mods">
          {study.modules.map((m) => (
            <div key={m.title}>
              <h4>{m.title}</h4>
              <p>{m.text}</p>
            </div>
          ))}
        </div>
      )}
      {study.decisions && (
        <ul className="dec">
          {study.decisions.map((d) => (
            <li key={d.title}>
              <b>{d.title}</b>
              {d.text}
            </li>
          ))}
        </ul>
      )}
      {study.next && (
        <div className="next">
          <b>{S.next}</b>
          <ul>
            {study.next.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Page({ slug }: { slug: ProjectSlug }) {
  const p = findProject(slug);
  useDocumentTitle(p?.name ?? '');
  if (!p) return null;
  return (
    <section className="view">
      {p.status === 'draft' ? (
        <Window as="article" label={p.windowLabel} className="draft-win">
          <div className="ph">
            <h1>{p.name}</h1>
            <p className="hand draft-note">{p.pageNote}</p>
          </div>
        </Window>
      ) : (
        <Window as="article" label={p.windowLabel}>
          <ProjectCover name={p.name} cover={p.cover} links={p.links} />
          <Study study={p.study} />
        </Window>
      )}
      <Pager slug={p.slug} />
    </section>
  );
}

/** /projects/:slug. Unknown slugs go back to the room. */
export default function ProjectPage() {
  const { slug } = useParams();
  const p = findProject(slug);
  if (!p) return <Navigate to="/" replace />;
  return <Page key={p.slug} slug={p.slug} />;
}
