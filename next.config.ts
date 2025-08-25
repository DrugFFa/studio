import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/tutorials/:slug',
        destination: '/learn/tutorials/:slug',
        permanent: true,
      },
      {
        source: '/app',
        destination: '/learn',
        permanent: true,
      }
    ]
  },
};

export default nextConfig;
