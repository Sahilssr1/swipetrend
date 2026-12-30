import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Archivo } from 'next/font/google';
import { site } from '@/data/site';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CompareTray } from '@/components/layout/CompareTray';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import './globals.css';
import '@/components/product/product.css';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Split, window and cassette ACs`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: 'website', siteName: `${site.name} (design concept)`, locale: 'en_IN', title: site.name, description: site.description, url: '/' },
  twitter: { card: 'summary_large_image' },
  robots: site.indexable ? undefined : { index: false, follow: false },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: '#12171a', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={archivo.variable}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <SmoothScroll />
        <Header />
        <main id="main" tabIndex={-1} style={{ outline: 'none' }}>{children}</main>
        <CompareTray />
        <Footer />
      </body>
    </html>
  );
}
