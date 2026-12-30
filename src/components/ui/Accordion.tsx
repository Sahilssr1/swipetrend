import type { ReactNode } from 'react';
import './accordion.css';

/** Native <details>, so it works before JavaScript loads and with find-in-page. */
export function Accordion({ items, name, open }: { items: { id: string; title: string; body: ReactNode }[]; name?: string; open?: number }) {
  return (
    <div className="acc">
      {items.map((it, i) => (
        <details key={it.id} id={it.id} name={name} open={i === open}>
          <summary><h3 className="d4">{it.title}</h3><span className="acc__x" aria-hidden="true" /></summary>
          <div className="acc__body">{it.body}</div>
        </details>
      ))}
    </div>
  );
}
