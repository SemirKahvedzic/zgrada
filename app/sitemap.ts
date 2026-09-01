import type { MetadataRoute } from 'next';
import { site } from '@/lib/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const now = new Date('2026-06-29');
  const sections = ['about', 'apartments', 'gallery', 'location', 'contact'];
  return [
    { url: base, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    ...sections.map((s) => ({
      url: `${base}/#${s}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    { url: `${base}/privatnost`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
