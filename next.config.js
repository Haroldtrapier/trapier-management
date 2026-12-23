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
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }];
  },
};

module.exports = nextConfig;
