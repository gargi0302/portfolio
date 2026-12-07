import { toneBg } from '../components/style';
import type { ArchitectureAside, ArchNode } from '../data/projects';
import type { Tone } from '../data/types';

function Node({ node, className = 'n' }: { node: ArchNode; className?: string }) {
  return (
    <div className={className}>
      <b>{node.title}</b>
      {node.text && <span>{node.text}</span>}
    </div>
  );
}

/** Boxes-and-arrows architecture diagram: client, API, then a row of services. */
export function Architecture({ aside }: { aside: ArchitectureAside }) {
  return (
    <div className="arch" role="group" aria-label={aside.label}>
      <Node node={aside.top} />
      <div className="ar">{aside.link}</div>
      <Node node={aside.middle} />
      <div className="ar">{aside.fan}</div>
      <div className="row">
        {aside.row.map((n) => (
          <Node key={n.title} node={n} className={n.hot ? 'n hot' : 'n'} />
        ))}
      </div>
    </div>
  );
}

/** Row of big coloured numbers. */
export function Figures({ figures }: { figures: { value: string; text: string; tone: Tone }[] }) {
  return (
    <div className="figs">
      {figures.map((f) => (
        <div key={f.value + f.text} style={{ background: toneBg(f.tone) }}>
          <b>{f.value}</b>
          <span>{f.text}</span>
        </div>
      ))}
    </div>
  );
}

/** Key decisions: bold title, then one line of reasoning. */
export function Decisions({ decisions }: { decisions: { title: string; text: string }[] }) {
  return (
    <ul className="dec">
      {decisions.map((d) => (
        <li key={d.title}>
          <b>{d.title}</b>
          {d.text}
        </li>
      ))}
    </ul>
  );
}
