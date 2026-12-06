import type { CSSProperties } from 'react';
import { Window } from '../components/Window';
import { academics, bloombox, degree, educationPage } from '../data/education';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './Education.css';

export default function Education() {
  useDocumentTitle(educationPage.title);
  const { sgpa, scaleMax, highlightFrom } = degree;
  // One grid column per semester, so adding a semester adds a bar.
  const cols: CSSProperties = { gridTemplateColumns: `repeat(${sgpa.length},minmax(0,1fr))` };
  const values = sgpa.map((v) => v.toFixed(2));
  return (
    <section className="view">
      <Window label={educationPage.windowLabel}>
        <div className="ph">
          <h1>{educationPage.title}</h1>
          <p>{educationPage.intro}</p>
        </div>
        <div className="in ed">
          <div className="pin">
            <h3>{degree.title}</h3>
            <p className="meta">{degree.meta}</p>
            <div
              className="bars"
              role="img"
              aria-label={`SGPA by semester: ${values.join(', ')} out of ${scaleMax}`}
              style={cols}
            >
              {sgpa.map((v, i) => (
                <div key={i}>
                  <b>{values[i]}</b>
                  <i
                    className={i + 1 >= highlightFrom ? 'up' : undefined}
                    style={{ height: `${(v / scaleMax) * 100}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="bl" style={cols}>
              {sgpa.map((_, i) => (
                <span key={i}>Sem {i + 1}</span>
              ))}
            </div>
            <p className="note">{degree.note}</p>
          </div>
          <div className="pin club">
            <h3>{bloombox.title}</h3>
            <p className="meta">{bloombox.meta}</p>
            <ul>
              {bloombox.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <h3 className="sub">{academics.title}</h3>
            <ul>
              {academics.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </Window>
    </section>
  );
}
