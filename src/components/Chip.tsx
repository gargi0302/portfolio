import './Chip.css';

export function Chip({ children }: { children: string }) {
  return <span className="chip">{children}</span>;
}

/** A wrapping row of chips. */
export function ChipStack({ items, className = 'stack' }: { items: readonly string[]; className?: string }) {
  return (
    <div className={className}>
      {items.map((c) => (
        <Chip key={c}>{c}</Chip>
      ))}
    </div>
  );
}
