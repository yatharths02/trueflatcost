import type { MetadataRoute } from 'next';
import { ZONES } from '@/data/zones';
import { CITY_GUIDES } from '@/data/guides';
import { getSiteUrl } from '@/lib/site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${base}/guides`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    ...CITY_GUIDES.map((g) => ({
      url: `${base}/guides/${g.citySlug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...ZONES.map((z) => ({
      url: `${base}/${z.citySlug}/${z.localitySlug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    { url: `${base}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/feedback`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/privacy-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/disclaimer`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
