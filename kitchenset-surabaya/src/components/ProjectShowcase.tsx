// Section "Karya kami" (bento): judul dua warna di kiri + paragraf di kanan, lalu grid foto:
// 1 kartu besar (kiri, dengan kartu info kaca di bawah) + 2 kartu kecil (kanan atas) + 1 kartu lebar
// (kanan bawah). Semua kartu membuka modal proyek yang sama dengan katalog (/#produk-<slug>).
import Image from 'next/image';
import Link from 'next/link';
import { getCategory, getProductBySlug, type Product } from '@/data/products';

const PICKS = [
  'kitchen-set-df6du6ge0ae',
  'wardrobe-dd3nbvfe7qt',
  'backdrop-tv-dd0aunke6qp',
  'kitchen-set-dfxj6zke3z3',
] as const;

function ArrowUpRight({ className = 'size-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M6 14 14 6M7 6h7v7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SmallCard({ p, className, sizes }: { p: Product; className: string; sizes: string }) {
  return (
    <a
      href={`#produk-${p.slug}`}
      className={`group relative block overflow-hidden rounded-3xl bg-surface-2 ${className}`}
    >
      <Image
        src={p.images[0].src}
        alt={p.images[0].alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <span className="absolute top-3 right-3 grid size-8 place-items-center rounded-full bg-white/90 text-black shadow transition-colors group-hover:bg-accent group-hover:text-white">
        <ArrowUpRight className="size-3.5" />
      </span>
      <span className="absolute bottom-3 left-3 rounded-full bg-black/45 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">
        {getCategory(p.category).name}
      </span>
    </a>
  );
}

export function ProjectShowcase() {
  const items = PICKS.flatMap((slug) => {
    const p = getProductBySlug(slug);
    return p ? [p] : [];
  });
  const [big, a, b, wide] = items;
  if (!big || !a || !b || !wide) return null;

  return (
    <section aria-labelledby="judul-showcase" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2
            id="judul-showcase"
            className="font-serif text-4xl leading-tight font-semibold sm:text-5xl"
          >
            Karya Kami untuk
            <span className="block text-sage">Rumah Impian Anda</span>
          </h2>
          <div className="max-w-md text-sm leading-relaxed text-muted lg:justify-self-end">
            <p>
              Setiap furnitur dibuat sesuai ukuran ruang dan selera pemiliknya, dari dapur sampai
              kamar anak, dan dipasang langsung di rumah pelanggan di Surabaya dan sekitarnya.
            </p>
            <Link
              href="/#portofolio"
              className="mt-4 inline-flex items-center gap-2 font-semibold text-accent-strong hover:underline"
            >
              Lihat semua karya <ArrowUpRight />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {/* Kartu besar + info kaca */}
          <a
            href={`#produk-${big.slug}`}
            className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-surface-2 md:aspect-auto md:min-h-[34rem]"
          >
            <Image
              src={big.images[0].src}
              alt={big.images[0].alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute top-4 right-4 grid size-9 place-items-center rounded-full bg-white/90 text-black shadow">
              <ArrowUpRight />
            </span>
            <span className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/40 bg-white/75 p-4 text-[#1b2420] backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:p-5">
              <span className="flex items-start justify-between gap-3">
                <span>
                  <span className="block font-serif text-2xl leading-tight font-semibold text-[#7a5a28] sm:text-3xl">
                    {getCategory(big.category).name}
                  </span>
                  <span className="mt-1 block text-xs text-[#1b2420]/70">{big.name}</span>
                </span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#7a5a28] text-white transition-transform group-hover:rotate-45">
                  <ArrowUpRight />
                </span>
              </span>
              <span className="mt-4 grid grid-cols-3 divide-x divide-[#1b2420]/15 border-t border-[#1b2420]/15 pt-3 text-center text-xs">
                <span>
                  <span className="block font-semibold">{big.images.length}</span>
                  <span className="text-[#1b2420]/70">Foto</span>
                </span>
                <span>
                  <span className="block font-semibold">{big.year}</span>
                  <span className="text-[#1b2420]/70">Tahun</span>
                </span>
                <span>
                  <span className="block truncate px-1 font-semibold">{big.specs.dimensions}</span>
                  <span className="text-[#1b2420]/70">Lokasi</span>
                </span>
              </span>
            </span>
          </a>

          {/* Kanan: 2 kecil di atas + 1 lebar di bawah */}
          <div className="grid grid-cols-2 gap-4">
            <SmallCard
              p={a}
              className="aspect-[4/5] md:aspect-auto md:min-h-[16.5rem]"
              sizes="(min-width: 768px) 25vw, 50vw"
            />
            <SmallCard
              p={b}
              className="aspect-[4/5] md:aspect-auto md:min-h-[16.5rem]"
              sizes="(min-width: 768px) 25vw, 50vw"
            />
            <SmallCard
              p={wide}
              className="col-span-2 aspect-[16/9] md:aspect-auto md:min-h-[16.5rem]"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
