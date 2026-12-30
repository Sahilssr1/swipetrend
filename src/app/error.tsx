'use client';
import { useEffect } from 'react';
import { site } from '@/data/site';
import './pages.css';
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return <div className="state"><div className="wrap"><h1 className="d1">This page tripped.</h1><p className="lead" style={{ color: 'var(--ink)' }}>Something went wrong while loading it. Try again, or call us on <a href={site.phones[0].href}>{site.phones[0].label}</a> if you need help with an AC.</p><div className="btns"><button className="btn" onClick={reset}>Try again</button></div></div></div>;
}
