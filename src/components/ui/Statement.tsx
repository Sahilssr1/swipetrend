'use client';
import ScrollReveal from '@/components/reactbits/ScrollReveal';
import { useReducedMotion } from '@/lib/hooks';
import './statement.css';
export function Statement({ children }: { children: string }) {
  const reduced = useReducedMotion();
  if (reduced) return <h2 className="stmt d2">{children}</h2>;
  return <ScrollReveal containerClassName="stmt" textClassName="d2 stmt__t" baseOpacity={0.14} baseRotation={0} enableBlur={false} wordAnimationEnd="bottom 62%">{children}</ScrollReveal>;
}
