'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState, type CSSProperties } from 'react';
import { airThrow, models } from '@/data/catalog';
import { front } from '@/media';
import { Ref } from '@/components/ui';
import './scale.css';
import { Words } from '@/components/ui/Words';

const units = [
  { id: '780', label: '780 mm', name: 'Compact split', w: 780, h: 280, img: front[780], size: '1 ton', top: 2150 },
  { id: '950', label: '950 mm', name: 'Mid split', w: 950, h: 294, img: front[950], size: '1.5 and 1.8 ton', top: 2150 },
  { id: '1050', label: '1050 mm', name: 'Wide split', w: 1050, h: 294, img: front[1050], size: '1.5 and 1.8 ton', top: 2150 },
  { id: 'window', label: '660 mm', name: 'Window unit', w: 660, h: 430, img: front.window, size: '1.5 ton', top: 1000 },
];
const VW = 2300, VH = 2760, CX = 1260;

/** A wall elevation in millimetres: the unit, the door and the window share one scale. */
export function ToScale({ note }: { note: number }) {
  const [i, setI] = useState(1);
  const u = units[i];
  const win = u.id === 'window';
  const count = models.filter(m => (win ? m.family === 'kaze-plus' : m.dims[0] === u.w && m.family !== 'cassette-inverter')).length;
  const reach = airThrow[u.w];
  const top = VH - u.top - u.h;
  const fade = (on: boolean): CSSProperties => ({ opacity: on ? 1 : 0, transition: 'opacity .4s' });
  return (
    <section className="sec" aria-labelledby="scale-title">
      <div className="wrap fit">
        <div className="elev">
          <svg viewBox={`0 0 ${VW} ${VH}`} className="elev__svg" role="img" aria-label={`${u.name}, ${u.w} by ${u.h} millimetres, drawn to scale ${win ? 'in a window opening' : 'above a 900 by 2100 millimetre door'}`}>
            <g stroke="currentColor" fill="none" strokeWidth="6">
              <path d={`M0 ${VH - 5}H${VW}`} strokeWidth="10" />
              <g style={fade(!win)}><rect x={CX - 450} y={VH - 2100} width="900" height="2095" /><rect x={CX - 400} y={VH - 2050} width="800" height="2045" opacity=".45" /><circle cx={CX + 330} cy={VH - 1020} r="28" /></g>
              <g style={fade(win)}><rect x={CX - 620} y={VH - 2150} width="1240" height="1230" /><path d={`M${CX - 620} ${VH - 1450}H${CX + 620}M${CX} ${VH - 2150}V${VH - 1450}`} /></g>
              <path d={`M340 ${VH - 2100}V${VH - 5}M290 ${VH - 2100}h100`} strokeWidth="5" />
              <path d={`M${CX - u.w / 2} ${top - 130}v100M${CX + u.w / 2} ${top - 130}v100M${CX - u.w / 2} ${top - 80}h${u.w}`} strokeWidth="5" />
            </g>
            <text x="270" y={VH - 1050} className="elev__t" transform={`rotate(-90 270 ${VH - 1050})`} textAnchor="middle">2100 mm</text>
            <text x={CX} y={top - 170} className="elev__t elev__t--b" textAnchor="middle">{u.w} × {u.h} mm</text>
          </svg>
          {units.map((x, k) => (
            <Image key={x.id} src={x.img} alt="" sizes="(max-width: 860px) 45vw, 20vw" data-on={k === i || undefined}
              style={{ width: `${(x.w / VW) * 100}%`, left: `${((CX - x.w / 2) / VW) * 100}%`, top: `${((VH - x.top - x.h) / VH) * 100}%` }} />
          ))}
        </div>
        <div className="fit__txt">
          <h2 id="scale-title" className="d2"><Words>Will it fit over the door?</Words></h2>
          <p className="lead">Drawn to scale from published sizes, beside a standard 2.1 m door. Pick a width.</p>
          <div className="scale" role="group" aria-label="Unit width">
            {units.map((x, k) => <button key={x.id} aria-pressed={k === i} onClick={() => setI(k)}><b className="num">{x.label}</b><span>{x.name}</span></button>)}
          </div>
          <dl className="elev__facts">
            <div><dt>Size class</dt><dd>{u.size}</dd></div>
            <div><dt>Models</dt><dd><Link className="link" href={win ? '/air-conditioners?type=window' : `/air-conditioners?width=${u.w}`}>{count} {count === 1 ? 'model' : 'models'}</Link></dd></div>
          </dl>
          <p className="fit__throw">{reach ? <>Sends air up to <b>{reach} m</b><Ref n={note} /></> : 'Air throw is not published for this unit.'}</p>
          <div className="throw" aria-hidden="true">{[10, 18, 24].map(m => <div key={m} data-on={m === reach || undefined} style={{ width: `${(m / 24) * 100}%` }}><span>{m} m</span></div>)}</div>
        </div>
      </div>
    </section>
  );
}
