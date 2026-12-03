import type { NextConfig } from 'next';

// Flaw on purpose: /plans goes through two redirects before /pricing.
const config: NextConfig = {
  async redirects() {
    return [
      { source: '/prices', destination: '/pricing', permanent: true },
      { source: '/plans', destination: '/pricing-2024', permanent: true },
      { source: '/pricing-2024', destination: '/pricing', permanent: true },
    ];
  },
};
export default config;
