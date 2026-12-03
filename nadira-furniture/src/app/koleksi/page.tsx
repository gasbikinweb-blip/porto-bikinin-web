import type { Metadata } from 'next';
import Link from 'next/link';
import { Marquee } from '@/components/Marquee';
import { PageHero } from '@/components/PageHero';
import { Placeholder } from '@/components/Placeholder';
import { ProductCatalog } from '@/components/ProductCatalog';
import { RoomSelector } from '@/components/RoomSelector';
import { SectionHeading } from '@/components/SectionHeading';
import { getAllProducts, getCategories } from '@/data/products';
import { getRooms } from '@/data/rooms';

export const metadata: Metadata = {
  title: 'Koleksi Karya',
  description:
    'Koleksi karya interior custom Nadira Furniture di Bandung: kitchen set, lemari, backdrop TV, meja rias, kamar set, partisi, dan rak custom.',
  alternates: { canonical: '/koleksi' },
};

export default function KoleksiPage() {
  const rooms = getRooms();
  const categories = getCategories();
  const total = getAllProducts().length;
  return (
    <>
      <PageHero
        eyebrow="Koleksi"
        title={`${total} Karya, Satu Standar Kerapian`}
        description="Pilih ruang untuk melihat karya yang cocok, atau telusuri seluruh koleksi berdasarkan kategori. Klik karya untuk melihat foto lengkap."
        image="/projects/kitchen-set-island-modern/02.webp"
      />

      {/* ---------- Kategori berjalan (pintasan filter) ---------- */}
      <div className="border-b border-line py-6">
        <Marquee duration="40s">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/koleksi?kategori=${c.slug}#portofolio`}
              className="flex items-center gap-8 px-8 font-serif text-3xl whitespace-nowrap text-foreground/80 transition-colors hover:text-accent-strong sm:text-4xl"
            >
              {c.name}
              <span aria-hidden="true" className="text-xl text-accent">
                ✦
              </span>
            </Link>
          ))}
        </Marquee>
      </div>

      {/* ---------- Pilih ruang ---------- */}
      <section
        id="ruang"
        aria-labelledby="judul-ruang"
        className="relative scroll-mt-20 overflow-hidden bg-surface py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 size-[600px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            id="judul-ruang"
            eyebrow="Room select"
            title="Pilih Ruang, Temukan Karaktermu"
            description="Klik ruangan, lalu pilih karyanya untuk melihat foto dan detail bahan."
            align="center"
          />
          <div className="reveal reveal-blur mt-12">
            {rooms.length > 0 ? (
              <RoomSelector rooms={rooms} />
            ) : (
              <Placeholder
                label="Pilih ruang (isi src/data/rooms.ts)"
                className="aspect-[16/7] rounded-3xl"
              />
            )}
          </div>
        </div>
      </section>

      {/* ---------- Katalog lengkap ---------- */}
      <section id="portofolio" aria-labelledby="judul-portofolio" className="scroll-mt-20 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            id="judul-portofolio"
            eyebrow="Semua karya"
            title="Katalog Lengkap"
            description="Hasil pengerjaan asli di rumah pelanggan. Pilih kategori, klik karya, lalu tanya model serupa via WhatsApp."
            align="center"
          />
          <div className="mt-12">
            <ProductCatalog products={getAllProducts()} categories={categories} />
          </div>
        </div>
      </section>
    </>
  );
}
