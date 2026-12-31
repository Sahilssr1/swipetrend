import Image from 'next/image';
import type { Photo } from '@/media/photos';
import { Words } from './Words';
import './shots.css';
/** A wall of Hitachi's own photos: products on white, rooms edge to edge. */
export function Shots({ list, title = 'Photos', id = 'photos', bare }: { list: Photo[]; title?: string; id?: string; bare?: boolean }) {
  if (!list.length) return null;
  const grid = <ul className="shots">{list.map(p => <li key={p.img.src} data-kind={p.kind}><Image src={p.img} alt={p.alt} sizes="(max-width: 760px) 92vw, 46vw" /></li>)}</ul>;
  if (!bare && list.length === 1) return <section className="sec" aria-labelledby={id}><div className="wrap split"><h2 id={id} className="d2"><Words>{list[0].kind === 'room' ? 'In use' : 'A closer look'}</Words></h2>{grid}</div></section>;
  return bare ? grid : <section className="sec" aria-labelledby={id}><div className="wrap"><h2 id={id} className="d2" style={{ marginBottom: '2rem' }}><Words>{title}</Words></h2>{grid}</div></section>;
}
