import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { notes, type NoteId } from '@/data/notes';

type BtnProps = { href: string; variant?: 'ink' | 'brand' | 'line'; small?: boolean; children: ReactNode } & Omit<ComponentProps<'a'>, 'href'>;
export function Btn({ href, variant = 'ink', small, children, className = '', ...rest }: BtnProps) {
  const cls = `btn ${variant === 'ink' ? '' : `btn--${variant}`} ${small ? 'btn--sm' : ''} ${className}`;
  return /^(https?:|tel:|mailto:)/.test(href) ? <a href={href} className={cls} {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })} {...rest}>{children}</a> : <Link href={href} className={cls} {...rest}>{children}</Link>;
}
export function Out({ href, children, className = 'link' }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noreferrer" className={className}>{children}<span className="sr"> (opens in a new tab)</span></a>;
}
/** Superscript pointing at the n-th entry of the page's <Notes>. */
export function Ref({ n }: { n: number }) {
  return <sup className="ref"><a href={`#note-${n}`} aria-label={`Note ${n}`}>{n}</a></sup>;
}
export function Notes({ ids }: { ids: readonly NoteId[] }) {
  return (
    <aside className="wrap" aria-label="Notes">
      <div className="notes">
        <h2>Notes and test conditions</h2>
        <ol>
          {ids.map((id, i) => (
            <li key={id} id={`note-${i + 1}`}><span className="num">{i + 1}</span><span>{notes[id].text} <Out href={notes[id].url}>Source</Out></span></li>
          ))}
        </ol>
      </div>
    </aside>
  );
}
export function Stars({ n }: { n: number }) {
  return (
    <span className="stars" role="img" aria-label={`${n} star BEE rating`}>
      {[1, 2, 3, 4, 5].map(i => <svg key={i} viewBox="0 0 20 20" width="1em" height="1em" aria-hidden="true" data-on={i <= n || undefined}><path d="m10 1.8 2.5 5.2 5.7.8-4.1 4 1 5.7L10 14.8l-5.1 2.7 1-5.7-4.1-4 5.7-.8z" /></svg>)}
    </span>
  );
}
export function Arrow({ dir = 'right' }: { dir?: 'right' | 'down' }) {
  return <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" style={dir === 'down' ? { transform: 'rotate(90deg)' } : undefined}><path d="M1.5 8h12M9 3.5 13.5 8 9 12.5" /></svg>;
}
