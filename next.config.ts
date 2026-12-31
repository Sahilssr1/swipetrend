import type { NextConfig } from 'next';

const config: NextConfig = {
  poweredByHeader: false,
  images: { formats: ['image/avif', 'image/webp'], qualities: [75, 85] },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      { source: '/:file(ac.glb|marble.webp|silver.webp)', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }] },
    ];
  },
  async redirects() {
    return [
      { source: '/products', destination: '/air-conditioners', permanent: true },
      { source: '/more/ducted-high-pressure', destination: '/business#indoor', permanent: false },
      { source: '/privacy-policy', destination: '/privacy', permanent: true }, { source: '/terms-and-conditions', destination: '/terms', permanent: true }, { source: '/cookie-policy', destination: '/cookies', permanent: true },
      { source: '/faq', destination: '/faqs', permanent: true },
    ];
  },
};
export default config;
