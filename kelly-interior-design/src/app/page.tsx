import Image from 'next/image';
import { PlusIcon } from '@/components/icons';
import { Marquee } from '@/components/Marquee';
import { QuoteCarousel } from '@/components/QuoteCarousel';
import { RoomSelector } from '@/components/RoomSelector';
import { OrderSteps } from '@/components/OrderSteps';
import { Placeholder } from '@/components/Placeholder';
import { ProjectStories } from '@/components/ProjectStories';
import { ApproachSteps } from '@/components/ApproachSteps';
import { HeroRotator } from '@/components/HeroRotator';
import { ProjectShowcase } from '@/components/ProjectShowcase';
import { SectionHeading } from '@/components/SectionHeading';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { getAllProducts, getCategories } from '@/data/products';
import { ProductCatalog } from '@/components/ProductCatalog';
import { SurveyComposer } from '@/components/SurveyComposer';
import { quotes } from '@/data/quotes';
import { getRooms } from '@/data/rooms';
import { siteConfig } from '@/lib/config';

const faqs = [
  {
    q: 'Apakah desain, warna, dan ukuran bisa custom?',
    a: 'Bisa. Semua furnitur dibuat sesuai ukuran ruang Anda. Warna dan model bebas pilih, dan Anda boleh kirim foto referensi lewat WhatsApp.',
  },
  {
    q: 'Material apa yang dipakai?',
    a: 'Umumnya Plywood 18 mm atau Blockmelamin 18 mm dengan finishing HPL TACO. Engsel soft close (slowmotion) dan rel double track sudah termasuk.',
  },
  {
    q: 'Furnitur apa saja yang bisa dibuat?',
    a: 'Kitchen set, kamar set, kamar set anak, wardrobe dan lemari, backdrop TV, wall panel dan partisi, meja kerja, hingga interior kantor.',
  },
  {
    q: 'Melayani daerah mana saja?',
    a: 'Workshop kami ada di Tambun Selatan, Bekasi. Karya kami sudah terpasang di Bekasi, Cikarang, Karawang, Bogor, dan Tangerang. Untuk lokasi lain, tanyakan dulu lewat WhatsApp.',
  },
  {
    q: 'Bagaimana cara mengetahui harga?',
    a: 'Harga menyesuaikan ukuran, model, dan aksesori. Setelah ukuran dan model disepakati, Anda mendapat penawaran lengkap sebelum produksi.',
  },
];

export default function HomePage() {
  const rooms = getRooms();

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative isolate -mt-16 overflow-hidden sm:-mt-20">
        <HeroRotator works={getAllProducts().length} categories={getCategories().length} />
      </section>

      {/* ---------- Intro: pendekatan 5 tahap (interaktif) ---------- */}
      <section id="tentang" aria-labelledby="judul-intro" className="scroll-mt-20 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ApproachSteps />
        </div>
      </section>

      {/* ---------- Proyek pilihan: panel gelap + 3 kartu ---------- */}
      <ProjectShowcase />

      {/* ---------- Kutipan inspiratif (tampil bila data diisi) ---------- */}
      {quotes.length > 0 && (
        <section
          aria-label="Kutipan inspiratif"
          className="theme-dark relative isolate overflow-hidden py-32 sm:py-40"
        >
          <Image
            src="/projects/kitchen-set-ddq8jgmew6d/01.webp"
            alt=""
            fill
            sizes="100vw"
            className="absolute inset-0 -z-10 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-black/60" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-page/90 via-transparent to-page/90" />
          <p className="reveal text-center text-xs font-semibold tracking-[0.25em] text-accent uppercase">
            Kalimat inspirasi
          </p>
          <div className="reveal reveal-blur px-4 pt-20 sm:px-6">
            <QuoteCarousel quotes={quotes} />
          </div>
        </section>
      )}

      {/* ---------- Room select ("pilih karakter") ---------- */}
      <section
        id="layanan"
        aria-labelledby="judul-ruang"
        className="relative scroll-mt-20 overflow-hidden bg-surface py-24"
      >
        {/* Cahaya latar dekoratif */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 size-[600px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            id="judul-ruang"
            eyebrow="Pilih ruang"
            title="Pilih Ruang, Temukan Karaktermu"
            description="Klik ruangan, lalu pilih karyanya untuk melihat foto lengkap dan detailnya."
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

      {/* ---------- Portofolio (semua karya) ---------- */}
      <section id="portofolio" aria-labelledby="judul-portofolio" className="scroll-mt-20 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            id="judul-portofolio"
            eyebrow="Portofolio"
            title="Karya Kelly Interior Design"
            description="Hasil pengerjaan asli di rumah pelanggan. Klik karya untuk melihat foto lengkap, lalu tanya model serupa via WhatsApp."
            align="center"
          />
          <div className="mt-12">
            <ProductCatalog products={getAllProducts()} categories={getCategories()} />
          </div>
        </div>
      </section>

      {/* ---------- Pita tagline ---------- */}
      <div className="bg-accent py-5 text-background">
        <Marquee duration="30s">
          {[
            'Kitchen Set Custom',
            'Workshop Sendiri di Bekasi',
            'Soft Close & Rel Double Track',
            'Dapur • Kamar • Lemari • Backdrop TV',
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

      {/* ---------- Our Project & Delivered (sorotan IG) ---------- */}
      <section
        id="video"
        aria-labelledby="judul-story"
        className="scroll-mt-20 border-t border-line py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              id="judul-story"
              eyebrow="Video • Instagram"
              title="Lihat Hasilnya Lebih Dekat"
              description="Video asli hasil pemasangan di rumah pelanggan. Klik video untuk menonton layar penuh."
            />
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm transition-colors hover:border-accent"
            >
              Lihat lainnya di Instagram
              <span className="sr-only"> (tab baru)</span>
            </a>
          </div>
          <div className="mt-10">
            <ProjectStories />
          </div>
        </div>
      </section>

      <OrderSteps />

      {/* ---------- FAQ ---------- */}
      <section aria-labelledby="judul-faq" className="py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading id="judul-faq" eyebrow="Pertanyaan umum" title="Seputar Layanan" />
            <div data-stagger className="mt-8 divide-y divide-line border-y border-line">
              {faqs.map((f, i) => (
                <details key={f.q} className="reveal reveal-left group py-5" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg transition-colors group-open:text-accent-strong [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <PlusIcon className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  <p className="mt-3 pr-8 text-sm leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="reveal reveal-right theme-dark relative hidden aspect-[4/5] overflow-hidden rounded-3xl lg:block">
            <Image
              src="/projects/wardrobe-duiuk4nd8y3/01.webp"
              alt="Wardrobe custom setinggi plafon"
              fill
              sizes="50vw"
              className="absolute inset-0 object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 bg-gradient-to-t from-black/80 to-transparent p-6 pt-20">
              {[
                'Dapur',
                'Ruang Keluarga',
                'Kamar Tidur',
                'Kamar Anak',
                'Kolong Tangga',
                'Ruang Kerja',
              ].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-foreground/40 px-3 py-1 text-xs backdrop-blur"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Kontak ---------- */}
      <section
        id="kontak"
        aria-labelledby="judul-kontak"
        className="scroll-mt-20 border-t border-line bg-surface/40 py-24"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHeading
            id="judul-kontak"
            eyebrow="Kontak"
            title="Siap Mewujudkan Interior Impian?"
            description="Semua pertanyaan dan pemesanan kami layani lewat WhatsApp. Melayani Bekasi, Cikarang, Karawang, dan sekitarnya."
            align="center"
          />
          <div className="reveal mt-10 flex flex-wrap justify-center gap-3 text-sm">
            <WhatsAppButton>Chat {siteConfig.waDisplay}</WhatsAppButton>
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-line px-6 py-3 transition-colors hover:border-accent"
            >
              Instagram {siteConfig.instagramHandle}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center rounded-full border border-line px-6 py-3 transition-colors hover:border-accent"
            >
              {siteConfig.email}
            </a>
          </div>

          {/* Peta lokasi workshop (embed Google Maps dari klien) */}
          <div className="reveal mt-10 overflow-hidden rounded-3xl border border-line bg-surface">
            <iframe
              src={siteConfig.mapsEmbed}
              title="Peta lokasi workshop Kelly Interior Design di Tambun Selatan, Bekasi"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="block h-72 w-full border-0 sm:h-96"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm">
              <span className="text-muted">{siteConfig.address}</span>
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent-strong hover:underline"
              >
                Buka di Google Maps
                <span className="sr-only"> (tab baru)</span>
              </a>
            </div>
          </div>
          <SurveyComposer />
        </div>
      </section>
    </>
  );
}
