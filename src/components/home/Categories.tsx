'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { menus, type Category, type MenuId } from '@/data/categories';
import { Arrow, Btn } from '@/components/ui';
import { Sketch } from '@/components/ui/Sketch';
const links = (c: Category) => c.items.filter(i => i[1]);
const TABS: [MenuId, string][] = [['residential', 'Residential'], ['commercial', 'Commercial']];
/** Shop by category: homes on one side, buildings on the other. */
export function Categories() {
  const [id, setId] = useState<MenuId>('residential'); const m = menus[id];
  return (
    <div className="cats">
      <div className="cats__bar"><div className="cats__tabs" role="group" aria-label="Product type">{TABS.map(([k, l]) => <button key={k} type="button" aria-pressed={k === id} onClick={() => setId(k)}>{l}</button>)}</div><Btn href={m.all[1]} variant="line" small>{m.all[0]}</Btn></div>
      <ul className="cats__grid" key={id} data-n={m.list.length}>{m.list.map(c => (
        <li key={c.id}>
          <Link href={c.href} className="cats__top"><span className="cats__img">{c.img ? <Image src={c.img} alt="" sizes="(max-width: 700px) 45vw, 18rem" /> : c.sketch && <Sketch id={c.sketch} />}</span><h3 className="d4">{c.title}</h3><span className="muted">{c.line}</span></Link>
          <ul>{links(c).slice(0, 5).map(([n, h]) => <li key={h}><Link href={h!}>{n}<Arrow /></Link></li>)}{links(c).length > 5 && <li><Link href={c.href}>{links(c).length - 5} more<Arrow /></Link></li>}</ul>
        </li>
      ))}</ul>
    </div>
  );
}
