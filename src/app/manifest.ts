import type { MetadataRoute } from 'next';
import { site } from '@/data/site';
export default function manifest(): MetadataRoute.Manifest { return { name: `${site.name}, Hitachi AC store in Patna`, short_name: site.name, description: site.description, start_url: '/', display: 'browser', background_color: '#f6f6f4', theme_color: '#191919', lang: 'en-IN', icons: [{ src: '/logo-512.png', sizes: '512x512', type: 'image/png' }] }; }
