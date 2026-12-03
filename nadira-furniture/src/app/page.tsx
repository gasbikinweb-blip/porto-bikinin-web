import Link from 'next/link';
import Image from 'next/image';
import { ArrowIcon, CheckIcon } from '@/components/icons';
import { Marquee } from '@/components/Marquee';
import { HeroRotator } from '@/components/HeroRotator';
import { ProductCard } from '@/components/ProductCard';
import { SectionHeading } from '@/components/SectionHeading';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { getAllProducts, getCategories, getFeaturedProducts } from '@/data/products';
import { siteConfig } from '@/lib/config';

const highlights = [
  'Multiplek 18 mm dengan finishing HPL original TACO',
  'Desain, warna, dan ukuran bebas custom',
  'Survei & konsultasi gratis, ada desain 3D sebelum produksi',
];

export default function HomePage() {
  const all = getAllProducts();
  // Kartu kategori: sampul = foto karya pertama di kategori itu, plus jumlah karya
  const categories = getCategories().map((c) => {
    const list = all.filter((p) => p.category === c.slug);
    return { ...c, count: list.length, cover: list[0]!.images[0] };
  });
  const featured = getFeaturedProducts().slice(0, 6);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="theme-dark relative isolate -mt-16 overflow-hidden sm:-mt-20">
        <HeroRotator />
      </section>

      {/* ---------- Intro singkat ---------- */}
      <section aria-labelledby="judul-intro" className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              id="judul-intro"
              eyebrow="Nadira Furniture"
              title="Dibuat Pas, Dipasang Rapi"
              description={`${siteConfig.name} mengerjakan interior custom di Bandung sejak 2021. Semua dibuat sesuai ukuran ruang dan dipasang langsung di rumah Anda.`}
            />
            <ul data-stagger className="mt-8 space-y-4">
              {highlights.map((h) => (
                <li key={h} className="reveal reveal-left flex gap-3 text-foreground/90">
                  <CheckIcon className="mt-0.5 size-5 shrink-0 text-accent" />
                  {h}
                </li>
              ))}
            </ul>
            <Link
              href="/tentang"
              className="reveal group mt-10 inline-flex items-center gap-2 text-sm font-semibold text-accent-strong"
            >
              Kenali Nadira lebih dekat
              <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="reveal reveal-curtain relative mt-12 aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="/projects/kitchen-set-minibar-kisi/01.webp"
                alt="Kitchen set dengan minibar kisi kayu dan lampu gantung"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="absolute inset-0 object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="reveal reveal-curtain relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="/projects/lemari-putih-display-arch/01.webp"
                alt="Lemari putih dengan display lengkung berlampu"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="absolute inset-0 object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Kategori: kartu bergambar → halaman Koleksi ---------- */}
      <section aria-labelledby="judul-kategori" className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            id="judul-kategori"
            eyebrow="Layanan"
            title="Apa yang Ingin Anda Buat?"
            description="Pilih kategori untuk melihat semua karyanya di halaman Koleksi."
            align="center"
          />
          <ul data-stagger className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {categories.map((c, i) => (
              <li key={c.slug} className={`reveal ${i === 0 ? 'col-span-2 md:row-span-2' : ''}`}>
                <Link
                  href={`/koleksi?kategori=${c.slug}`}
                  className={`theme-dark group relative block h-full overflow-hidden rounded-3xl ${
                    i === 0 ? 'aspect-square md:aspect-auto' : 'aspect-[4/5]'
                  }`}
                >
                  <Image
                    src={c.cover.src}
                    alt={c.cover.alt}
                    fill
                    sizes={
                      i === 0 ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 25vw, 50vw'
                    }
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 p-5">
                    <span className="block text-xs text-foreground/70">{c.count} karya</span>
                    <span
                      className={`mt-1 block font-serif leading-tight ${i === 0 ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl'}`}
                    >
                      {c.name}
                    </span>
                    {i === 0 && (
                      <span className="mt-2 block max-w-xs text-sm text-foreground/80">
                        {c.description}
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Karya unggulan ---------- */}
      <section aria-labelledby="judul-unggulan" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              id="judul-unggulan"
              eyebrow="Karya pilihan"
              title="Favorit Pelanggan Kami"
              description="Klik karya untuk melihat foto lengkap dan tanya model serupa."
            />
            <Link
              href="/koleksi"
              className="reveal inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm transition-colors hover:border-accent"
            >
              Lihat {all.length} karya
              <ArrowIcon className="size-4" />
            </Link>
          </div>
          <ul data-stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <li key={p.slug} className="reveal">
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Pita tagline ---------- */}
      <div className="bg-accent py-5 text-background">
        <Marquee duration="30s">
          {[
            'Interior Custom',
            'Made in Bandung',
            'Survei Gratis',
            'Kitchen • Lemari • Backdrop TV',
          ].map((t) => (
            <span
              key={t}
              className="flex items-center gap-8 px-8 font-serif text-2xl whitespace-nowrap sm:text-3xl"
            >
              {t}
              <span aria-hidden="true">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* ---------- Ajakan: jelajahi halaman lain ---------- */}
      <section aria-labelledby="judul-cta" className="py-24">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-3">
          {[
            {
              href: '/galeri',
              title: 'Lihat video hasilnya',
              text: 'Video asli pemasangan di rumah pelanggan.',
              img: '/projects/backdrop-tv-lengkung-led/01.webp',
            },
            {
              href: '/cara-pesan',
              title: 'Cara pesan yang mudah',
              text: 'Survei, desain 3D, lalu pengerjaan & pemasangan.',
              img: '/projects/kitchen-set-island-modern/02.webp',
            },
          ].map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="theme-dark group relative isolate flex min-h-64 flex-col justify-end overflow-hidden rounded-3xl p-6"
            >
              <Image
                src={c.img}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 to-black/10" />
              <span className="font-serif text-2xl">{c.title}</span>
              <span className="mt-1 text-sm text-foreground/80">{c.text}</span>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent-strong">
                Buka <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
          <div id="judul-cta" className="flex flex-col justify-center rounded-3xl bg-surface p-8">
            <h2 className="font-serif text-3xl leading-tight">Siap mewujudkan interior impian?</h2>
            <p className="mt-3 text-sm text-muted">
              Survei dan konsultasi gratis untuk area Bandung Raya.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <WhatsAppButton>Chat WhatsApp</WhatsAppButton>
              <Link
                href="/kontak"
                className="inline-flex items-center rounded-full border border-line px-5 py-3 text-sm transition-colors hover:border-accent"
              >
                Kontak
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
