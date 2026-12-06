import type { FlowSpec } from '../data/projects';
import { cx } from './style';
import './Flow.css';

/** Numbered step cards. flush removes the top margin. */
export function Flow({ flow, flush }: { flow: FlowSpec; flush?: boolean }) {
  return (
    <ol className={cx('flow', flush && 'flush')} aria-label={flow.label}>
      {flow.steps.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ol>
  );
}
