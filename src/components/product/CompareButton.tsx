'use client';
import { MAX, useCompare } from '@/lib/compare';
export function CompareButton({ id, name, className = 'pc__cmp' }: { id: string; name: string; className?: string }) {
  const { has, toggle, full } = useCompare(); const on = has(id);
  return <button type="button" className={className} aria-pressed={on} disabled={!on && full} onClick={() => toggle(id)} title={!on && full ? `You can compare up to ${MAX}` : undefined}><i aria-hidden="true" />{on ? 'Added to compare' : 'Compare'}<span className="sr"> {name}</span></button>;
}
