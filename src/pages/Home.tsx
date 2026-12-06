import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Window } from '../components/Window';

export default function Home() {
  useDocumentTitle('Home');
  return (
    <section className="view">
      <Window label="Home (phase 1 stub)">
        <div className="in">Coming in the next phase.</div>
      </Window>
    </section>
  );
}
