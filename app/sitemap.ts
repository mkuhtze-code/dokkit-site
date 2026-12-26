import type { MetadataRoute } from 'next';
import { getPricingSetting } from '@/lib/pricing-setting';
import { tutorialSlugs } from '@/components/site/tutorials';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = 'https://www.dokkit.space';
  const { live } = await getPricingSetting();
  const paths = [
    '',
    '/how-it-works',
    '/features',
    '/about',
    '/faq',
    '/help',
    '/help/tutorials',
    ...tutorialSlugs.map((slug) => `/help/tutorials/${slug}`),
    '/contact',
    ...(live ? ['/pricing'] : []),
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
