'use client';
import { useSyncExternalStore } from 'react';
import { modelById } from '@/data/catalog';

const KEY = 'compare';
export const MAX = 4;
const EMPTY: string[] = [];
let cache: string[] | null = null;
const listeners = new Set<() => void>();

const read = () => {
  if (cache) return cache;
  try { const v = JSON.parse(localStorage.getItem(KEY) ?? '[]'); cache = Array.isArray(v) ? v.filter(id => typeof id === 'string' && modelById(id)).slice(0, MAX) : []; } catch { cache = []; }
  return cache;
};
const write = (ids: string[]) => {
  cache = ids;
  try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch { /* storage can be blocked; the list still works for this visit */ }
  listeners.forEach(l => l());
};
const subscribe = (cb: () => void) => {
  const onStorage = (e: StorageEvent) => { if (e.key === KEY) { cache = null; cb(); } };
  listeners.add(cb); window.addEventListener('storage', onStorage);
  return () => { listeners.delete(cb); window.removeEventListener('storage', onStorage); };
};
export function useCompare() {
  const ids = useSyncExternalStore(subscribe, read, () => EMPTY);
  return {
    ids,
    full: ids.length >= MAX,
    has: (id: string) => ids.includes(id),
    toggle: (id: string) => write(ids.includes(id) ? ids.filter(x => x !== id) : ids.length < MAX ? [...ids, id] : ids),
    set: write,
    clear: () => write([]),
  };
}
