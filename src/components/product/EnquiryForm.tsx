'use client';
import { useSearchParams } from 'next/navigation';
import { useRef, useState } from 'react';
import { families, modelById, modelsOf } from '@/data/catalog';
import { commercialCodes, lines, tables } from '@/data/commercial';
import { central, room } from '@/data/controllers';
import { listings } from '@/data/listings';
import { site } from '@/data/site';

const extras = [...[...central, ...room].map(c => ({ code: c.code, line: { name: c.name } })), ...listings.map(l => ({ code: l.name, line: { name: l.name } }))];
const codes = [...commercialCodes, ...extras];
const TOPICS = { quote: 'A quote for an AC', size: 'Check the right size', service: 'Service or repair', install: 'Installation', business: 'A business project', other: 'Something else' } as const;
type Topic = keyof typeof TOPICS;
/** Writes the message and hands it to the visitor's own WhatsApp or email. Nothing is sent to or stored on this site. */
export function EnquiryForm() {
  const p = useSearchParams(); const t0 = p.get('topic') as Topic | null; const c0 = p.get('product'); const m0 = c0 && codes.some(c => c.code === c0) ? c0 : p.get('model');
  const [v, setV] = useState({ topic: (t0 && t0 in TOPICS ? t0 : 'quote') as Topic, model: m0 && (modelById(m0) || m0 === c0) ? m0 : '', name: '', city: '', message: '' });
  const [err, setErr] = useState<Partial<Record<keyof typeof v, string>>>({}); const [done, setDone] = useState<'' | 'whatsapp' | 'email' | 'copy' | 'blocked'>('');
  const form = useRef<HTMLFormElement>(null);
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => { setV({ ...v, [k]: e.target.value }); setErr({ ...err, [k]: undefined }); setDone(''); };
  const m = modelById(v.model); const big = codes.find(c => c.code === v.model);
  const text = [`Hello, I’d like help with: ${TOPICS[v.topic]}.`, m && `Model: ${m.name} (${m.code})`, big && `Model: ${big.line.name}${big.code === big.line.name ? '' : ` (${big.code})`}`, `City: ${v.city.trim()}`, v.message.trim(), `Thanks, ${v.name.trim()}`].filter(Boolean).join('\n\n');
  const go = async (how: 'whatsapp' | 'email' | 'copy') => {
    const e: typeof err = {};
    if (v.name.trim().length < 2) e.name = 'Enter your name.';
    if (v.city.trim().length < 2) e.city = 'Enter your city, so we know where the site is.';
    if (v.message.trim().length < 10) e.message = 'Add a sentence or two about what you need.';
    setErr(e);
    if (Object.keys(e).length) { form.current?.querySelector<HTMLElement>(`[name=${Object.keys(e)[0]}]`)?.focus(); return; }
    if (how === 'whatsapp') { window.open(`https://wa.me/${site.whatsappId}?text=${encodeURIComponent(text)}`, '_blank', 'noopener'); setDone('whatsapp'); }
    if (how === 'email') { window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(TOPICS[v.topic])}&body=${encodeURIComponent(text)}`; setDone('email'); }
    if (how === 'copy') { try { await navigator.clipboard.writeText(text); setDone('copy'); } catch { setDone('blocked'); } }
  };
  const E = ({ k }: { k: keyof typeof v }) => (err[k] ? <p className="err" id={`${k}-e`}>{err[k]}</p> : null);
  const aria = (k: keyof typeof v) => ({ 'aria-invalid': err[k] ? true : undefined, 'aria-describedby': err[k] ? `${k}-e` : undefined });
  return (
    <form ref={form} className="form" noValidate onSubmit={e => { e.preventDefault(); void go('whatsapp'); }}>
      <div className="field"><label htmlFor="topic">What do you need?</label><select id="topic" name="topic" className="input" value={v.topic} onChange={set('topic')}>{Object.entries(TOPICS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></div>
      <div className="field"><label htmlFor="model">Model (optional)</label><select id="model" name="model" className="input" value={v.model} onChange={set('model')}><option value="">Not sure yet</option>{families.map(f => <optgroup key={f.id} label={f.name}>{modelsOf(f.id).map(x => <option key={x.id} value={x.id}>{x.name}, {x.code}</option>)}</optgroup>)}{lines.map(l => <optgroup key={l.id} label={`Business: ${l.name}`}>{tables[l.id].rows.map(r => <option key={r.code} value={r.code}>{r.code}</option>)}</optgroup>)}<optgroup label="Controllers">{extras.slice(0, central.length + room.length).map(x => <option key={x.code} value={x.code}>{x.line.name}, {x.code}</option>)}</optgroup><optgroup label="Also from Hitachi">{listings.filter(l => !l.software).map(l => <option key={l.id} value={l.name}>{l.name}</option>)}</optgroup></select></div>
      <div className="field"><label htmlFor="name">Your name</label><input id="name" name="name" className="input" autoComplete="name" value={v.name} onChange={set('name')} {...aria('name')} />{E({ k: 'name' })}</div>
      <div className="field"><label htmlFor="city">City</label><input id="city" name="city" className="input" autoComplete="address-level2" value={v.city} onChange={set('city')} {...aria('city')} />{E({ k: 'city' })}</div>
      <div className="field full"><label htmlFor="message">Message</label><textarea id="message" name="message" className="input" value={v.message} onChange={set('message')} {...aria('message')} />{E({ k: 'message' })}</div>
      <div className="full btns"><button className="btn btn--brand" type="submit">Send on WhatsApp</button><button className="btn btn--line" type="button" onClick={() => void go('email')}>Send by email</button><button className="btn btn--line" type="button" onClick={() => void go('copy')}>Copy message</button></div>
      <p className="full" role="status">{done === 'whatsapp' ? 'WhatsApp should have opened with your message. Press send there.' : done === 'email' ? 'Your email app should have opened with a draft. Press send there.' : done === 'copy' ? 'Message copied.' : done === 'blocked' ? 'Your browser blocked copying. Use WhatsApp or email instead.' : <span className="muted small">The message opens in your own app, addressed to Swipetrend. This website doesn’t store it.</span>}</p>
    </form>
  );
}
