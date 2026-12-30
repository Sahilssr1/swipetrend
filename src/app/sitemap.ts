import type { MetadataRoute } from 'next';
import { families } from '@/data/catalog';
import { lines } from '@/data/commercial';
import { site } from '@/data/site';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/air-conditioners', ...families.map(f => `/air-conditioners/${f.id}`), '/showroom', '/services', '/projects', '/technology', '/features', '/aircloud-go', '/size-finder', '/compare', '/business', ...lines.map(l => `/business/${l.id}`), '/about', '/support', '/faqs', '/contact', '/about-this-site', '/privacy'].map(p => ({ url: site.url + p }));
}
