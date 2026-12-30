import Image from 'next/image';
import Link from 'next/link';
import { ApproachSteps } from '@/components/ApproachSteps';
import { HeroRotator } from '@/components/HeroRotator';
import { ArrowIcon } from '@/components/icons';
import { JsonLd } from '@/components/JsonLd';
import { ProjectShowcase } from '@/components/ProjectShowcase';
import { QuoteCarousel } from '@/components/QuoteCarousel';
import { RoomSelector } from '@/components/RoomSelector';
import { Rumah3DSection } from '@/components/Rumah3DSection';
import { SectionHeading } from '@/components/SectionHeading';
import { TahapSection } from '@/components/TahapSection';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { pekerjaan } from '@/data/products';
import { quotes } from '@/data/quotes';
import { getRooms } from '@/data/rooms';
import { siteConfig } from '@/lib/config';

export const metadata = { alternates: { canonical: '/' } };

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'GeneralContractor',
          name: siteConfig.name,
          alternateName: 'RMEN Construction',
          description: siteConfig.description,
          url: siteConfig.url,
          telephone: `+${siteConfig.waNumber}`,
          image: new URL('/og.jpg', siteConfig.url).href,
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Jl. T. Panglima Polem No. 68, Peunayong',
            addressLocality: 'Banda Aceh',
            addressRegion: 'Aceh',
            postalCode: '24415',
            addressCountry: 'ID',
          },
          areaServed: { '@type': 'AdministrativeArea', name: 'Aceh' },
          sameAs: [siteConfig.instagram, siteConfig.threads],
        }}
      />
      {/* ---------- Hero ---------- */}
      <section className="theme-dark relative isolate -mt-16 overflow-hidden sm:-mt-20">
        <HeroRotator />
      </section>

      <TahapSection />

      {/* ---------- Proyek pilihan ---------- */}
      <div className="py-[clamp(2rem,5vw,4rem)]">
        <ProjectShowcase />
      </div>

      <Rumah3DSection />

      {/* ---------- Pendekatan 5 tahap (interaktif) ---------- */}
      <section
        id="tentang"
        aria-labelledby="judul-intro"
        className="scroll-mt-20 py-[clamp(3.5rem,8vw,6.5rem)]"
      >
        <div className="mx-auto max-w-7xl px-4 max-[219px]:px-2.5 sm:px-6">
          <ApproachSteps />
        </div>
      </section>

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
            title="Pilih Jenis Bangunan Anda"
            description="Klik jenis bangunan, lalu pilih proyeknya untuk melihat foto, lokasi, dan status pekerjaan."
            align="center"
          />
          <div className="reveal reveal-blur mt-12">
            <RoomSelector rooms={getRooms()} />
          </div>
        </div>
      </section>

      {/* ---------- Kutipan inspiratif (tampil bila data diisi) ---------- */}
      <section
        aria-label="Kutipan inspiratif"
        className="theme-dark relative isolate overflow-hidden py-32 sm:py-40"
      >
        <Image
          src="/projects/warkop-aceh-utara/03.webp"
          alt=""
          fill
          sizes="100vw"
          className="absolute inset-0 -z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-black/60" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-page/90 via-transparent to-page/90" />
        <div className="reveal reveal-blur px-4 sm:px-6">
          <QuoteCarousel quotes={quotes} />
        </div>
      </section>

      {/* ---------- Ajakan ---------- */}
      <section aria-labelledby="judul-ajakan" className="py-[clamp(4rem,9vw,7rem)]">
        <div className="mx-auto max-w-7xl px-4 max-[219px]:px-2.5 sm:px-6">
          <SectionHeading
            id="judul-ajakan"
            title="Ceritakan bangunan yang Anda rencanakan"
            description="Kirim foto lahan atau bangunannya lewat WhatsApp. Kami layani proyek di seluruh Provinsi Aceh."
            align="center"
          />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <WhatsAppButton>Konsultasi lewat WhatsApp</WhatsAppButton>
            <Link
              href="/portofolio/"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-foreground/30 px-6 text-sm font-semibold transition-colors hover:border-accent hover:text-accent-strong"
            >
              Lihat {pekerjaan.length} pekerjaan <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
