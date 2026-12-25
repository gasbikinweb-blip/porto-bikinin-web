// Isi Beranda di bawah panggung 3D: bukti tiap tahap dari workshop, karya pilihan, ukuran kusen, dan ajakan.
import Image from 'next/image';
import Link from 'next/link';
import { LazyVideo } from './LazyVideo';
import { ProductCard } from './ProductCard';
import { SectionHeading } from './SectionHeading';
import { WhatsAppButton } from './WhatsAppButton';
import { categories, fotoKarya, getProduct, products } from '@/data/products';
import { kusen } from '@/lib/pintu';

const bukti = [
  {
    video: 'bahan-domr7goasbc',
    judul: 'Gelondong',
    isi: 'Kayu bertanda silang putih di potongannya.',
  },
  { video: 'bahan-dt-1w6kku3p', judul: 'Digergaji', isi: 'Kayu dibelah di mesin gergaji.' },
  { video: 'pintu-dqjxbhydctp', judul: 'Diukir', isi: 'Sepasang pintu motif anyam.' },
  { video: 'pintu-dtharvldfdz', judul: 'Terpasang', isi: 'Pintu utama yang sudah dipakai.' },
];

export function BuktiSection() {
  return (
    <section aria-labelledby="judul-bukti" className="bg-surface py-[clamp(3.5rem,8vw,7rem)]">
      <div className="wrap">
        <SectionHeading
          id="judul-bukti"
          title="Yang sama, di workshop kami"
          description="Rekaman asli dari Boyolali. Tekan tombol suara untuk mendengar mesinnya."
        />
        <ol className="mt-9 grid grid-cols-2 gap-x-3 gap-y-8 max-[259px]:grid-cols-1 sm:gap-x-6 lg:grid-cols-4">
          {bukti.map((b) => (
            <li key={b.video} className="reveal min-w-0">
              <LazyVideo slug={b.video} judul={b.judul} />
              <h3 className="mt-3 font-serif text-xl font-semibold [overflow-wrap:anywhere]">
                {b.judul}
              </h3>
              <p className="mt-1 leading-relaxed text-muted">{b.isi}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const unggulan = [
  'ukir-matahari-setengah',
  'garis-geometris',
  'kaca-kupu-tarung',
  'ukir-anyam',
  'lipat-lima-daun',
  'ukir-urat',
  'kaca-samping',
  'salur-lebar',
];

export function PilihanSection() {
  return (
    <section aria-labelledby="judul-pilihan" className="py-[clamp(3.5rem,8vw,7rem)]">
      <div className="wrap">
        <SectionHeading
          id="judul-pilihan"
          title={`${products.length} karya untuk dicontoh`}
          description="Pilih model yang mendekati, lalu kirim ukuran Anda. Setiap karya bisa disesuaikan."
        />
        <ul className="mt-9 grid gap-x-4 gap-y-9 min-[360px]:grid-cols-2 sm:gap-x-6 lg:grid-cols-4">
          {unggulan.map((s) => (
            <li key={s} className="reveal min-w-0">
              <ProductCard product={getProduct(s)!} />
            </li>
          ))}
        </ul>
        <ul className="mt-12 grid border-t border-line sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
          {categories.map((c) => (
            <li key={c.slug} className="border-b border-line">
              <Link
                href={`/katalog/?kategori=${c.slug}`}
                className="group flex min-h-20 items-center gap-4 py-3 max-[219px]:block"
              >
                <Image
                  src={fotoKarya(products.find((p) => p.category === c.slug)!.slug, 0, true)}
                  alt=""
                  width={64}
                  height={64}
                  className="size-14 shrink-0 rounded-md object-cover"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[1.08rem] leading-snug font-semibold underline decoration-transparent underline-offset-4 transition group-hover:decoration-accent">
                    {c.name}
                  </span>
                  <span className="block text-[0.95rem] leading-snug text-muted">{c.text}</span>
                </span>
                <span className="text-lg text-muted tabular-nums">
                  {products.filter((p) => p.category === c.slug).length}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Penampang kusen dengan skala yang sama: 1 cm = 10 satuan */
export function KusenSection() {
  return (
    <section aria-labelledby="judul-kusen" className="bg-surface py-[clamp(3.5rem,8vw,7rem)]">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            id="judul-kusen"
            title="6x12, 6x15, atau 8x15?"
            description="Angka itu ukuran batang kusen dalam sentimeter. Angka pertama lebar yang terlihat dari depan, angka kedua tebalnya mengikuti tembok."
          />
          <p className="reveal mt-4 max-w-[62ch] leading-relaxed">
            Belum tahu yang mana? Ukur tebal tembok Anda, lalu kirim angkanya lewat WhatsApp.
          </p>
          <div className="reveal mt-6">
            <WhatsAppButton message="Halo UD Karunia Jati, saya mau tanya ukuran kusen. Tebal tembok saya: ... cm.">
              Tanya ukuran kusen
            </WhatsAppButton>
          </div>
        </div>
        <div className="reveal grid grid-cols-3 items-end gap-[clamp(0.5rem,3vw,2.5rem)] max-[259px]:grid-cols-1">
          {kusen.map((k, n) => (
            <figure key={k.id} className="min-w-0">
              <svg
                viewBox="-10 0 128 196"
                role="img"
                aria-label={`Penampang kusen ${k.id} cm`}
                className="block w-full"
              >
                <defs>
                  <pattern id={`tahun-${n}`} width="118" height="196" patternUnits="userSpaceOnUse">
                    <rect width="118" height="196" fill="#cd9a62" />
                    {Array.from({ length: 22 }, (_, i) => (
                      <circle
                        key={i}
                        cx={-18 + n * 30}
                        cy={210}
                        r={16 + i * 10.5 + (i % 3) * 1.6}
                        fill="none"
                        stroke="#8a5426"
                        strokeOpacity={0.28 + (i % 4) * 0.12}
                        strokeWidth={1 + (i % 3) * 0.8}
                      />
                    ))}
                  </pattern>
                </defs>
                <g transform={`translate(${108 - k.muka * 10} ${166 - k.dalam * 10})`}>
                  {/* Coakan tempat daun pintu */}
                  <path
                    d={`M0 0H${k.muka * 10}V${k.dalam * 10}H12V${k.dalam * 10 - 42}H0Z`}
                    fill={`url(#tahun-${n})`}
                    stroke="var(--foreground)"
                    strokeWidth="1.6"
                  />
                </g>
                <g
                  stroke="var(--foreground)"
                  strokeWidth="1.2"
                  fill="var(--foreground)"
                  fontSize="13"
                  fontWeight="600"
                >
                  <path
                    d={`M${108 - k.muka * 10} 176H108M${108 - k.muka * 10} 171v10M108 171v10M${98 - k.muka * 10} ${166 - k.dalam * 10}V166M${93 - k.muka * 10} ${166 - k.dalam * 10}h10M${93 - k.muka * 10} 166h10`}
                    fill="none"
                  />
                  <text x={108 - k.muka * 5} y="193" textAnchor="middle" stroke="none">
                    {k.muka}
                  </text>
                  <text x={90 - k.muka * 10} y={170 - k.dalam * 5} textAnchor="end" stroke="none">
                    {k.dalam}
                  </text>
                </g>
              </svg>
              <figcaption className="mt-2 text-center">
                <a
                  href={`#produk-kusen-${k.id}`}
                  className="inline-flex min-h-11 items-center font-serif text-[clamp(1.1rem,0.8rem+1.2vw,1.7rem)] font-semibold underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                >
                  {k.id}
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AjakanSection() {
  return (
    <section aria-labelledby="judul-ajakan" className="theme-dark relative isolate overflow-hidden">
      <Image
        src={fotoKarya('gelondong-truk')}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[50%_30%]"
      />
      <div className="absolute inset-0 -z-10 bg-[#1b1815]/80" />
      <div className="wrap py-[clamp(4rem,10vw,8rem)]">
        <h2
          id="judul-ajakan"
          className="reveal max-w-[18ch] font-serif text-[clamp(1.6rem,1rem+3.6vw,3.6rem)] leading-[1.06] font-semibold text-balance [overflow-wrap:anywhere]"
        >
          Punya ukuran atau foto contoh?
        </h2>
        <p className="reveal mt-4 max-w-[56ch] text-[1.08rem] leading-relaxed">
          Kirim lewat WhatsApp. Harga, lama pengerjaan, dan ongkos kirim kami jawab sebelum produksi
          dimulai.
        </p>
        <div className="reveal mt-7 flex flex-wrap gap-3">
          <WhatsAppButton>Kirim ukuran</WhatsAppButton>
          <Link
            href="/pesan/"
            className="inline-flex min-h-12 items-center rounded-md border border-foreground/50 px-6 font-semibold transition hover:border-foreground hover:bg-foreground hover:text-background"
          >
            Lihat cara pesan
          </Link>
        </div>
      </div>
    </section>
  );
}
