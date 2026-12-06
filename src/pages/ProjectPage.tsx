import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Window } from '../components/Window';

export default function ProjectPage() {
  useDocumentTitle('ProjectPage');
  return (
    <section className="view">
      <Window label="ProjectPage (phase 1 stub)">
        <div className="in">Coming in the next phase.</div>
      </Window>
    </section>
  );
}
