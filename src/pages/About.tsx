import { Button } from '../components/Button';
import { ChipStack } from '../components/Chip';
import { Window } from '../components/Window';
import { toneBg } from '../components/style';
import { aboutCta, aboutPage, drawnTo, lead, lookingFor, photo, principles } from '../data/about';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './About.css';

export default function About() {
  useDocumentTitle(aboutPage.title);
  return (
    <section className="view">
      <Window label={aboutPage.windowLabel} className="about">
        <div className="ph">
          <h1>{aboutPage.title}</h1>
          <p>{aboutPage.intro}</p>
        </div>
        <div className="in ab">
          <div className="pol">
            <span className="tape" />
            {photo.src ? (
              <img src={photo.src} alt={photo.alt} />
            ) : (
              <div className="phd">{photo.placeholder}</div>
            )}
            <p className="hand">{photo.caption}</p>
          </div>
          <div className="ab-mid">
            <p className="lead">{lead}</p>
            <div className="how">
              {principles.map((p) => (
                <div key={p.title}>
                  <b>{p.title}</b>
                  {p.text}
                </div>
              ))}
            </div>
          </div>
          <div className="ab-look">
            <h4>{lookingFor.title}</h4>
            <ol className="pr">
              {lookingFor.priorities.map((p, i) => (
                <li key={p.title}>
                  <i style={{ background: toneBg(p.tone) }}>{i + 1}</i>
                  <span>
                    <strong>{p.title}</strong>
                    <span className="roles">{p.roles}</span>
                    <span className="desc">{p.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="also">{lookingFor.alsoOpen}</p>
          </div>
          <div className="ab-more">
            <h4>{drawnTo.title}</h4>
            <ChipStack items={drawnTo.topics} />
            <Button to="/contact" tone="o">
              {aboutCta}
            </Button>
          </div>
        </div>
      </Window>
    </section>
  );
}
