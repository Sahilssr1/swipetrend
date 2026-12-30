import type { MetadataRoute } from 'next';
import { site } from '@/data/site';
/** Crawling stays allowed so search engines can see the noindex tag when indexing is off. */
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: '*', allow: '/' }, ...(site.indexable && { sitemap: `${site.url}/sitemap.xml` }) }; }
