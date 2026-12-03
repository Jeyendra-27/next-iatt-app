const isDev = process.env.NODE_ENV === 'development';

// Vercel preview and development deployments must never be indexed. Fails
// safe: any other value, including a missing VERCEL_ENV, counts as production.
// (Same rule as blockIndexing() in src/lib/site.js.)
const blockIndexing = ['preview', 'development'].includes(process.env.VERCEL_ENV);

// Content Security Policy, sent as Report-Only: browsers log violations in the
// console but block nothing. Switch the header key to Content-Security-Policy
// only after the live site has run without violations (see SEO-PLAN 1E).
// 'unsafe-inline' scripts are needed because every page is static (nonces
// would force per-request rendering). 'unsafe-eval' is only for `next dev`.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data:",
  "connect-src 'self' https://formspree.io",
  "form-action 'self' https://formspree.io",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join('; ');

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Content-Security-Policy-Report-Only', value: csp },
  ...(blockIndexing ? [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] : []),
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Strict Mode double-invokes effects in development, which makes the slide
  // decks re-run their palette/entrance setup twice on mount (visible flash and
  // replayed animations). Turning it off makes dev match the original behaviour.
  reactStrictMode: false,
  output: 'standalone',
  images: {
    // next/image serves resized AVIF/WebP copies; the original files in
    // public/ are untouched and keep their URLs.
    formats: ['image/avif', 'image/webp'],
    qualities: [75],
  },
  // Old URLs from the previous site (see REDIRECTS.md). permanent: true sends
  // 308. Next.js strips a trailing slash first, so "/home/" takes two hops
  // (/home/ -> /home -> /); the owner accepted this on 3 Dec 2026.
  async redirects() {
    return [
      { source: '/home', destination: '/', permanent: true },
      { source: '/index', destination: '/', permanent: true },
      { source: '/about-us', destination: '/about', permanent: true },
      { source: '/data-and-ai-services-2', destination: '/services/ai-ml-solutions', permanent: true },
      { source: '/mobility-services', destination: '/services/mobile-app-development', permanent: true },
    ];
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
