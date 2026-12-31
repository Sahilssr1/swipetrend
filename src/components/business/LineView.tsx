'use client';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useCallback, useState } from 'react';
import { tables, type Line, type Row } from '@/data/commercial';
import type { Photo } from '@/media/photos';
import { bodyCard } from '@/media/bodies';
import { Btn } from '@/components/ui';
import { Safe3D } from '@/components/three/Safe3D';
import { useWebGL } from '@/lib/hooks';
import './line.css';
const Studio = dynamic(() => import('@/components/three/Studio'), { ssr: false });

type Still = { main?: Photo; byBody?: Record<string, Photo> };
export function LineView({ line, still }: { line: Line; still?: Still }) {
  const wanted = useSearchParams().get('model'); const rows = tables[line.id].rows;
  return <LineBody line={line} still={still} row={rows.find(r => r.code === wanted) ?? rows[0]} />;
}
export function LineBody({ line, row, still }: { line: Line; row: Row; still?: Still }) {
  const t = tables[line.id]; const gl = useWebGL(); const [three, setThree] = useState(false); const [ready, setReady] = useState(false); const [out, setOut] = useState(false);
  const onReady = useCallback(() => setReady(true), []); const [failed, setFailed] = useState(false); const onFail = useCallback(() => { setThree(false); setFailed(true); }, []);
  const pick = (code: string) => { const p = new URLSearchParams(window.location.search); p.set('model', code); window.history.replaceState(null, '', `?${p}`); setReady(false); };
  const body = out && t.odu ? t.odu : row.body; const shown = body ?? line.body; const photo = out ? undefined : still?.byBody?.[shown] ?? still?.main; const live = three && ready;
  const cooling = t.cols.findIndex(c => c.startsWith('Cooling, ')); const unit = t.cols[cooling]?.split(', ')[1];
  return (
    <section className="wrap pdp__top" aria-label={`${line.name} overview`}>
      <div className="pdp__view" data-photo={(!live && !!photo) || undefined} data-cover={(!live && photo?.kind === 'room') || undefined}>
        {!live && <Image src={photo?.img ?? bodyCard[shown]} alt={photo?.alt ?? `${line.name}, 3D illustration`} priority sizes="(max-width: 1000px) 90vw, 55vw" />}
        {three && <div className="pdp__3d" key={shown}><Safe3D onFail={onFail}><Studio body={shown} onReady={onReady} /></Safe3D></div>}
        {t.odu && <div className="pdp__side" role="group" aria-label="Which unit"><button type="button" aria-pressed={!out} onClick={() => { setOut(false); setReady(false); }}>Indoor</button><button type="button" aria-pressed={out} onClick={() => { setOut(true); setReady(false); }}>Outdoor</button></div>}
        {three && <span className="pdp__hint">Drag to turn it</span>}
        {failed && <p className="pdp__hint" role="status">The 3D view didn’t load. Here is the picture.</p>}
        {gl && <button className="btn btn--sm" onClick={() => { setThree(!three); setReady(false); setFailed(false); }}>{three ? 'Back to picture' : 'View in 3D'}</button>}
      </div>
      <div className="pdp__info">
        <div><h1 className="d1">{line.name}</h1><p className="lead" style={{ marginTop: '1rem' }}>{line.intro}</p></div>
        <fieldset className="pick"><legend>{rows(t.rows.length)}</legend>
          <div className={`opt ${t.rows.length > 5 ? 'opt--many' : ''}`} data-lenis-prevent>{t.rows.map(r => <label key={r.code}><b className="num">{r.code}</b>{r.v[1] === 'Heat pump' || r.v[1] === 'Cooling only' ? <span className="small muted">{r.v[1]}</span> : null}<span className="opt__r">{cooling >= 0 ? `${Number(r.v[cooling]).toLocaleString('en-IN')} ${unit}` : r.v[0]}</span><input type="radio" name="model" className="sr" checked={r.code === row.code} onChange={() => pick(r.code)} /></label>)}</div>
        </fieldset>
        {photo && !live && <p className="small muted">Hitachi’s photo of the series. Size and details differ by model.</p>}
        {!row.body && !out && !photo && <p className="small muted">The picture shows the smaller unit of this family. The catalogue doesn’t draw {row.code}.</p>}
        <dl className="spec-list" aria-live="polite">{t.cols.map((c, i) => row.v[i] && <div key={c}><dt>{c}</dt><dd>{row.v[i]}</dd></div>)}</dl>
        {t.panel && <p className="small muted">{t.panel}.</p>}
        <div className="btns"><Btn href={`/contact?topic=business&product=${encodeURIComponent(row.code)}`} variant="brand">Ask for a quotation</Btn></div>
      </div>
    </section>
  );
}
const rows = (n: number) => (n === 1 ? 'One model' : `Choose from ${n} models`);
