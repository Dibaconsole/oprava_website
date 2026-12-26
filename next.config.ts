import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The product demo is a self-contained page: public/demo/index.html, served at /demo
  async rewrites() {
    return [{ source: '/demo', destination: '/demo/index.html' }];
  },
  // Prototype with a mock sign-in: keep it out of search engines
  async headers() {
    return [{ source: '/demo/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }];
  },
};

export default nextConfig;
