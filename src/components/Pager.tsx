import { Link } from 'react-router-dom';
import { neighbours, projectsPage, type ProjectSlug } from '../data/projects';
import './Button.css';
import './Pager.css';

/** Prev / All projects / Next. Wraps from the last project to the first. */
export function Pager({ slug }: { slug: ProjectSlug }) {
  const { prev, next } = neighbours(slug);
  return (
    <nav className="pager" aria-label="Project navigation">
      <Link className="btn" to={`/projects/${prev.slug}`}>
        ← {prev.name}
      </Link>
      <Link className="btn mid" to="/projects">
        {projectsPage.allProjects}
      </Link>
      <Link className="btn" to={`/projects/${next.slug}`}>
        {next.name} →
      </Link>
    </nav>
  );
}
