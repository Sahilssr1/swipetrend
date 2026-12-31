'use client';
import { useSyncExternalStore } from 'react';
/** The visitor's privacy choices, kept on their own device. Everything optional is off until they turn it on. Raise VERSION when the choices change, so people are asked again. */
const KEY = 'privacy-choices', VERSION = 1;
export interface Choices { map: boolean; at: string | null }
const NONE: Choices = { map: false, at: null };
let cache: Choices | null = null; const subs = new Set<() => void>();
const read = () => { if (cache) return cache; try { const v = JSON.parse(localStorage.getItem(KEY) ?? 'null'); cache = v?.v === VERSION ? { map: v.map === true, at: String(v.at) } : NONE; } catch { cache = NONE; } return cache; };
export function choose(map: boolean) { cache = { map, at: new Date().toISOString() }; try { localStorage.setItem(KEY, JSON.stringify({ v: VERSION, ...cache })); } catch { /* storage blocked: the choice lasts for this visit */ } subs.forEach(f => f()); }
const subscribe = (f: () => void) => { const other = (e: StorageEvent) => { if (e.key === KEY) { cache = null; f(); } }; subs.add(f); window.addEventListener('storage', other); return () => { subs.delete(f); window.removeEventListener('storage', other); }; };
export const useChoices = () => useSyncExternalStore(subscribe, read, () => NONE);
export const openChoices = () => window.dispatchEvent(new Event('privacy-choices'));
