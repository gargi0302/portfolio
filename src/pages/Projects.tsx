import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Window } from '../components/Window';

export default function Projects() {
  useDocumentTitle('Projects');
  return (
    <section className="view">
      <Window label="Projects (phase 1 stub)">
        <div className="in">Coming in the next phase.</div>
      </Window>
    </section>
  );
}
