'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { nav } from '@/data/site';
import { Logo } from '@/components/ui/Logo';
import { Arrow } from '@/components/ui';
import { MenuIcon } from './MenuIcon';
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
    const mq = window.matchMedia('(min-width: 1121px)'); const close = () => mq.matches && setOpen(false);
    document.addEventListener('keydown', key); mq.addEventListener('change', close);
    return () => { document.removeEventListener('keydown', key); mq.removeEventListener('change', close); window.__lenis?.start(); document.documentElement.style.overflow = ''; };
  }, [open]);

  const active = (href: string) => path === href || path.startsWith(`${href}/`);
  return (
    <header className="hdr" data-solid={solid || open || undefined}>
      <div className="hdr__bar wrap">
        <Link href="/" className="hdr__logo" aria-label="Swipetrend, home"><Logo /></Link>
        <nav aria-label="Main" className="hdr__nav">
          {nav.map(n => <Link key={n.href} href={n.href} aria-current={active(n.href) ? 'page' : undefined}>{n.label}</Link>)}
        </nav>
        <div className="hdr__end">
          <Link href="/compare" className="hdr__cmp" aria-label={`Compare models, ${ids.length} selected`}>Compare{ids.length > 0 && <b className="num">{ids.length}</b>}</Link>
          <Link href="/contact" className="btn btn--brand btn--sm hdr__cta">Get a quote</Link>
          <button ref={btn} className="hdr__burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(o => !o)}><span className="sr">{open ? 'Close menu' : 'Open menu'}</span><i /><i /><i /></button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div id="menu" ref={menu} className="menu" data-lenis-prevent initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <nav aria-label="Menu" className="wrap">
              <ul className="menu__list">
                {nav.map((n, i) => (
                  <motion.li key={n.href} initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.05, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
                    <Link href={n.href} className="menu__row" aria-current={active(n.href) ? 'page' : undefined} onClick={() => setOpen(false)}>
                      <span className="menu__icon"><MenuIcon href={n.href} /></span>
                      <span className="menu__text"><b>{n.label}</b><span>{n.hint}</span></span>
                      <span className="menu__arrow" aria-hidden="true"><Arrow /></span>
                    </Link>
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
