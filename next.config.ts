import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  basePath: '/lexicons',
  reactCompiler: true,
  serverExternalPackages: [
    'pino',
    'thread-stream',
    '@atproto/common',
    '@atproto/lexicon-resolver',
  ],
  async redirects() {
    return [
      {
        // Redirect any path not under /lexicons to /lexicons
        source: '/:path((?!lexicons).*)',
        destination: '/lexicons',
        basePath: false,
        permanent: false,
      },
    ]
  },
}

export default nextConfig
