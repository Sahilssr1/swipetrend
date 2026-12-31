import type { MetadataRoute } from 'next';
import { site } from '@/data/site';
/** Search and AI answer engines are all welcome; naming them makes that explicit. Crawling stays allowed even when indexing is off, so they can see the noindex tag. */
const answerEngines = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'CCBot'];
export default function robots(): MetadataRoute.Robots { return { rules: [{ userAgent: '*', allow: '/' }, { userAgent: answerEngines, allow: '/' }], ...(site.indexable && { sitemap: `${site.url}/sitemap.xml` }) }; }
