// Tentang kami: siapa NV Living Wood, apa yang dibuat, dan kenapa memilih kami.
// Isi dari caption & sorotan Instagram @nvlivingwood; angka dihitung dari isi website (bukan karangan).
import Image from 'next/image';
import { products, site, sorotan, workshop } from '@/data/nvlw';

const story = (slug: string) => [...workshop, ...sorotan].find((s) => s.slug === slug);
const poster = (slug: string) => story(slug)?.items.find((i) => i.type === 'image')?.poster ?? story(slug)?.items[0]?.poster;
const productImg = (slug: string) => products.find((p) => p.slug === slug)?.media.find((m) => m.type === 'image')?.thumb;

const photos = [
  { src: productImg('kennedy-chair'), alt: 'Kennedy Chair dari kayu jati' },
  { src: poster('workshop') ?? poster('prosess'), alt: 'Suasana workshop NV Living Wood' },
  { src: productImg('sofa-kerang'), alt: 'Sofa Kerang kayu jati' },
];

const reasons = [
  { icon: '🪵', title: 'Kayu jati pilihan', text: 'Bahan utama hampir semua produk kami: kuat, tahan lama, dan seratnya indah.' },
  { icon: '📐', title: 'Bisa custom', text: 'Ukuran, finishing, dan kain jok bisa disesuaikan dengan ruang dan selera Anda.' },
  { icon: '🛠️', title: 'Workshop sendiri', text: 'Dikerjakan pengrajin kami di Troso, Jepara, dan dicoba sebelum dikirim.' },
  { icon: '🚚', title: 'Dikirim ke tujuan', text: 'Dikemas rapi untuk pengiriman dalam negeri maupun pelanggan luar negeri.' },
];

export function TentangSection() {
  return (
    <section id="tentang" className="wrap py-20 sm:py-28">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16 2xl:gap-24">
        {/* Kolase foto */}
        <div className="reveal relative order-2 pb-8 lg:order-1">
          <div className="grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-3 sm:gap-4">
            {photos[0]?.src && (
              <div className="relative row-span-2 aspect-[3/4.3] overflow-hidden rounded-[1.5rem] bg-surface-2">
                <Image src={photos[0].src} alt={photos[0].alt} fill sizes="(min-width: 1024px) 26vw, 52vw" className="object-cover" />
              </div>
            )}
            {photos.slice(1).map(
              (p) =>
                p.src && (
                  <div key={p.alt} className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-surface-2">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 22vw, 44vw" className="object-cover" />
                  </div>
                ),
            )}
          </div>
          {/* Kartu lokasi */}
          <div className="absolute bottom-0 left-4 flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-2xl bg-ink px-5 py-4 text-[#f1ebe1] shadow-xl shadow-black/15 sm:left-6">
            <span aria-hidden="true" className="mark-mask block h-7 w-11 shrink-0 text-gold" />
            <span className="min-w-0 leading-snug">
              <span className="block font-display text-lg">Troso, Jepara</span>
              <span className="block text-sm text-[#f1ebe1]/70">Workshop & showroom kami</span>
            </span>
          </div>
        </div>

        {/* Teks */}
        <div className="reveal order-1 lg:order-2">
          <p className="eyebrow">Tentang kami</p>
          <h2 className="h-section mt-4">
            Furniture jati custom, <em className="text-accent-text">dibuat dengan tangan</em> di Jepara
          </h2>
          <div className="mt-6 space-y-4 text-[1.08rem] leading-relaxed text-muted">
            <p>
              NV Living Wood adalah pembuat custom furniture kayu jati dari Troso, Pecangaan, Jepara, daerah yang dikenal dengan tradisi ukir dan
              pengrajin kayunya. Kami membuat kursi, sofa, set meja makan, coffee table, dan buffet, dari model klasik mid-century seperti Wishbone dan
              Jeanneret sampai desain sesuai permintaan.
            </p>
            <p>
              Setiap pesanan dikerjakan di workshop kami sendiri, dicoba sebelum dikemas, lalu dikirim ke alamat pelanggan. Saat ini koleksi kami di
              website berisi {products.length} model, dan sebagian proses pembuatannya bisa Anda lihat langsung di bagian Workshop.
            </p>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {reasons.map((r) => (
              <li key={r.title} className="flex gap-4 rounded-2xl border border-line bg-surface p-4">
                <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent-soft text-2xl">
                  {r.icon}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1.2rem] leading-tight">{r.title}</span>
                  <span className="mt-1 block text-[0.95rem] leading-relaxed text-muted">{r.text}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#workshop" className="inline-flex min-h-13 items-center rounded-full bg-ink px-6 text-base font-semibold text-[#f1ebe1] transition hover:opacity-90 dark:bg-accent dark:text-accent-ink">
              Lihat workshop kami →
            </a>
            <a href={site.maps} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-13 items-center rounded-full border border-line px-6 text-base font-semibold transition hover:border-foreground">
              Lokasi showroom<span className="sr-only"> (Google Maps, tab baru)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
