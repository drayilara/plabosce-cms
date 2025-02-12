import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone', // Ensures Next.js compiles correctly
  experimental: {
    esmExternals: 'loose', // Allows CommonJS module usage
  },
   eslint: {
    // Warning: This allows production builds to successfully complete even if there are ESLint errors.
    ignoreDuringBuilds: true,
  },
}

export default withPayload(nextConfig)
