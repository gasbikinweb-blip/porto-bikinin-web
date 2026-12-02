import type { MetadataRoute } from 'next';
import { site } from '@/data/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/tentang/', '/layanan/', '/proyek/', '/kontak/'].map((p, i) => ({
    url: `${site.url}${p}`,
    priority: i === 0 ? 1 : 0.8,
  }));
}
