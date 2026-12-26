import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // enables "use cache" and partial prerendering
  cacheComponents: true,
  // links prefetch only the static shell of a route
  partialPrefetching: true,
  experimental: {
    serverActions: { bodySizeLimit: '5mb' },
    authInterrupts: true
  },
  images: {
    remotePatterns: [
      {
        // local supabase
        protocol: 'http',
        hostname: '127.0.0.1',
        port: '54321',
        pathname: '/storage/v1/object/sign/make-it-job/**'
      },
      {
        // github avatars
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com'
      },
      {
        // google avatars
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com'
      }
    ]
  }
};

export default nextConfig;
