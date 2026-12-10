/** @type {import('next').NextConfig} */
const nextConfig = {
  // Blog is mounted at https://www.trippyants.com/blogs (the main site rewrites /blogs/* to this app).
  basePath: '/blogs',
  // Old subdomain links -> new home under the main domain.
  async redirects() {
    const oldHost = [{ type: 'host', value: 'blog.trippyants.com' }];
    return [
      { source: '/blogs/:path*', has: oldHost, destination: 'https://www.trippyants.com/blogs/:path*', permanent: true, basePath: false },
      { source: '/:path*', has: oldHost, destination: 'https://www.trippyants.com/blogs/:path*', permanent: true, basePath: false },
    ];
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: '**.supabase.co' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
    serverActions: {
      bodySizeLimit: '4mb',
    },
  },
};

export default nextConfig;
