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
    q: 'Apakah bisa desain saja tanpa pembangunan?',
    a: 'Bisa. Kami melayani desain saja (arsitektur, interior, dan visual 3D), atau sekaligus pembangunan (design & build) agar satu tim mengawal dari awal sampai selesai.',
  },
  {
    q: 'Melayani daerah mana saja?',
    a: 'Seluruh Provinsi Aceh. Proyek kami tersebar di Banda Aceh, Aceh Besar, Bireuen, Langsa, Sigli, Nagan Raya, hingga Aceh Utara.',
  },
  {
    q: 'Bangunan apa saja yang bisa dikerjakan?',
    a: 'Rumah tinggal, kafe dan restoran, klinik dan laboratorium, kos dan guesthouse, toko, kantor, serta interior kamar dan dapur.',
  },
  {
    q: 'Apakah ada visual 3D sebelum dibangun?',
    a: 'Ada. Desain dibuat dalam visual 3D terlebih dahulu supaya Anda bisa melihat dan menyetujui hasilnya sebelum pekerjaan dimulai.',
  },
  {
    q: 'Bagaimana cara mengetahui biayanya?',
    a: 'Biaya menyesuaikan luas, desain, dan material. Setelah konsultasi dan survei, Anda mendapat rincian biaya sebelum pekerjaan dimulai.',
  },
];

export default function HomePage() {
  const rooms = getRooms();

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="theme-dark relative isolate -mt-16 overflow-hidden sm:-mt-20">
        <HeroRotator />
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
            src="/projects/coffee-shop-bireuen/01.webp"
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
            eyebrow="Jenis bangunan"
            title="Pilih Jenis Bangunan Anda"
            description="Klik jenis bangunan, lalu pilih proyeknya untuk melihat foto, lokasi, dan status pekerjaan."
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
            title="Portofolio RMEN Construction"
            description="Proyek desain dan pembangunan kami di Aceh. Klik proyek untuk melihat foto lengkap, lalu tanyakan proyek serupa via WhatsApp."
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
            'Design & Build',
            'Provinsi Aceh',
            'Konsultasi Gratis',
            'Rumah • Kafe • Klinik • Kos',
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
              description="Video proyek dan progres pembangunan dari Instagram kami. Klik video untuk menonton layar penuh."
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
              src="/projects/walk-in-closet/01.webp"
              alt="Walk-in closet bergaya klasik modern"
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
            title="Siap Mewujudkan Bangunan Impian?"
            description="Konsultasi desain dan pembangunan kami layani lewat WhatsApp, untuk proyek di seluruh Provinsi Aceh."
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
          </div>
          <SurveyComposer />
        </div>
      </section>
    </>
  );
}
