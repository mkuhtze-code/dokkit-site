import type { MetadataRoute } from 'next';
import { PRICING_LIVE } from '@/config/pricing';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.dokkit.space';
  const paths = [
    '',
    '/how-it-works',
    '/features',
    '/about',
    '/faq',
    ...(PRICING_LIVE ? ['/pricing'] : []),
    '/privacy',
    '/terms',
  ];
  return paths.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.7,
  }));
}
