'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { nav, site } from '@/data/site';
import { useCompare } from '@/lib/compare';
import './header.css';

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [seenPath, setSeenPath] = useState(path);
  const { ids } = useCompare();
  const btn = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  if (seenPath !== path) { setSeenPath(path); setOpen(false); }

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const trigger = btn.current;
    window.__lenis?.stop(); document.documentElement.style.overflow = 'hidden';
    menu.current?.querySelector('a')?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); trigger?.focus(); }
      if (e.key !== 'Tab') return;
      const f = [trigger!, ...menu.current!.querySelectorAll<HTMLElement>('a')];
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
    };
    const mq = window.matchMedia('(min-width: 1025px)'); const close = () => mq.matches && setOpen(false);
    document.addEventListener('keydown', key); mq.addEventListener('change', close);
    return () => { document.removeEventListener('keydown', key); mq.removeEventListener('change', close); window.__lenis?.start(); document.documentElement.style.overflow = ''; };
  }, [open]);

  const active = (href: string) => path === href || path.startsWith(`${href}/`);
  return (
    <header className="hdr" data-solid={solid || open || undefined}>
      {site.concept && (
        <p className="hdr__note"><span>Independent design concept, not the official Hitachi website.</span> <a href={site.official} target="_blank" rel="noreferrer">Go to the official site<span className="sr"> (opens in a new tab)</span></a></p>
      )}
      <div className="hdr__bar wrap">
        <Link href="/" className="hdr__logo" aria-label="Hitachi Air Conditioners, home">Hitachi <span>Air Conditioners</span></Link>
        <nav aria-label="Main" className="hdr__nav">
          {nav.map(n => <Link key={n.href} href={n.href} aria-current={active(n.href) ? 'page' : undefined}>{n.label}</Link>)}
        </nav>
        <div className="hdr__end">
          <Link href="/compare" className="hdr__cmp" aria-label={`Compare models, ${ids.length} selected`}>Compare{ids.length > 0 && <b className="num">{ids.length}</b>}</Link>
          <Link href="/size-finder" className="btn btn--red btn--sm hdr__cta">Find your size</Link>
          <button ref={btn} className="hdr__burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(o => !o)}><span className="sr">{open ? 'Close menu' : 'Open menu'}</span><i /><i /></button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div id="menu" ref={menu} className="menu" data-lenis-prevent initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.55, ease: [0.2, 0.7, 0.1, 1] }}>
            <nav aria-label="Menu" className="wrap">
              <ul>
                {[{ href: '/', label: 'Home' }, ...nav].map((n, i) => (
                  <motion.li key={n.href} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + i * 0.04, duration: 0.5, ease: [0.2, 0.7, 0.1, 1] }}>
                    <Link href={n.href} aria-current={path === n.href ? 'page' : undefined} onClick={() => setOpen(false)}>{n.label}</Link>
                  </motion.li>
                ))}
              </ul>
              <div className="menu__foot">
                <Link href="/size-finder" onClick={() => setOpen(false)}>Find your size</Link>
                <Link href="/compare" onClick={() => setOpen(false)}>Compare models</Link>
                <Link href="/aircloud-go" onClick={() => setOpen(false)}>airCloud Go</Link>
                <Link href="/faqs" onClick={() => setOpen(false)}>FAQs</Link>
                <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
