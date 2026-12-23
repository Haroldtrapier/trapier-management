import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/enterprise', '/government-contracting', '/federal', '/about', '/contact', '/ai-maturity-assessment', '/ai-maturity-model',
    '/roi-calculator', '/products/sturgeon-ai', '/products/govcon-command-center',
    '/products/harpoon-ai', '/products/empire-build-lab'].map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: 'monthly',
    priority: p === '' ? 1 : 0.7,
  }));
}
