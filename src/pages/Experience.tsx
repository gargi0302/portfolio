import { Button } from '../components/Button';
import { ChipStack } from '../components/Chip';
import { Sticker } from '../components/Sticker';
import { Window } from '../components/Window';
import { toneBg } from '../components/style';
import { experiencePage, jobs } from '../data/experience';
import { builtWith, builtWithHeaders, coursework, skillsWindowLabel } from '../data/skills';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './Experience.css';

export default function Experience() {
  useDocumentTitle(experiencePage.title);
  return (
    <section className="view">
      <Window label={experiencePage.windowLabel}>
        <div className="ph">
          <h1>{experiencePage.title}</h1>
          <p>{experiencePage.intro}</p>
        </div>
      </Window>
      <div className="xp">
        {jobs.map((j) => (
          <div key={j.title} className="job" style={{ background: toneBg(j.tone) }}>
            <Sticker {...j.sticker} />
            <h3>{j.title}</h3>
            <p className="meta">{j.meta}</p>
            <ul>
              {j.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            {j.link && (
              <Button to={j.link.to} tone="white">
                {j.link.label}
              </Button>
            )}
          </div>
        ))}
      </div>
      <Window label={skillsWindowLabel}>
        <div className="in sk">
          <div className="scroll">
            <table className="used">
              <thead>
                <tr>
                  <th>{builtWithHeaders[0]}</th>
                  <th>{builtWithHeaders[1]}</th>
                </tr>
              </thead>
              <tbody>
                {builtWith.map((r) => (
                  <tr key={r.skill}>
                    <td>{r.skill}</td>
                    <td>{r.where}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h3>{coursework.title}</h3>
            <p className="note">{coursework.note}</p>
            <ChipStack items={coursework.topics} className="studied" />
          </div>
        </div>
      </Window>
    </section>
  );
}
