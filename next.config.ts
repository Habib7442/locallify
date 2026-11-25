import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    qualities: [70, 75],
  },
  // Client proposals are shared by direct link only: keep them out of
  // search even if a link leaks (the pages also set a robots meta tag).
  async headers() {
    return [
      {
        source: '/pitches/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/pitches',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/privacy',
        destination: '/privacy-policy',
        permanent: true,
      },
      // Legacy /cities local-storefront pages retired in favor of a single,
      // genuinely useful location page (see /web-development-company-silchar).
      {
        source: '/cities/silchar',
        destination: '/web-development-company-silchar',
        permanent: true,
      },
      {
        source: '/cities/:city',
        destination: '/',
        permanent: true,
      },
      // Static blog posts retired; the blog is Sanity-only now.
      ...[
        'what-geo-actually-is-and-how-it-differs-from-seo',
        'metro-city-diagnostics-technical-teardown',
        'local-seo-for-clinics-tier-2-city',
        'how-we-get-clients-into-chatgpt-google-ai-overviews',
        'schema-markup-checklist-every-build',
        'direct-booking-vs-ota-luxuria-grand-case-study',
      ].map((slug) => ({
        source: `/blog/${slug}`,
        destination: '/blog',
        permanent: true,
      })),
      // Domain consolidation: locallify.in (+ www) and bare locallifyagency.com
      // all 301 to the single canonical host, path-preserving.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'locallify.in' }],
        destination: 'https://www.locallifyagency.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.locallify.in' }],
        destination: 'https://www.locallifyagency.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'locallifyagency.com' }],
        destination: 'https://www.locallifyagency.com/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
