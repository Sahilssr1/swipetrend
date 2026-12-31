import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Outfit } from 'next/font/google';
import { site } from '@/data/site';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CompareTray } from '@/components/layout/CompareTray';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { JsonLd } from '@/components/ui/JsonLd';
import { PrivacyChoices } from '@/components/legal/PrivacyChoices';
import { pageMeta, siteGraph } from '@/lib/seo';
import './globals.css';
import '@/components/product/product.css';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...pageMeta('/'),
  applicationName: site.name,
  category: 'Air conditioning and HVAC',
  robots: site.indexable ? { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } } : { index: false, follow: false },
  // Paste the codes from Google Search Console and Bing Webmaster Tools into these settings on Vercel.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION, other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: '#191919', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={outfit.variable}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <JsonLd data={siteGraph} />
        <SmoothScroll />
        <Header />
        <main id="main" tabIndex={-1} style={{ outline: 'none' }}>{children}</main>
        <CompareTray />
        <Footer />
        <PrivacyChoices />
      </body>
    </html>
  );
}
