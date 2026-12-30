'use client';
import Image from 'next/image';
import Link from 'next/link';
import type { Model } from '@/data/catalog';
import { modelImage } from '@/lib/look';
import { num, tons } from '@/lib/format';
import { Stars } from '@/components/ui';
import { CompareButton } from './CompareButton';

export function ProductCard({ m, eager }: { m: Model; eager?: boolean }) {
  return (
    <article className="pc">
      <Link href={`/air-conditioners/${m.family}?model=${m.id}`} className="pc__link" aria-label={`${m.name}, ${m.code}, ${tons(m.tons)}, ${m.stars} star`} />
      <div className="pc__img"><Image src={modelImage(m)} alt="" sizes="(max-width: 640px) 90vw, (max-width: 1100px) 44vw, 24rem" loading={eager ? 'eager' : 'lazy'} /></div>
      <div className="pc__head"><h3 className="d4">{m.name}</h3><Stars n={m.stars} /></div>
      <p className="small muted num pc__code">{m.code}</p>
      <dl className="pc__dl">
        <div><dt>Size</dt><dd>{tons(m.tons)}</dd></div>
        <div><dt>ISEER</dt><dd className="num">{m.iseer}</dd></div>
        <div><dt>Units a year</dt><dd className="num">{num(m.kwh)}</dd></div>
        <div><dt>Cooling</dt><dd className="num">{num(m.watts / 1000, 2)} kW</dd></div>
      </dl>
      <CompareButton id={m.id} name={`${m.name} ${m.code}`} />
    </article>
  );
}
