import type { Metadata } from 'next';
import { Btn } from '@/components/ui';
import './pages.css';
export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };
export default function NotFound() {
  return <div className="state"><div className="wrap"><h1 className="d1">404°. Far too hot.</h1><p className="lead" style={{ color: 'var(--ink)' }}>That page has moved or never existed. The air is better over here.</p><div className="btns"><Btn href="/">Go home</Btn><Btn href="/air-conditioners" variant="line">See the range</Btn></div></div></div>;
}
