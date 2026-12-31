import Image from 'next/image';
import Link from 'next/link';
import { menus, type MenuId } from '@/data/categories';
import { Arrow } from '@/components/ui';
/** The desktop drop-down: one column per category. */
export function Mega({ id, close }: { id: MenuId; close: () => void }) {
  const m = menus[id];
  return (
    <div className="mega__in wrap">
      <ul className="mega__cols" data-n={m.list.length} data-menu={id}>{m.list.map(c => (
        <li key={c.id} data-id={c.id} data-long={c.items.length > 8 || undefined}>
          <Link href={c.href} className="mega__cat" onClick={close}><span className="mega__img"><Image src={c.img} alt="" sizes="11rem" /></span><b>{c.title}</b><span>{c.line}</span></Link>
          <ul>{c.items.map(([n, h]) => h ? <li key={n}><Link href={h} onClick={close}>{n}</Link></li> : <li key={n} className="mega__sub">{n}</li>)}</ul>
        </li>
      ))}</ul>
      <div className="mega__foot"><Link href={m.all[1]} className="mega__all" onClick={close}>{m.all[0]} <Arrow /></Link><Link href={m.extra[1]} onClick={close}>{m.extra[0]}</Link></div>
    </div>
  );
}
