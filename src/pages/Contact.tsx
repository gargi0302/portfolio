import { useEffect, useRef, useState } from 'react';
import { Button } from '../components/Button';
import { Window } from '../components/Window';
import { toneBg } from '../components/style';
import { contactPage, contactRows, type ContactRow } from '../data/profile';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './Contact.css';

/** Copy button: "Copied" for 1.6s, or a fallback message if the clipboard is refused. */
function CopyButton({ value, label }: { value: string; label: string }) {
  const [text, setText] = useState(contactPage.copy);
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setText(contactPage.copied);
    } catch {
      setText(contactPage.copyFailed);
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setText(contactPage.copy), 1600);
  };
  return (
    <button
      type="button"
      className="cp"
      onClick={() => void copy()}
      aria-label={text === contactPage.copy ? `${text} ${label}` : undefined}
      aria-live="polite"
    >
      {text}
    </button>
  );
}

function Row({ row }: { row: ContactRow }) {
  return (
    <li style={{ background: toneBg(row.tone) }}>
      <b>{row.label}</b>
      {row.href ? (
        <a href={row.href} {...(row.external ? { target: '_blank', rel: 'noopener' } : {})}>
          {row.text}
        </a>
      ) : (
        <span className={row.pending ? 'pend' : undefined}>{row.text}</span>
      )}
      {row.copy ? <CopyButton value={row.copy} label={row.label} /> : <span />}
    </li>
  );
}

export default function Contact() {
  useDocumentTitle('Contact');
  return (
    <section className="view fill">
      <Window label={contactPage.windowLabel}>
        <div className="in ct">
          <svg className="smile" viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="56" fill="#ffd84d" stroke="#111" strokeWidth="3" />
            <ellipse cx="42" cy="48" rx="6" ry="10" fill="#111" />
            <ellipse cx="78" cy="48" rx="6" ry="10" fill="#111" />
            <path d="M32 72q28 30 56 0" fill="none" stroke="#111" strokeWidth="5" strokeLinecap="round" />
          </svg>
          <div>
            <h1>{contactPage.title}</h1>
            <p>{contactPage.intro}</p>
          </div>
          <ul className="cl">
            {contactRows.map((r) => (
              <Row key={r.label} row={r} />
            ))}
          </ul>
        </div>
      </Window>
      <Button to="/" className="plain back">
        {contactPage.back}
      </Button>
    </section>
  );
}
