// Pages are prerendered, so scripts cannot carry a per-request nonce. Inline
// scripts stay allowed; every other source is limited to this site and the
// two services the pages call: Web3Forms (form delivery) and Google Analytics.
// Preview deployments also allow the Vercel comment toolbar.
const preview = process.env.VERCEL_ENV === 'preview';
const dev = process.env.NODE_ENV === 'development';
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com${preview ? ' https://vercel.live' : ''}${dev ? " 'unsafe-eval'" : ''}`,
  `style-src 'self' 'unsafe-inline'${preview ? ' https://vercel.live' : ''}`,
  `img-src 'self' data: https://www.googletagmanager.com https://*.google-analytics.com${preview ? ' blob: https://vercel.live https://vercel.com' : ''}`,
  `font-src 'self' data:${preview ? ' https://vercel.live https://assets.vercel.com' : ''}`,
  `connect-src 'self' https://api.web3forms.com https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com${preview ? ' https://vercel.live wss://ws-us3.pusher.com' : ''}${dev ? ' ws:' : ''}`,
  `frame-src 'self'${preview ? ' https://vercel.live' : ''}`,
  // /review frames the home page on previews, so same-origin framing stays allowed.
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ');

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    // Match only the three corporate aliases. Keep preview URLs and local
    // builds reachable, and preserve the original path and search parameters.
    const aliases = ['trapiermanagement.org', 'www.trapiermanagement.org', 'www.trapiermanagement.com'];
    return aliases.map(host => ({
      source: '/:path*',
      has: [{ type: 'host', value: host.replaceAll('.', '\\.') }],
      destination: 'https://trapiermanagement.com/:path*',
      permanent: true,
    }));
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Content-Security-Policy', value: csp },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }];
  },
};

module.exports = nextConfig;
