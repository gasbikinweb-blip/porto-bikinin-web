import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Redirect } from './Redirect';
import { shareItems } from '@/data/share';
import { site } from '@/data/site';

// Halaman ringan untuk link WhatsApp: meta og:image khusus item, lalu langsung ke modal di beranda
export const dynamicParams = false;

export function generateStaticParams() {
  return shareItems.map((s) => ({ key: s.key }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ key: string }>;
}): Promise<Metadata> {
  const { key } = await params;
  const it = shareItems.find((s) => s.key === key);
  if (!it) return {};
  const title = `${it.title} | ${site.name}`;
  return {
    title: { absolute: title },
    description: it.description,
    alternates: { canonical: '/' },
    robots: { index: false, follow: true },
    openGraph: {
      type: 'website',
      locale: 'id_ID',
      siteName: site.name,
      title,
      description: it.description,
      url: `/lihat/${key}/`,
      images: [{ url: it.image, width: 1200, height: 630, alt: it.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: it.description,
      images: [it.image],
    },
  };
}

export default async function LihatPage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const it = shareItems.find((s) => s.key === key);
  if (!it) notFound();
  const page = key.startsWith('layanan-')
    ? '/layanan/'
    : key.startsWith('langkah-')
      ? '/tentang/'
      : '/proyek/';
  return <Redirect to={`${page}#${key}`} title={it.title} />;
}
