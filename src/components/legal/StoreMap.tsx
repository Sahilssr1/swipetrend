'use client';
import { choose, useChoices } from '@/lib/consent';
import { site } from '@/data/site';
/** The Google map loads only after the visitor agrees, and goes away again if they change their mind. */
export function StoreMap() {
  const { map } = useChoices();
  return map ? <div className="ct__frame"><p>If the map doesn’t load, <a className="link" href={site.store.map} target="_blank" rel="noreferrer">open it in Google Maps</a>.</p><iframe src={site.store.embed} title="Google map showing the Swipetrend store in Patna" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><button type="button" className="btn btn--line btn--sm ct__off" onClick={() => choose(false)}>Turn the map off</button></div>
    : <div className="ct__frame ct__ask4"><div><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s7-6.3 7-11.5a7 7 0 0 0-14 0C5 14.7 12 21 12 21ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" /></svg><p className="d4">{site.store.lines.join(', ')} 801105</p><div className="btns"><button type="button" className="btn btn--brand" onClick={() => choose(true)}>Show the map here</button><a className="btn btn--line" href={site.store.map} target="_blank" rel="noreferrer">Open Google Maps</a></div><p className="small muted">The map comes from Google. If you show it, Google receives your IP address and may set its own cookies. You can turn it off again.</p></div></div>;
}
