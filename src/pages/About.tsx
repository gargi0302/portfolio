import { Button } from '../components/Button';
import { Window } from '../components/Window';
import { toneBg } from '../components/style';
import { aboutCta, aboutPage, githubButton, lead, lookingFor, photo, resume } from '../data/about';
import { profile } from '../data/profile';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './About.css';

export default function About() {
  useDocumentTitle(aboutPage.title);
  return (
    <section className="view">
      <Window label={aboutPage.windowLabel} className="about">
        <div className="ph">
          <h1>{aboutPage.title}</h1>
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
          <div className="ab-main">
            <p className="lead">{lead}</p>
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
            <div className="ab-cta">
              <Button to="/contact" tone="o">
                {aboutCta}
              </Button>
              <a
                className="btn"
                href={resume.href}
                target="_blank"
                rel="noopener"
                style={{ background: toneBg('y') }}
              >
                {resume.label}
                <span aria-hidden="true">↗</span>
                <span className="sr-only">{resume.newTab}</span>
              </a>
              <a
                className="btn"
                href={profile.github.url}
                target="_blank"
                rel="noopener"
                style={{ background: toneBg('white') }}
              >
                {githubButton.label}
                <span aria-hidden="true">↗</span>
                <span className="sr-only">{resume.newTab}</span>
              </a>
            </div>
          </div>
        </div>
      </Window>
    </section>
  );
}
