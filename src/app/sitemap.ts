import type { MetadataRoute } from 'next';
import { families } from '@/data/catalog';
import { lines } from '@/data/commercial';
import { listings } from '@/data/listings';
import { pages } from '@/data/pages';
import { site } from '@/data/site';
import { ogImage } from '@/lib/seo';
export default function sitemap(): MetadataRoute.Sitemap {
  const all = [...Object.keys(pages), ...families.map(f => `/air-conditioners/${f.id}`), ...lines.map(l => `/business/${l.id}`), ...listings.map(l => `/more/${l.id}`)];
  return all.map(p => ({ url: p === '/' ? site.url : site.url + p, lastModified: site.updated, images: [site.url + ogImage(p)] }));
}
