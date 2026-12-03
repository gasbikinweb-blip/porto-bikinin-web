import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/config';

// Wajib statis agar bisa diekspor menjadi out/sitemap.xml
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, siteConfig.url).href;
  return [
    { url: url('/'), changeFrequency: 'weekly', priority: 1 },
    ...['/koleksi', '/galeri', '/tentang', '/cara-pesan', '/kontak'].map((p) => ({
      url: url(p),
      changeFrequency: 'monthly' as const,
      priority: p === '/koleksi' ? 0.9 : 0.7,
    })),
  ];
}
