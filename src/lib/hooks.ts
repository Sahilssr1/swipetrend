'use client';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';

export function useMedia(query: string, fallback = false) {
  const sub = useCallback(
    (cb: () => void) => { const m = window.matchMedia(query); m.addEventListener('change', cb); return () => m.removeEventListener('change', cb); },
    [query],
  );
  return useSyncExternalStore(sub, () => window.matchMedia(query).matches, () => fallback);
}
export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)');

const noop = () => () => {};
/** False during SSR and hydration, true afterwards. */
export const useMounted = () => useSyncExternalStore(noop, () => true, () => false);

let webgl: boolean | undefined;
export const useWebGL = () =>
  useSyncExternalStore(noop, () => {
    if (webgl === undefined) {
      try { const gl = document.createElement('canvas').getContext('webgl2'); webgl = !!gl; gl?.getExtension('WEBGL_lose_context')?.loseContext(); } catch { webgl = false; }
    }
    return webgl;
  }, () => false);

/** Tracks whether an element is near the viewport. `once` keeps it true after the first hit. */
export function useNear<T extends Element>(margin = '0px', once = false) {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { setNear(e.isIntersecting); if (e.isIntersecting && once) io.disconnect(); }, { rootMargin: margin });
    io.observe(el); return () => io.disconnect();
  }, [margin, once]);
  return [ref, near] as const;
}
