/** @type {import('next').NextConfig} */
const nextConfig = {
  // Blog is mounted at https://www.trippyants.com/blogs (the main site rewrites /blogs/* to this app).
  basePath: '/blogs',
  // Old subdomain links -> new home under the main domain.
  async redirects() {
    const oldHost = [{ type: 'host', value: 'blog.trippyants.com' }];
    return [
      // Automation callers still using blog.trippyants.com/api/* stay on the same host (keeps their auth header).
      { source: '/api/:path*', has: oldHost, destination: '/blogs/api/:path*', permanent: false, basePath: false },
      { source: '/', has: oldHost, destination: 'https://www.trippyants.com/blogs', permanent: true, basePath: false },
      { source: '/blogs', has: oldHost, destination: 'https://www.trippyants.com/blogs', permanent: true, basePath: false },
      { source: '/blogs/:path((?!api/).*)', has: oldHost, destination: 'https://www.trippyants.com/blogs/:path', permanent: true, basePath: false },
      { source: '/:path((?!blogs/|blogs$).*)', has: oldHost, destination: 'https://www.trippyants.com/blogs/:path', permanent: true, basePath: false },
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
      // The CMS is reached through the main site's /blogs rewrite.
      allowedOrigins: ['www.trippyants.com', 'trippyants.com'],
      bodySizeLimit: '4mb',
    },
  },
};

export default nextConfig;
