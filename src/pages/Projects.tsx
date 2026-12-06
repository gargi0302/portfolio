import { Link } from 'react-router-dom';
import { ChipStack } from '../components/Chip';
import { Sticker } from '../components/Sticker';
import { Window } from '../components/Window';
import { cx, toneBg } from '../components/style';
import { projects, projectsPage, type DraftProject, type PublishedProject } from '../data/projects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './Projects.css';

function ProjectCard({ p }: { p: PublishedProject }) {
  const { card, cover } = p;
  const dark = cover.tone === 'dark';
  return (
    <Link className={cx('win pc', card.wide && 'big')} to={`/projects/${p.slug}`}>
      <div
        className={cx('cv', dark && 'dark')}
        style={cover.tone === 'dark' ? undefined : { background: toneBg(cover.tone) }}
      >
        {/* Only the dark flagship covers carry their sticker on the card. */}
        {dark && cover.sticker && <Sticker {...cover.sticker} />}
        <h2>{p.name}</h2>
        <p>{card.tagline}</p>
      </div>
      <div className="bd">
        <p>{card.blurb}</p>
        {card.chips && <ChipStack items={card.chips} />}
        <span className="open">{card.cta}</span>
      </div>
    </Link>
  );
}

function DraftStrip({ p }: { p: DraftProject }) {
  return (
    <Link className="win strip" to={`/projects/${p.slug}`}>
      <h2>{p.name}</h2>
      <span className="hand">{p.stripNote}</span>
    </Link>
  );
}

export default function Projects() {
  useDocumentTitle(projectsPage.title);
  const published = projects.filter((p): p is PublishedProject => p.status === 'published');
  const drafts = projects.filter((p): p is DraftProject => p.status === 'draft');
  return (
    <section className="view">
      <Window label={projectsPage.windowLabel}>
        <div className="ph">
          <h1>{projectsPage.title}</h1>
          <p>{projectsPage.intro}</p>
        </div>
      </Window>
      <div className="pgrid">
        {published.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </div>
      {drafts.map((p) => (
        <DraftStrip key={p.slug} p={p} />
      ))}
    </section>
  );
}
