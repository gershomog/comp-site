import type { MetadataRoute } from 'next';
import { services } from '@/content/services';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL ?? 'http://localhost:3000';
  return ['/', '/services', ...services.map((s) => `/services/${s.slug}`), '/careers', '/about', '/contact', '/privacy'].map(
    (path) => ({ url: new URL(path, base).href }),
  );
}
