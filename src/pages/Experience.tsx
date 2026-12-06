import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Window } from '../components/Window';

export default function Experience() {
  useDocumentTitle('Experience');
  return (
    <section className="view">
      <Window label="Experience (phase 1 stub)">
        <div className="in">Coming in the next phase.</div>
      </Window>
    </section>
  );
}
