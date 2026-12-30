import type Lenis from 'lenis';

/** Ties section headings to Lenis: each word rises and darkens with the glide itself, not on a timer.
 *  Headings only move forward, so scrolling back never hides text. Nothing runs while the page is still. */
interface Line { el: HTMLElement; words: HTMLElement[]; p: number }
const START = 0.98, END = 0.66; // share of the window height at which a heading starts and finishes arriving
const lines = new Map<Element, Line>(); const near = new Set<Line>();
let io: IntersectionObserver | undefined; let bound: Lenis | undefined;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
function paint(l: Line) {
  const n = l.words.length, spread = 0.6;
  l.words.forEach((w, i) => {
    const t = clamp((l.p - (n > 1 ? (i / (n - 1)) * spread : 0)) / (1 - spread)); const e = 1 - (1 - t) ** 3;
    w.style.opacity = String(0.1 + 0.9 * e); w.style.transform = t < 1 ? `translate3d(0, ${((1 - e) * 0.55).toFixed(3)}em, 0)` : 'none';
  });
}
function finish(l: Line) {
  l.words.forEach(w => { w.style.opacity = ''; w.style.transform = ''; });
  l.el.dataset.words = ''; near.delete(l); lines.delete(l.el); io?.unobserve(l.el);
}
function update() {
  if (!near.size) return;
  const vh = window.innerHeight, y = window.scrollY, max = document.documentElement.scrollHeight - vh;
  const next = [...near].map(l => {
    const top = l.el.getBoundingClientRect().top + y; const b = Math.min(top - vh * END, max - 2), a = Math.min(top - vh * START, b - vh * 0.2);
    return [l, clamp((y - a) / (b - a))] as const;
  });
  for (const [l, p] of next) { if (p <= l.p) continue; l.p = p; if (p >= 1) finish(l); else paint(l); }
}
export function watchHeading(el: HTMLElement) {
  const id = requestAnimationFrame(() => {
    const lenis = window.__lenis; // absent for reduced motion: the heading simply stays put
    if (!lenis || el.getBoundingClientRect().top < window.innerHeight * 0.95) return;
    if (bound !== lenis) { bound = lenis; lenis.on('scroll', update); }
    if (!io) {
      io = new IntersectionObserver(es => { for (const e of es) { const l = lines.get(e.target); if (!l) continue; if (e.isIntersecting) near.add(l); else near.delete(l); } update(); }, { rootMargin: '0px 0px 10% 0px' });
      window.addEventListener('beforeprint', () => lines.forEach(finish));
      window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => lines.forEach(finish));
    }
    const l: Line = { el, words: [...el.querySelectorAll<HTMLElement>('.w')], p: 0 };
    lines.set(el, l); el.dataset.words = 'on'; paint(l); io.observe(el);
  });
  return () => { cancelAnimationFrame(id); const l = lines.get(el); if (l) finish(l); };
}
