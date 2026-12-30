'use client';
import Link from 'next/link';
import { useDeferredValue, useState } from 'react';
import { faqs } from '@/data/faqs';
import { Accordion } from './Accordion';
const topics = [...new Set(faqs.map(f => f.topic))];
export function FaqList() {
  const [q, setQ] = useState(''); const [t, setT] = useState<string | null>(null);
  const dq = useDeferredValue(q.trim().toLowerCase());
  const list = faqs.filter(f => (!t || f.topic === t) && (!dq || dq.split(/\s+/).every(w => `${f.q} ${f.a}`.toLowerCase().includes(w))));
  return (
    <>
      <div className="faqbar"><div className="field"><label htmlFor="q">Search questions</label><input id="q" type="search" className="input" value={q} onChange={e => setQ(e.target.value)} placeholder="Try “warranty” or “Alexa”" /></div>
        <div className="chips" role="group" aria-label="Topic">{[null, ...topics].map(x => <label key={x ?? 'all'} className="chip"><input type="radio" name="topic" className="sr" checked={t === x} onChange={() => setT(x)} /><span>{x ?? 'All'}</span></label>)}</div></div>
      <h2 className="sr">Questions</h2>
      <p className="sr" role="status">{list.length} questions</p>
      {list.length ? <Accordion items={list.map(f => ({ id: f.id, title: f.q, body: <><p>{f.a}</p>{f.link && <p><Link className="link" href={f.link[1]}>{f.link[0]}</Link></p>}</> }))} /> : <div className="empty"><h2 className="d3">No answer to that yet.</h2><p className="muted">Try another word, or ask customer care.</p><Link href="/contact" className="btn">Write to Hitachi</Link></div>}
    </>
  );
}
