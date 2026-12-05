// Section panel gelap: teks + tombol di kiri, 3 kartu proyek pilihan di kanan.
// "Selengkapnya" membuka modal proyek yang sama dengan katalog (/#produk-<slug>).
import Image from 'next/image';
import Link from 'next/link';
import { getCategory, getProductBySlug } from '@/data/products';

const PICKS = [
  'kitchen-set-dgdb6gmauss',
  'kamar-set-dfo-od0gwxp',
  'backdrop-tv-dch9ka-awcw',
] as const;

export function ProjectShowcase() {
  const items = PICKS.flatMap((slug) => {
    const p = getProductBySlug(slug);
    return p ? [p] : [];
  });

  return (
    <section aria-labelledby="judul-showcase" className="px-3 py-10 sm:px-6">
      <div className="theme-dark mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-surface text-foreground shadow-2xl">
        <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] lg:gap-12 lg:p-12">
          <div className="flex flex-col">
            <p className="text-xs font-semibold tracking-[0.25em] text-accent uppercase">
              Karya kami
            </p>
            <h2
              id="judul-showcase"
              className="mt-4 font-serif text-4xl leading-tight font-medium sm:text-5xl"
            >
              Ruang yang rapi, terasa nyaman
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed text-muted">
              Setiap furnitur dibuat sesuai ukuran ruang dan selera pemiliknya, dari dapur sampai
              kamar anak di Kudus dan sekitarnya.
            </p>
            <Link
              href="/#portofolio"
              className="group mt-8 inline-flex w-fit items-center gap-3 rounded-full border border-line px-5 py-3 text-sm font-semibold transition-colors hover:border-accent hover:bg-accent hover:text-background lg:mt-auto"
            >
              Lihat semua karya
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>

          <ul className="grid gap-4 sm:grid-cols-3">
            {items.map((p) => (
              <li key={p.slug}>
                <a
                  href={`#produk-${p.slug}`}
                  className="group relative block aspect-[3/4] overflow-hidden rounded-3xl bg-background sm:aspect-[3/5] lg:aspect-[3/4.4]"
                >
                  <Image
                    src={p.images[0].src}
                    alt={p.images[0].alt}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-white/15 px-3 py-1 text-[11px] text-white backdrop-blur">
                    {getCategory(p.category).name}
                  </span>
                  <span className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <span className="block font-serif text-xl leading-tight">{p.name}</span>
                    <span className="mt-1 block text-xs text-white/70">{p.specs.dimensions}</span>
                    <span className="mt-4 flex items-center justify-between border-t border-white/20 pt-3 text-xs font-semibold">
                      Selengkapnya
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
