'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '@/lib/hooks';

declare global { interface Window { __lenis?: Lenis } }

/** Lenis drives native scroll from GSAP's ticker so ScrollTrigger stays in step. Off for reduced motion and touch. */
export function SmoothScroll() {
  const reduced = useReducedMotion();
  const path = usePathname();
  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: 0 } });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); delete window.__lenis; };
  }, [reduced]);
  useEffect(() => {
    if (!window.location.hash) window.__lenis?.scrollTo(0, { immediate: true, force: true });
    const id = setTimeout(() => { window.__lenis?.resize(); ScrollTrigger.refresh();
      // a link to a section on another page: go there once the page has its full height
      const el = window.location.hash && document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (el && Math.abs(el.getBoundingClientRect().top - 90) > 40) { if (window.__lenis) window.__lenis.scrollTo(el, { immediate: true, force: true }); else el.scrollIntoView(); }
    }, 400);
    return () => clearTimeout(id);
  }, [path]);
  return null;
}
