import type { Metadata } from 'next';
import { pages, type PageInfo, type PagePath } from '@/data/pages';
import { site } from '@/data/site';
import door from '@/media/store-front.webp';
import desk from '@/media/store-desk.webp';

/** Share picture for a page, made by studio/og.js. */
export const ogImage = (path: string) => `/og/${path === '/' ? 'home' : path.slice(1).replaceAll('/', '-')}.jpg`;
/** Whole sentences that fit a search result. */
export function clip(text: string, max = 158) {
  let out = ''; for (const s of text.match(/[^.?!]+[.?!]+(?=\s|$)/g) ?? [text]) { if ((out + s).length > max) break; out += s; }
  return out.trim() || `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…`;
}
export function meta(title: string, description: string, path: string): Metadata {
  const image = { url: ogImage(path), width: 1200, height: 630, alt: `${title}, ${site.name}` };
  return { title: { absolute: `${title} | ${site.name}` }, description, alternates: { canonical: path }, openGraph: { type: 'website', siteName: site.name, locale: 'en_IN', title, description, url: path, images: [image] }, twitter: { card: 'summary_large_image', title, description, images: [image.url] } };
}
export const pageMeta = (path: PagePath) => meta(pages[path].title, pages[path].description, path);

/* Structured data. One graph: every page points back to the same company, store and website by @id. */
const id = (x: string) => `${site.url}/#${x}`;
const phones = site.phones.map(p => p.href.slice(4));
const abs = (p: string) => (p.startsWith('http') ? p : site.url + p);
export const org = { '@id': id('organization') }, store = { '@id': id('store') };
export const siteGraph = {
  '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', ...org, name: site.name, legalName: site.legal, url: site.url, logo: { '@type': 'ImageObject', url: `${site.url}/logo-512.png`, width: 512, height: 512 }, image: abs(desk.src), description: site.description, slogan: site.tagline, foundingDate: '2022', numberOfEmployees: { '@type': 'QuantitativeValue', minValue: 20 }, email: site.email, telephone: phones[0],
      address: { '@type': 'PostalAddress', streetAddress: site.office.lines[0], addressLocality: 'Patna', addressRegion: 'Bihar', postalCode: '800001', addressCountry: 'IN' },
      contactPoint: phones.map(telephone => ({ '@type': 'ContactPoint', telephone, contactType: 'sales', areaServed: 'IN-BR', availableLanguage: ['en', 'hi'] })),
      knowsAbout: ['Air conditioning', 'HVAC', 'VRF systems', 'Ducted air conditioning', 'Hitachi air conditioners'] },
    { '@type': ['HVACBusiness', 'Store'], ...store, name: `${site.name}, Hitachi Exclusive Brand Store`, parentOrganization: org, url: `${site.url}/contact`, image: [abs(door.src), abs(desk.src)], telephone: phones[0], email: site.email,
      address: { '@type': 'PostalAddress', streetAddress: `${site.store.lines[0]}, ${site.store.lines[1]}`, addressLocality: 'Patna', addressRegion: 'Bihar', postalCode: '801105', addressCountry: 'IN' },
      hasMap: site.store.map, brand: { '@type': 'Brand', name: 'Hitachi' }, areaServed: [{ '@type': 'City', name: 'Patna' }, { '@type': 'State', name: 'Bihar' }] },
    { '@type': 'WebSite', '@id': id('website'), url: site.url, name: site.name, alternateName: site.legal, inLanguage: 'en-IN', publisher: org },
  ],
};
export const crumbs = (items: [string, string][]) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site.url + (path === '/' ? '' : path) })),
});
export const faqLd = (items: { q: string; a: string }[]) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
export const pageLd = (path: PagePath) => {
  const p: PageInfo = pages[path];
  return { '@context': 'https://schema.org', '@type': p.type ?? 'WebPage', '@id': `${site.url}${path}#page`, url: site.url + (path === '/' ? '' : path), name: p.title, description: p.description, inLanguage: 'en-IN', isPartOf: { '@id': id('website') }, about: org, primaryImageOfPage: site.url + ogImage(path) };
};
