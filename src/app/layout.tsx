import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Outfit } from 'next/font/google';
import { site } from '@/data/site';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CompareTray } from '@/components/layout/CompareTray';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { JsonLd } from '@/components/ui/JsonLd';
import './globals.css';
import '@/components/product/product.css';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Hitachi AC store and HVAC company in Patna`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: 'website', siteName: site.legal, locale: 'en_IN', title: site.name, description: site.description, url: '/' },
  twitter: { card: 'summary_large_image' },
  robots: site.indexable ? undefined : { index: false, follow: false },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: '#191919', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={outfit.variable}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <JsonLd data={{ '@context': 'https://schema.org', '@type': 'HVACBusiness', name: site.legal, url: site.url, description: site.description, slogan: site.tagline, foundingDate: '2022', email: site.email, telephone: site.phones.map(p => p.label), image: `${site.url}/opengraph-image.png`, logo: `${site.url}/icon.png`, areaServed: 'Bihar', address: [{ '@type': 'PostalAddress', streetAddress: `${site.store.lines[0]}, ${site.store.lines[1]}`, addressLocality: 'Patna', addressRegion: 'Bihar', addressCountry: 'IN' }, { '@type': 'PostalAddress', streetAddress: site.office.lines[0], addressLocality: 'Patna', addressRegion: 'Bihar', postalCode: '800001', addressCountry: 'IN' }] }} />
        <SmoothScroll />
        <Header />
        <main id="main" tabIndex={-1} style={{ outline: 'none' }}>{children}</main>
        <CompareTray />
        <Footer />
      </body>
    </html>
  );
}
