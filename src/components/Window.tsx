import type { CSSProperties, ReactNode } from 'react';
import { cx } from './style';
import './Window.css';

/** The title bar alone: three traffic-light dots and a path label. */
export function WindowBar({ label }: { label: string }) {
  return (
    <div className="bar">
      <span className="d" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>{label}</span>
    </div>
  );
}

interface WindowProps {
  label: string;
  as?: 'div' | 'article';
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/** An app window: bordered white panel with a title bar. */
export function Window({ label, as: Tag = 'div', className, style, children }: WindowProps) {
  return (
    <Tag className={cx('win', className)} style={style}>
      <WindowBar label={label} />
      {children}
    </Tag>
  );
}
