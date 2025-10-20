import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['images.unsplash.com'], // Add your image domains here
  },
  experimental: {
    serverActions: true,
  },
};

export default nextConfig;
