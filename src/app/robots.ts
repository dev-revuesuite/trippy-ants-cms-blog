import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/utils';
import { PUBLIC_BLOG_PREFIX } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: [`${PUBLIC_BLOG_PREFIX}/cms`, `${PUBLIC_BLOG_PREFIX}/api`, `${PUBLIC_BLOG_PREFIX}/login`] },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
    host: absoluteUrl(''),
  };
}
