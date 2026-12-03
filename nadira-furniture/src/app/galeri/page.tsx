import type { Metadata } from 'next';
import Image from 'next/image';
import { InstagramIcon } from '@/components/icons';
import { PageHero } from '@/components/PageHero';
import { ProjectStories } from '@/components/ProjectStories';
import { SectionHeading } from '@/components/SectionHeading';
import { getAllProducts } from '@/data/products';
import { stories } from '@/data/stories';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Galeri Video & Foto',
  description:
    'Video dan foto asli hasil pemasangan interior custom Nadira Furniture di rumah pelanggan di Bandung.',
  alternates: { canonical: '/galeri' },
};

export default function GaleriPage() {
  // Mosaik: foto kedua tiap karya (bila ada) supaya berbeda dari sampul di Koleksi
  const mosaic = getAllProducts()
    .filter((p) => p.images.length > 1)
    .slice(0, 12)
    .map((p) => ({ slug: p.slug, name: p.name, img: p.images[1]! }));

  return (
    <>
      <PageHero
        eyebrow="Galeri"
        title="Lihat Hasilnya Lebih Dekat"
        description={`${stories.length} video dan puluhan foto asli dari rumah pelanggan, langsung dari Instagram ${siteConfig.instagramHandle}.`}
        image="/projects/backdrop-tv-lengkung-led/01.webp"
      />

      {/* ---------- Video ---------- */}
      <section aria-labelledby="judul-story" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            id="judul-story"
            eyebrow="Video • Instagram"
            title="Video Hasil Pemasangan"
            description="Video diputar otomatis tanpa suara; tekan ikon speaker untuk suara, atau klik untuk layar penuh."
          />
          <div className="mt-10">
            <ProjectStories />
          </div>
        </div>
      </section>

      {/* ---------- Mosaik foto ---------- */}
      <section aria-labelledby="judul-mosaik" className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            id="judul-mosaik"
            eyebrow="Detail"
            title="Sudut-sudut yang Kami Perhatikan"
            description="Foto detail dari karya kami. Klik foto untuk membuka karyanya."
            align="center"
          />
          <ul
            data-stagger
            className="mt-12 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] md:grid-cols-4"
          >
            {mosaic.map((m, i) => (
              <li
                key={m.slug}
                className={`reveal ${i % 5 === 0 ? 'row-span-2' : ''} ${i === 3 ? 'md:col-span-2' : ''}`}
              >
                <a
                  href={`#produk-${m.slug}`}
                  className="group relative block size-full overflow-hidden rounded-2xl"
                >
                  <Image
                    src={m.img.src}
                    alt={m.img.alt}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
                    {m.name}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Ajakan Instagram ---------- */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <InstagramIcon className="mx-auto size-10 text-accent" />
          <h2 className="reveal mt-4 font-serif text-4xl">Karya terbaru selalu ada di Instagram</h2>
          <p className="reveal mt-3 text-muted">
            Ikuti {siteConfig.instagramHandle} untuk melihat proses dan hasil pemasangan terbaru.
          </p>
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-accent-strong"
          >
            <InstagramIcon className="size-4" />
            Follow {siteConfig.instagramHandle}
            <span className="sr-only"> (tab baru)</span>
          </a>
        </div>
      </section>
    </>
  );
}
