import type { Metadata } from 'next';
import { site } from '@/data/site';
import { type Lang, lp } from '@/i18n';

/**
 * Metadata per halaman: title, description, canonical, hreflang (ID/EN), Open Graph, Twitter card.
 * `path` = path versi Indonesia (tanpa /en), mis. "/proyek/".
 */
export function pageMeta({
  title,
  absoluteTitle,
  description,
  path,
  image,
  lang = 'id',
}: {
  title?: string;
  /** Judul utuh tanpa akhiran "| Escape Construction" (untuk beranda) */
  absoluteTitle?: string;
  description: string;
  path: string;
  image?: string;
  lang?: Lang;
}): Metadata {
  const ogImage = image ?? '/images/og-default.webp';
  const url = lp(lang, path);
  const fullTitle = absoluteTitle ?? (title ? `${title} | ${site.name}` : site.name);
  return {
    // Jangan kirim title: undefined, karena akan menimpa judul bawaan layout
    ...(absoluteTitle ? { title: { absolute: absoluteTitle } } : title ? { title } : {}),
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: lang === 'en' ? 'en_US' : 'id_ID',
      siteName: site.name,
      title: fullTitle,
      description,
      url,
      images: [{ url: ogImage }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}
