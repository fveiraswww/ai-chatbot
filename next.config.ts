import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    ppr: true,
  },
  images: {
    remotePatterns: [
      {
        hostname: 'avatar.vercel.sh',
      },
      {
        hostname: 's3.amazonaws.com',
      },
      {
        hostname: '*.s3.amazonaws.com',
      },
      {
        hostname: '*.s3.*.amazonaws.com',
      },
    ],
  },
};

export default nextConfig;
