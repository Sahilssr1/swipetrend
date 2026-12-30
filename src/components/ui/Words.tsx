'use client';
import { Children, useEffect, useRef, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { watchHeading } from '@/lib/textMotion';
import './words.css';
/** Splits heading text into words that lift into place as Lenis scrolls. Plain, readable text without JavaScript. */
export function Words({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null); const path = usePathname();
  useEffect(() => watchHeading(ref.current!), [path]);
  return <span ref={ref} data-words="">{Children.map(children, c => typeof c === 'string' || typeof c === 'number' ? String(c).split(/(\s+)/).map((w, i) => (w.trim() ? <span key={i} className="w">{w}</span> : w && ' ')) : c)}</span>;
}
