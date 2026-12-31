import type { ReactNode } from 'react';
/** Line icons for the menu rows, on a 24 px grid. */
const I: Record<string, ReactNode> = {
  '/air-conditioners': <><rect x="3" y="5" width="18" height="8" rx="2" /><path d="M6 10h9M7 16.5c0 1.5-1.5 1.5-1.5 3M12 16.5v3M17 16.5c0 1.5 1.5 1.5 1.5 3" /></>,
  '/showroom': <><path d="M4 9.5 5.5 4h13L20 9.5M5 11v9h14v-9" /><path d="M4 9.5a2.65 2.65 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.65 2.65 0 0 0 5.3 0M10 20v-5h4v5" /></>,
  '/services': <path d="M14.6 6.6a4 4 0 0 1 5-2.2l-2.7 2.7.5 2 2 .5 2.1-2.4a4 4 0 0 1-5.4 4.4l-7.6 7.7a2 2 0 0 1-2.8-2.8l7.7-7.6a4 4 0 0 1 1.2-2.3Z" />,
  '/projects': <><path d="M4 20V6l8-3v17M12 9l8 2.5V20M2.5 20h19" /><path d="M7 9h2M7 12.5h2M7 16h2M15.5 14h1.5M15.5 17h1.5" /></>,
  '/business': <><rect x="3" y="7.5" width="18" height="12" rx="2" /><path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5M3 12.5h18M12 11.5v2" /></>,
  '/technology': <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5M4 11l3.4-.9L6.5 6.7M20 13l-3.4.9.9 3.4M20 11l-3.4-.9.9-3.4M4 13l3.4.9-.9 3.4" />,
  '/about': <><circle cx="12" cy="8" r="3.6" /><path d="M4.8 20c.6-3.8 3.4-6 7.2-6s6.6 2.2 7.2 6" /></>,
};
export function MenuIcon({ href }: { href: string }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{I[href]}</svg>;
}
