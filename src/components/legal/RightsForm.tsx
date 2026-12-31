'use client';
import { useState } from 'react';
import { site } from '@/data/site';
const KINDS = ['See what data you hold about me', 'Correct or update my data', 'Erase my data', 'Withdraw my consent', 'Nominate someone to act for me', 'Make a complaint about my data'];
/** Writes the request and opens it in the visitor's own email or WhatsApp. Nothing is stored on this site. */
export function RightsForm() {
  const [kind, setKind] = useState(KINDS[0]); const [name, setName] = useState(''); const [ref, setRef] = useState(''); const [more, setMore] = useState(''); const [err, setErr] = useState('');
  const send = (how: 'email' | 'whatsapp') => {
    if (name.trim().length < 2 || ref.trim().length < 5) { setErr('Enter your name, and the phone number or email you used with us, so we can find your data.'); return; }
    setErr(''); const text = `Personal data request under the Digital Personal Data Protection Act, 2023\n\nRequest: ${kind}\nName: ${name.trim()}\nPhone or email used with Swipetrend: ${ref.trim()}${more.trim() ? `\nDetails: ${more.trim()}` : ''}\nDate: ${new Date().toLocaleDateString('en-IN')}`;
    if (how === 'email') window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Personal data request: ${kind}`)}&body=${encodeURIComponent(text)}`; else window.open(`https://wa.me/${site.whatsappId}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };
  return (
    <form className="form rq" noValidate onSubmit={e => { e.preventDefault(); send('email'); }}>
      <div className="field full"><label htmlFor="rq-k">What would you like us to do?</label><select id="rq-k" className="input" value={kind} onChange={e => setKind(e.target.value)}>{KINDS.map(k => <option key={k}>{k}</option>)}</select></div>
      <div className="field"><label htmlFor="rq-n">Your name</label><input id="rq-n" className="input" autoComplete="name" value={name} onChange={e => setName(e.target.value)} aria-describedby={err ? 'rq-e' : undefined} aria-invalid={err ? true : undefined} /></div>
      <div className="field"><label htmlFor="rq-r">Phone or email you used with us</label><input id="rq-r" className="input" value={ref} onChange={e => setRef(e.target.value)} aria-describedby={err ? 'rq-e' : undefined} aria-invalid={err ? true : undefined} /></div>
      <div className="field full"><label htmlFor="rq-m">Anything else we should know (optional)</label><textarea id="rq-m" className="input" value={more} onChange={e => setMore(e.target.value)} /></div>
      {err && <p className="err full" id="rq-e" role="alert">{err}</p>}
      <div className="full btns"><button className="btn btn--brand" type="submit">Send by email</button><button className="btn btn--line" type="button" onClick={() => send('whatsapp')}>Send on WhatsApp</button></div>
      <p className="full small muted">The request opens in your own app. We use these details only to handle it.</p>
    </form>
  );
}
