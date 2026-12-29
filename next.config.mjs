/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  async headers() {
    return [{
      source: '/assets/:path*',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }],
    }, {
      source: '/assets/share-:name.jpg',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=3600' }],
    }]
  },
}

export default nextConfig
