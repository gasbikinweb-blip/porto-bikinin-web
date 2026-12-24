// Susunan tiap halaman (Paket Bulan: 3 halaman, 100 pekerjaan). Tiap bagian hanya tampil di satu halaman.
import Image from 'next/image';
import Link from 'next/link';
import { Katalog } from '@/components/Katalog';
import { MediaGallery } from '@/components/MediaGallery';
import { PageBanner } from '@/components/PageBanner';
import { StudioRumah } from '@/components/StudioRumah';
import { ArrowRight } from '@/components/icons';
import { Container } from '@/components/ui';
import { pekerjaan, videos } from '@/data/media';
import { kelompok } from '@/data/pekerjaan';
import {
  CaraKerjaSection,
  EdukasiSection,
  FaqSection,
  KontakSection,
  LayananSection,
  TentangSection,
} from './sections';
import { ChannelsSection, HomeCtaBand, PrepSection } from './extra';

const section = 'scroll-mt-24 py-20 md:py-28';
const judul = 'text-3xl font-bold tracking-tight md:text-4xl';
const lapangan = videos.slice(0, 6);

function MoreLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-fg/30 px-6 py-3 text-sm font-semibold transition-colors hover:border-amber hover:bg-amber hover:text-accent-fg md:self-auto"
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

/* ---------------- Beranda ---------------- */

const SAMPUL: Record<string, string> = {
  perencanaan: 'desain-3d-eksterior',
  pondasi: 'pondasi-batu-kali',
  struktur: 'pelat-lantai',
  dinding: 'pagar-tembok',
  atap: 'atap-limasan',
  instalasi: 'tandon-air',
  interior: 'ruang-tamu',
};

/** Tujuh kelompok pekerjaan; masing-masing membuka katalog yang sudah tersaring */
function KelompokSection() {
  return (
    <section className={section}>
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className={judul}>100 pekerjaan yang bisa Anda tanyakan</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">
              Dari ukur lahan sampai ruang tamu. Sebagian berupa foto dan video proyek kami, sisanya
              model 3D yang bisa Anda putar untuk melihat cara kerjanya.
            </p>
          </div>
          <MoreLink href="/pekerjaan/">Buka katalog</MoreLink>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
          {kelompok.map((k, i) => (
            <li key={k.id} className={i === 0 ? 'col-span-2 md:col-span-1 lg:col-span-2' : ''}>
              <Link
                href={`/pekerjaan/#kelompok-${k.id}`}
                className={`group relative block h-full overflow-hidden rounded-3xl bg-[#ebe3d7] text-[#2b1d14] ${i === 0 ? 'min-h-52' : 'aspect-square lg:aspect-[4/5]'}`}
              >
                <span className="absolute inset-x-0 top-12 bottom-0 md:top-16">
                  <Image
                    src={`/images/kerja/${SAMPUL[k.id]}.webp`}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="absolute inset-x-0 top-0 p-4 md:p-6">
                  <span className="block leading-snug font-bold md:text-lg">{k.label}</span>
                  <span className="mt-0.5 block text-sm">
                    {pekerjaan.filter((m) => m.grup === k.id).length} pekerjaan
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function HomePageView() {
  return (
    <>
      <StudioRumah />
      <section className={section}>
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className={judul}>Yang asli, langsung dari lapangan</h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted">
                Rekaman tim kami saat menggali, merakit besi, mengecor, dan memasang dinding.
              </p>
            </div>
            <MoreLink href="/pekerjaan/">Lihat semua</MoreLink>
          </div>
          <MediaGallery items={lapangan} layout="video" />
        </Container>
      </section>
      <div className="bg-surface/60">
        <KelompokSection />
      </div>
      <LayananSection />
      <CaraKerjaSection />
      <TentangSection />
      <div className="pt-20 md:pt-28">
        <HomeCtaBand />
      </div>
    </>
  );
}

/* ---------------- Pekerjaan ---------------- */

export function PekerjaanPageView() {
  return (
    <>
      <PageBanner
        eyebrow="Pekerjaan"
        title="100 pekerjaan, dari tanah sampai finishing"
        intro="Buka salah satu untuk melihat penjelasan, satuan di RAB, dan apa yang menentukan biayanya. Model bertanda Ilustrasi 3D bisa diputar."
        image="/video/pasang-bata.webp"
      />
      <section id="daftar" className="scroll-mt-20 py-14 md:py-20">
        <Container>
          <h2 className="sr-only">Daftar pekerjaan</h2>
          <Katalog />
        </Container>
      </section>
      <div className="bg-surface/60">
        <EdukasiSection />
      </div>
    </>
  );
}

/* ---------------- Kontak ---------------- */

const AREA = [
  ['Badung', 'Canggu, Seminyak, Kuta, Jimbaran, Nusa Dua, Uluwatu'],
  ['Denpasar', 'Denpasar Kota, Sanur, Renon'],
  ['Gianyar', 'Ubud, Gianyar, Sukawati'],
  ['Tabanan', 'Tabanan, Kediri, Kerambitan'],
  ['Bali Timur', 'Klungkung, Bangli, Karangasem'],
  ['Bali Utara & Barat', 'Buleleng (Singaraja), Jembrana'],
] as const;

/** Area layanan: daftar wilayah Bali yang dilayani */
function AreaSection() {
  return (
    <section className={`${section} bg-surface/60`}>
      <Container>
        <h2 className={judul}>Melayani proyek di seluruh Bali</h2>
        <iframe
          src="https://www.google.com/maps?q=Bali&z=9&output=embed"
          title="Peta Pulau Bali"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="mt-8 h-80 w-full rounded-3xl border-0 bg-surface md:h-[26rem]"
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AREA.map(([name, detail]) => (
            <li
              key={name}
              className="flex gap-4 rounded-3xl border border-line bg-bg p-5 md:p-6"
              data-reveal-block
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface text-amber">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                >
                  <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
              </span>
              <span>
                <span className="block font-semibold">{name}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function KontakPageView() {
  return (
    <>
      <PageBanner
        eyebrow="Kontak"
        title="Diskusikan rencana bangunan Anda"
        intro="Konsultasi gratis lewat WhatsApp. Pilih lokasi, cek pratinjau pesan, lalu kirim. Kami melayani seluruh Bali."
        image="/video/hero.webp"
      />
      <ChannelsSection />
      <div className="pt-12 md:pt-16">
        <KontakSection />
      </div>
      <PrepSection />
      <AreaSection />
      <FaqSection />
    </>
  );
}
