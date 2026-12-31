import Image from 'next/image';
import Link from 'next/link';
import { tables, type Line } from '@/data/commercial';
import { bodyCard } from '@/media/bodies';
import type { ReactNode } from 'react';
import type { Listing } from '@/data/listings';
import { linePhotos } from '@/media/pick';
import { Arrow } from '@/components/ui';
import '@/components/home/range.css';
import './line.css';
/** Cards for a set of commercial product lines. */
/** A card for a product we have no catalogue for: a symbol instead of a picture. */
export const More = ({ l, as: H = 'h4' }: { l: Listing; as?: 'h3' | 'h4' }) => <li style={{ display: 'grid' }}><Link href={`/more/${l.id}`} className="tile tile--cut"><div className="tile__img"><Image src={linePhotos(l.id)[0].img} alt="" sizes="(max-width: 640px) 80vw, 20rem" /></div><div className="tile__txt"><H className="d4">{l.name}</H><p className="muted">{l.line}</p><p className="tile__facts small"><span>{l.kind}</span><Arrow /></p></div></Link></li>;
export function Kit({ list, as: H = 'h4', children }: { list: Line[]; as?: 'h3' | 'h4'; children?: ReactNode }) {
  return <ul className="kit">{list.map(l => { const n = tables[l.id].rows.length; return <li key={l.id} style={{ display: 'grid' }}><Link href={`/business/${l.id}`} className="tile tile--cut"><div className="tile__img"><Image src={linePhotos(l.id)[0]?.img ?? bodyCard[l.body]} alt="" sizes="(max-width: 640px) 80vw, 20rem" /></div><div className="tile__txt"><H className="d4">{l.name}</H><p className="muted">{l.line}</p><p className="tile__facts small"><span>{n} {n === 1 ? 'model' : 'models'}</span><Arrow /></p></div></Link></li>; })}{children}</ul>;
}
