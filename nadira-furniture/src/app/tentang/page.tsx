import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowIcon } from '@/components/icons';
import { PageHero } from '@/components/PageHero';
import { QuoteCarousel } from '@/components/QuoteCarousel';
import { SectionHeading } from '@/components/SectionHeading';
import { getAllProducts, getCategories } from '@/data/products';
import { quotes } from '@/data/quotes';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Tentang Kami',
  description:
    'Nadira Furniture: workshop interior custom di Bandung sejak 2021. Multiplek 18 mm, HPL original TACO, lampu LED, dan desain 3D sebelum produksi.',
  alternates: { canonical: '/tentang' },
};

// Bahan & kualitas (sumber: caption Instagram @nadira.furniture)
const materials = [
  {
    title: 'Multiplek 18 mm',
    text: 'Rangka utama yang tebal dan kokoh, tidak mudah melengkung sehingga awet untuk kabinet dan lemari.',
    img: '/projects/kitchen-set-kayu-l/01.webp',
  },
  {
    title: 'HPL Original TACO',
    text: 'Lapisan permukaan tahan gores dan lembap, mudah dibersihkan, dengan pilihan warna & motif yang luas.',
    img: '/projects/lemari-motif-marmer/01.webp',
  },
  {
    title: 'Lampu LED',
    text: 'Pencahayaan tersembunyi di kabinet, backdrop TV, dan lemari yang membuat ruangan terasa lebih hidup.',
    img: '/projects/backdrop-tv-marmer-led/01.webp',
  },
  {
    title: 'Desain 3D',
    text: 'Sebelum produksi, desain dibuat dalam 3D supaya hasil akhir sudah terbayang dan sesuai keinginan.',
    img: '/projects/kitchen-set-island-modern/01.webp',
  },
] as const;

const reasons = [
  ['Ukuran pas', 'Diukur langsung di lokasi, tidak ada sisa ruang yang terbuang.'],
  ['Bebas custom', 'Model, warna, dan motif mengikuti selera dan foto referensi Anda.'],
  ['Survei gratis', 'Tim datang mengukur dan memberi saran tanpa biaya.'],
  ['Dipasang rapi', 'Dikerjakan di workshop, lalu dipasang sampai siap pakai.'],
] as const;

export default function TentangPage() {
  const total = getAllProducts().length;
  const cats = getCategories().length;
  return (
    <>
      <PageHero
        eyebrow="Tentang Kami"
        title="Interior yang Dibuat Khusus untuk Rumah Anda"
        description={`${siteConfig.name} adalah workshop interior custom di Bandung yang mengerjakan kitchen set, lemari, backdrop TV, meja rias, kamar set, hingga partisi sejak 2021.`}
        image="/projects/lemari-kaca-walk-in/01.webp"
      />

      {/* ---------- Cerita & angka ---------- */}
      <section aria-labelledby="judul-cerita" className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="reveal reveal-curtain relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image
              src="/projects/kitchen-set-putih-marmer/01.webp"
              alt="Kitchen set putih dengan meja marmer"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              id="judul-cerita"
              eyebrow="Cerita kami"
              title="Setiap Rumah Punya Ukurannya Sendiri"
              description="Furnitur jadi jarang benar-benar pas. Karena itu setiap karya Nadira dibuat dari nol: diukur di lokasi, dirancang dalam 3D, dikerjakan di workshop, lalu dipasang rapi sampai siap dipakai."
            />
            <dl data-stagger className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-8">
              {[
                [`${total}+`, 'Karya terdokumentasi'],
                [String(cats), 'Jenis layanan'],
                ['2021', 'Mulai berkarya'],
              ].map(([n, l]) => (
                <div key={l} className="reveal">
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-serif text-4xl text-accent-strong">{n}</dd>
                  <dd className="mt-1 text-xs text-muted">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ---------- Bahan & kualitas ---------- */}
      <section aria-labelledby="judul-bahan" className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            id="judul-bahan"
            eyebrow="Bahan & kualitas"
            title="Standar yang Kami Pakai"
            description="Bahan yang sama di setiap karya, supaya hasilnya kuat, rapi, dan tahan lama."
            align="center"
          />
          <ul data-stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {materials.map((m, i) => (
              <li key={m.title} className="reveal overflow-hidden rounded-3xl bg-background">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={m.img}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 grid size-9 place-items-center rounded-full bg-black/55 font-mono text-xs text-white">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-xl">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{m.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Kutipan ---------- */}
      {quotes.length > 0 && (
        <section
          aria-label="Kutipan inspiratif"
          className="theme-dark relative isolate overflow-hidden py-32"
        >
          <Image
            src="/projects/kitchen-set-kayu-island/01.webp"
            alt=""
            fill
            sizes="100vw"
            className="absolute inset-0 -z-10 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-black/65" />
          <div className="reveal reveal-blur px-4 pt-10 sm:px-6">
            <QuoteCarousel quotes={quotes} />
          </div>
        </section>
      )}

      {/* ---------- Alasan memilih ---------- */}
      <section aria-labelledby="judul-alasan" className="py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <SectionHeading
              id="judul-alasan"
              eyebrow="Kenapa Nadira"
              title="Empat Alasan Pelanggan Kembali"
            />
            <Link
              href="/koleksi"
              className="reveal group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent-strong"
            >
              Lihat semua karya
              <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <ol data-stagger className="grid gap-4 sm:grid-cols-2">
            {reasons.map(([t, x], i) => (
              <li key={t} className="reveal rounded-3xl border border-line p-6">
                <span className="font-serif text-3xl text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 text-lg font-semibold">{t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{x}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
