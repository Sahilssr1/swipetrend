import Link from 'next/link';
import type { ReactNode } from 'react';
import { pages, type PagePath } from '@/data/pages';
import { site } from '@/data/site';
import { PageLd } from '@/components/ui/PageLd';
import './legal.css';
import '@/app/pages.css';
export const legalPaths = ['/privacy', '/cookies', '/terms', '/disclaimer'] as const satisfies readonly PagePath[];
export interface Clause { id: string; title: string; body: ReactNode }
const day = new Date(`${site.policies}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export function LegalPage({ path, lead, points, clauses }: { path: (typeof legalPaths)[number]; lead: string; points?: string[]; clauses: Clause[] }) {
  return (
    <><PageLd path={path} />
      <div className="wrap lg__top"><nav className="lg__tabs" aria-label="Policies"><ul>{legalPaths.map(p => <li key={p}><Link href={p} aria-current={p === path ? 'page' : undefined}>{pages[p].name}</Link></li>)}</ul></nav>
        <h1 className="d1">{pages[path].name}</h1><p className="lead">{lead}</p><p className="small muted">{site.legal} · Last updated <time dateTime={site.policies}>{day}</time></p>
        {points && <ul className="lg__points">{points.map(x => <li key={x}>{x}</li>)}</ul>}</div>
      <div className="wrap lg"><nav className="lg__toc" aria-label="On this page"><h2>On this page</h2><ol>{clauses.map(c => <li key={c.id}><a href={`#${c.id}`}>{c.title}</a></li>)}</ol></nav>
        <article className="lg__body">{clauses.map((c, i) => <section key={c.id} id={c.id} aria-labelledby={`${c.id}-h`}><h2 id={`${c.id}-h`} className="d3"><span className="num" aria-hidden="true">{i + 1}</span>{c.title}</h2>{c.body}</section>)}</article></div>
    </>
  );
}
