import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Tone } from '../data/types';
import { cx, toneBg } from './style';
import './Button.css';

interface ButtonProps {
  /** Internal route. */
  to: string;
  tone?: Tone;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/** Raised hard-shadow button that links to a route. */
export function Button({ to, tone, className, style, children }: ButtonProps) {
  return (
    <Link
      className={cx('btn', className)}
      to={to}
      style={tone ? { background: toneBg(tone), ...style } : style}
    >
      {children}
    </Link>
  );
}
