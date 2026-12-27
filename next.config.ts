import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const storageUrl = process.env.AWS_ENDPOINT_URL_S3;

const nextConfig: NextConfig = {
  // public address of the storage, used to display files from public buckets
  env: { NEXT_PUBLIC_STORAGE_URL: storageUrl },
  // enables "use cache" and partial prerendering
  cacheComponents: true,
  // links prefetch only the static shell of a route
  partialPrefetching: true,
  experimental: {
    authInterrupts: true,
    // English addresses have no language in them, so the router would guess their routes wrong
    optimisticRouting: false
  },
  images: {
    remotePatterns: [
      // profile pictures
      ...(storageUrl ? [new URL(`${storageUrl}/avatars/**`)] : []),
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

// Reads the language and its texts from src/i18n/request.ts
const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
