import type { Metadata } from 'next';
import Image from 'next/image';
import { PlusIcon } from '@/components/icons';
import { OrderSteps } from '@/components/OrderSteps';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { WhatsAppButton } from '@/components/WhatsAppButton';

export const metadata: Metadata = {
  title: 'Cara Pesan',
  description:
    'Cara memesan interior custom di Nadira Furniture: survei gratis, desain 3D, lalu pengerjaan dan pemasangan. Lengkap dengan FAQ.',
  alternates: { canonical: '/cara-pesan' },
};

const prep = [
  ['Foto & ukuran ruang', 'Foto sudut ruangan dan perkiraan panjang × tinggi dinding.'],
  ['Foto referensi', 'Contoh model dari Instagram atau Pinterest yang Anda suka.'],
  ['Pilihan warna', 'Warna atau motif HPL yang diinginkan (boleh menyusul).'],
  ['Lokasi survei', 'Alamat atau titik Google Maps untuk jadwal kunjungan.'],
] as const;

const faqs = [
  {
    q: 'Apakah desain, warna, dan ukuran bisa custom?',
    a: 'Bisa. Semua furnitur dibuat sesuai ukuran ruang Anda. Warna dan motif HPL bebas pilih, dan Anda boleh kirim foto referensi lewat WhatsApp.',
  },
  {
    q: 'Apakah survei dan konsultasi berbayar?',
    a: 'Gratis. Tim kami datang mengukur lokasi dan memberi saran model yang cocok tanpa biaya.',
  },
  {
    q: 'Pakai bahan apa?',
    a: 'Standar kami multiplek 18 mm dengan finishing HPL original TACO: kuat, tahan lembap, dan mudah dibersihkan.',
  },
  {
    q: 'Melayani daerah mana saja?',
    a: 'Kami berbasis di Bandung dan melayani Bandung Raya. Untuk lokasi di luar itu, tanyakan dulu lewat WhatsApp.',
  },
  {
    q: 'Bagaimana cara mengetahui harga?',
    a: 'Harga dihitung per meter dan menyesuaikan model serta aksesori. Setelah survei, Anda mendapat penawaran lengkap sebelum produksi.',
  },
];

export default function CaraPesanPage() {
  return (
    <>
      <PageHero
        eyebrow="Cara Pesan"
        title="Dari Satu Chat Sampai Terpasang Rapi"
        description="Tiga langkah sederhana: survei gratis, desain 3D, lalu pengerjaan dan pemasangan oleh tim kami."
        image="/projects/kitchen-set-hitam-minibar/01.webp"
      />

      <OrderSteps />

      {/* ---------- Yang perlu disiapkan ---------- */}
      <section aria-labelledby="judul-siapkan" className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              id="judul-siapkan"
              eyebrow="Sebelum chat"
              title="Siapkan Ini Agar Lebih Cepat"
              description="Tidak wajib lengkap. Kirim saja yang ada, sisanya kami bantu saat survei."
            />
            <ol data-stagger className="mt-8 grid gap-4 sm:grid-cols-2">
              {prep.map(([t, x], i) => (
                <li key={t} className="reveal rounded-2xl border border-line p-5">
                  <span className="font-mono text-xs text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 font-semibold">{t}</h3>
                  <p className="mt-1 text-sm text-muted">{x}</p>
                </li>
              ))}
            </ol>
            <div className="reveal mt-8">
              <WhatsAppButton>Kirim lewat WhatsApp</WhatsAppButton>
            </div>
          </div>
          <div className="reveal reveal-right relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image
              src="/projects/lemari-cermin-kayu/01.webp"
              alt="Lemari kayu dengan cermin"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section aria-labelledby="judul-faq" className="border-t border-line bg-surface/40 py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeading
            id="judul-faq"
            eyebrow="Pertanyaan umum"
            title="Seputar Pemesanan"
            align="center"
          />
          <div data-stagger className="mt-10 divide-y divide-line border-y border-line">
            {faqs.map((f, i) => (
              <details key={f.q} className="reveal group py-5" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg transition-colors group-open:text-accent-strong [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <PlusIcon className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="mt-3 pr-8 text-sm leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
