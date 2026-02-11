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
}

export default nextConfig
