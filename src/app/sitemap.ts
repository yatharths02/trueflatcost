import type { MetadataRoute } from 'next';
import { ZONES } from '@/data/zones';
import { CITY_GUIDES } from '@/data/guides';
import { getSiteUrl } from '@/lib/site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  return [
    { url: base, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${base}/guides`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/tools`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/rent-vs-buy`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/affordability`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/emi-calculator`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/prepayment-calculator`, changeFrequency: 'monthly', priority: 0.85 },
    ...CITY_GUIDES.map((g) => ({
      url: `${base}/guides/${g.citySlug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...ZONES.map((z) => ({
      url: `${base}/${z.citySlug}/${z.localitySlug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    { url: `${base}/about`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/feedback`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/privacy-policy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/disclaimer`, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
