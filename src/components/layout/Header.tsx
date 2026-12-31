'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { nav } from '@/data/site';
import { Logo } from '@/components/ui/Logo';
import { Arrow } from '@/components/ui';
import { menus, type MenuId } from '@/data/categories';
import { Mega } from './Mega';
import { Thumb } from './Thumb';
import { MenuIcon } from './MenuIcon';
import { useCompare } from '@/lib/compare';
import './header.css';

const Chevron = () => <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="chev" aria-hidden="true"><path d="m1.5 1.5 4.5 4.5 4.5-4.5" /></svg>;
export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<MenuId | null>(null); const [sub, setSub] = useState<MenuId | null>(null); const timer = useRef<ReturnType<typeof setTimeout>>(undefined); const bar = useRef<HTMLElement>(null);
  const [solid, setSolid] = useState(false);
  const [seenPath, setSeenPath] = useState(path);
  const { ids } = useCompare();
  const btn = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  if (seenPath !== path) { setSeenPath(path); setOpen(false); setMega(null); }

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const trigger = btn.current;
    window.__lenis?.stop(); document.documentElement.style.overflow = 'hidden';
    menu.current?.querySelector<HTMLElement>('a, button')?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); trigger?.focus(); }
      if (e.key !== 'Tab') return;
      const f = [trigger!, ...[...menu.current!.querySelectorAll<HTMLElement>('a, button')].filter(x => !x.closest('[inert]'))];
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
    };
    const mq = window.matchMedia('(min-width: 1121px)'); const close = () => mq.matches && setOpen(false);
    document.addEventListener('keydown', key); mq.addEventListener('change', close);
    return () => { document.removeEventListener('keydown', key); mq.removeEventListener('change', close); window.__lenis?.start(); document.documentElement.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    if (!mega) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMega(null); bar.current?.querySelector<HTMLElement>(`[data-menu='${mega}']`)?.focus(); } };
    const out = (e: Event) => { if (!bar.current?.contains(e.target as Node)) setMega(null); };
    document.addEventListener('keydown', key); document.addEventListener('pointerdown', out); document.addEventListener('focusin', out);
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', out); document.removeEventListener('focusin', out); };
  }, [mega]);
  // A mouse opens the menus by pointing; a short wait stops them flickering on the way past.
  const point = (id: MenuId | null, e: React.PointerEvent) => { if (e.pointerType !== 'mouse') return; clearTimeout(timer.current); timer.current = setTimeout(() => setMega(id), id && mega ? 60 : 160); };
  const active = (href: string) => path === href || path.startsWith(`${href}/`);
  return (
    <header ref={bar} className="hdr" data-solid={solid || open || mega || undefined} onPointerLeave={e => point(null, e)}>
      <div className="hdr__bar wrap">
        <Link href="/" className="hdr__logo" aria-label="Swipetrend, home"><Logo /></Link>
        <nav aria-label="Main" className="hdr__nav">
          {nav.map(n => 'menu' in n
            ? <button key={n.href} type="button" data-menu={n.menu} aria-expanded={mega === n.menu} aria-controls="mega" data-current={active(n.href) || undefined} onPointerEnter={e => point(n.menu, e)} onClick={() => { clearTimeout(timer.current); setMega(mega === n.menu ? null : n.menu); }}>{n.label}<Chevron /></button>
            : <Link key={n.href} href={n.href} onPointerEnter={e => point(null, e)} aria-current={active(n.href) ? 'page' : undefined}>{n.label}</Link>)}
        </nav>
        <div className="hdr__end">
          <Link href="/compare" className="hdr__cmp" aria-label={`Compare models, ${ids.length} selected`}>Compare{ids.length > 0 && <b className="num">{ids.length}</b>}</Link>
          <Link href="/contact" className="btn btn--brand btn--sm hdr__cta">Get a quote</Link>
          <button ref={btn} className="hdr__burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(o => !o)}><span className="sr">{open ? 'Close menu' : 'Open menu'}</span><i /><i /><i /></button>
        </div>
      </div>
      <AnimatePresence>
        {mega && <motion.div id="mega" className="mega" data-lenis-prevent onPointerEnter={() => clearTimeout(timer.current)} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}><Mega id={mega} close={() => setMega(null)} /></motion.div>}
      </AnimatePresence>
      <AnimatePresence>
        {open && (
          <motion.div id="menu" ref={menu} className="menu" data-lenis-prevent initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <nav aria-label="Menu" className="wrap">
              <ul className="menu__list">
                {nav.map((n, i) => (
                  <motion.li key={n.href} initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.05, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
                    {'menu' in n ? <>
                      <button type="button" className="menu__row" aria-expanded={sub === n.menu} data-current={active(n.href) || undefined} onClick={e => { const row = e.currentTarget; setSub(sub === n.menu ? null : n.menu); setTimeout(() => row.scrollIntoView({ block: 'start', behavior: 'smooth' }), 420); }}>
                      <span className="menu__icon"><MenuIcon href={n.href} /></span>
                      <span className="menu__text"><b>{n.label}</b><span>{n.hint}</span></span>
                      <span className="menu__arrow menu__arrow--v" aria-hidden="true"><Chevron /></span>
                      </button>
                      <div className="menu__sub" data-open={sub === n.menu || undefined} inert={sub !== n.menu}><div>
                        {menus[n.menu].list.map(c => <div key={c.id} className="menu__cat"><Link href={c.href} onClick={() => setOpen(false)}><b>{c.title}</b></Link><p>{c.items.map(([l, h, t, tag]) => h ? <Link key={l} href={h} onClick={() => setOpen(false)}><Thumb id={t} /><span>{l}{tag && <> <em className="tag-new">{tag}</em></>}</span></Link> : <span key={l} className="menu__subh">{l}</span>)}</p></div>)}
                        <Link href={menus[n.menu].all[1]} className="menu__all" onClick={() => setOpen(false)}>{menus[n.menu].all[0]} <Arrow /></Link>
                      </div></div>
                    </> : (
                    <Link href={n.href} className="menu__row" aria-current={active(n.href) ? 'page' : undefined} onClick={() => setOpen(false)}>
                      <span className="menu__icon"><MenuIcon href={n.href} /></span>
                      <span className="menu__text"><b>{n.label}</b><span>{n.hint}</span></span>
                      <span className="menu__arrow" aria-hidden="true"><Arrow /></span>
                    </Link>
                    )}
                  </motion.li>
                ))}
              </ul>
              <motion.div className="menu__end" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + nav.length * 0.05, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
                <div className="menu__foot">
                  <Link href="/size-finder" onClick={() => setOpen(false)}>Find your size</Link>
                  <Link href="/compare" onClick={() => setOpen(false)}>Compare</Link>
                  <Link href="/support" onClick={() => setOpen(false)}>Support</Link>
                  <Link href="/faqs" onClick={() => setOpen(false)}>FAQs</Link>
                </div>
                <Link href="/contact" className="btn btn--brand menu__cta" onClick={() => setOpen(false)}>Get a quote</Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
