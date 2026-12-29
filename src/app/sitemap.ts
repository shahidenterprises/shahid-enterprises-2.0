import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.shahid-enterprises.com';
  const lastModified = new Date('2026-12-18');

  const routes = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/products', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/certifications', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/testimonials', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/export-markets', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/faq', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/privacy-policy', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/terms', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/natural-sheep-casings', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/afghani-sheep-casings', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/sheep-casings-manufacturer-exporter', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/goat-casings', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/sheep-casings-calibers', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/export-markets/europe', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/export-markets/gulf', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/export-markets/north-africa', priority: 0.85, changeFrequency: 'monthly' as const },
  ];

  return routes.map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}

