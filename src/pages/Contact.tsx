import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Window } from '../components/Window';

export default function Contact() {
  useDocumentTitle('Contact');
  return (
    <section className="view">
      <Window label="Contact (phase 1 stub)">
        <div className="in">Coming in the next phase.</div>
      </Window>
    </section>
  );
}
