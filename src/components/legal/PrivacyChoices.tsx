'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { choose, openChoices, useChoices } from '@/lib/consent';
import './legal.css';
export const ChoicesButton = ({ className, children = 'Privacy choices' }: { className?: string; children?: string }) => <button type="button" className={className} onClick={openChoices}>{children}</button>;
/** One dialog for the whole site, opened from the footer, the map or the policies. */
export function PrivacyChoices() {
  const box = useRef<HTMLDialogElement>(null); const now = useChoices(); const [map, setMap] = useState(false);
  useEffect(() => { const open = () => { try { setMap(JSON.parse(localStorage.getItem('privacy-choices') ?? '{}').map === true); } catch { setMap(false); } box.current?.showModal(); }; window.addEventListener('privacy-choices', open); return () => window.removeEventListener('privacy-choices', open); }, []);
  const done = (v: boolean) => { choose(v); box.current?.close(); };
  return (
    <dialog ref={box} className="chz" aria-labelledby="chz-h" onClick={e => { if (e.target === box.current) box.current?.close(); }}>
      <div className="chz__in">
        <div className="chz__top"><h2 id="chz-h" className="d3">Privacy choices</h2><button type="button" className="chz__x" aria-label="Close" onClick={() => box.current?.close()}>×</button></div>
        <p>This website has no analytics, advertising or tracking. One optional feature shares data with another company, and it stays off until you turn it on.</p>
        <ul>
          <li><span><b>Needed for the site</b><small>Your compare list and these choices, saved on this device only.</small></span><em>Always on</em></li>
          <li><label htmlFor="chz-map"><b>Google map on the contact page</b><small>Google receives your IP address and may set its own cookies.</small></label><input id="chz-map" type="checkbox" role="switch" checked={map} onChange={e => setMap(e.target.checked)} /></li>
        </ul>
        <div className="btns"><button type="button" className="btn" onClick={() => done(map)}>Save my choices</button><button type="button" className="btn btn--line" onClick={() => done(false)}>Turn all optional off</button></div>
        <p className="small muted">{now.at ? `Last saved on ${new Date(now.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}. ` : ''}You can change this at any time from the bottom of any page. <Link className="link" href="/cookies" onClick={() => box.current?.close()}>Cookie Policy</Link></p>
      </div>
    </dialog>
  );
}
