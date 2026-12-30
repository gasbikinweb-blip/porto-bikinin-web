// Halaman share tiap pekerjaan: /p/<slug>/. Isinya meta Open Graph supaya link di WhatsApp tampil sebagai kartu bergambar,
// lalu pengunjung langsung diarahkan ke pop-up-nya di Portofolio (atau Cara Kerja untuk catatan tim).
import type { Metadata } from 'next';
import { getAllProducts } from '@/data/products';
import { siteConfig } from '@/lib/config';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getAllProducts().map((p) => ({ slug: p.slug }));

const cari = async ({ params }: Props) => {
  const { slug } = await params;
  return getAllProducts().find((p) => p.slug === slug)!;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await cari(props);
  const title = `${p.name} | ${siteConfig.name}`;
  const description = `${p.sub}. ${p.description}`;
  const url = `/p/${p.slug}/`;
  const image = `/og/${p.slug}.jpg`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: { index: false, follow: true },
    openGraph: {
      type: 'article',
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: 'id_ID',
      images: [{ url: image, width: 1200, height: 630, type: 'image/jpeg', alt: p.name }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default async function PekerjaanShare(props: Props) {
  const p = await cari(props);
  const tujuan = `${p.category === 'insight' || p.category === 'kegiatan' ? '/kontak/' : '/portofolio/'}#produk-${p.slug}`;
  return (
    <div className="grid flex-1 px-4 place-content-center py-24 text-center">
      <meta httpEquiv="refresh" content={`0;url=${tujuan}`} />
      <h1 className="font-serif text-3xl font-semibold">{p.name}</h1>
      <a
        href={tujuan}
        className="mt-4 inline-flex min-h-11 items-center justify-center font-semibold text-accent-strong underline"
      >
        Lihat detail
      </a>
    </div>
  );
}
