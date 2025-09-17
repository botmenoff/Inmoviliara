// next.config.js o next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: false,
  images: {
    domains: ['ui-avatars.com', 'rbgfinques.com'],
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '5500', // Cambia este puerto si es diferente en tu entorno
        pathname: '/uploads/**', // Esto permite las rutas tipo /uploads/...
      },
    ],
    unoptimized: true,
  },
  webpack: (config) => {
    config.watchOptions = {
      poll: 500,
      aggregateTimeout: 300,
    };
    return config;
  },
};

export default nextConfig;