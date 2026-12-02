// Susunan tiap halaman (Paket Pro: 5 halaman). Setiap bagian hanya tampil di SATU halaman;
// Beranda berisi ringkasan singkat yang mengarahkan ke halaman lengkapnya.
import Image from 'next/image';
import Link from 'next/link';
import { MediaGallery } from '@/components/MediaGallery';
import { PageBanner } from '@/components/PageBanner';
import { ArrowRight } from '@/components/icons';
import { Container, Eyebrow, SectionHeading } from '@/components/ui';
import { projectTypes, services } from '@/data/content';
import { videos } from '@/data/media';
import { keys } from '@/data/share';
import { site } from '@/data/site';
import { buildWhatsAppLink } from '@/lib/config';
import {
  CaraKerjaSection,
  EdukasiSection,
  FaqSection,
  FilosofiSection,
  HeroSection,
  InteriorSection,
  KontakSection,
  LayananSection,
  ProyekSection,
  TentangSection,
} from './sections';
import {
  ChannelsSection,
  DeliverablesSection,
  EduAccountSection,
  GalleryStats,
  HomeCtaBand,
  HomeEduTeaser,
  InstagramSection,
  PackagesSection,
  PrepSection,
  PromiseSection,
  SimilarProjectCta,
  StagesTimeline,
  ValuesSection,
  WhyPlanSection,
} from './extra';

const section = 'scroll-mt-24 py-20 md:py-28';

function MoreLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 rounded-full border border-fg/30 px-6 py-3 text-sm font-semibold transition-colors hover:border-amber hover:bg-amber hover:text-accent-fg"
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

/* ---------------- Beranda ---------------- */

/** Ringkasan 6 layanan: kartu ringkas tanpa gambar; klik membuka detail di halaman Layanan */
function HomeServicesSummary() {
  return (
    <section className={section}>
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Layanan Kami</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Satu tim, dari rencana sampai serah terima
            </h2>
          </div>
          <MoreLink href="/layanan/">Semua layanan</MoreLink>
        </div>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.title} className="bg-bg" data-reveal-block>
              <Link
                href={`/layanan/#${keys.layanan(s.title)}`}
                className="group flex h-full flex-col p-6 transition-colors hover:bg-surface md:p-7"
              >
                <span className="font-serif text-3xl text-amber">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="mt-3 text-lg font-semibold">{s.title}</span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.text}</span>
                <span className="mt-4 text-xs font-semibold text-amber group-hover:underline">
                  Lihat detail →
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/** Cuplikan profil: foto + 1 paragraf + tautan ke halaman Tentang */
function HomeAboutTeaser() {
  return (
    <section className={`${section} bg-surface/60`}>
      <Container className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl" data-reveal-block>
          <Image
            src="/video/tulangan.webp"
            alt="Tim Escape Construction merakit tulangan di lokasi proyek"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div data-reveal-block>
          <Eyebrow>Tentang {site.name}</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Setiap bangunan berkualitas berawal dari perencanaan yang tepat
          </h2>
          <p className="mt-5 leading-relaxed text-muted">
            Kami bergerak di bidang jasa konstruksi, perencanaan bangunan, dan desain arsitektur di
            Bali, dengan mengutamakan transparansi biaya, ketepatan teknis, dan komunikasi yang baik
            dengan klien.
          </p>
          <div className="mt-7">
            <MoreLink href="/tentang/">Kenali kami lebih dekat</MoreLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function HomePageView() {
  return (
    <>
      <HeroSection />
      <HomeServicesSummary />
      <WhyPlanSection />
      <HomeAboutTeaser />
      <section className={section}>
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Dari Lapangan" title="Proyek terbaru kami" />
            <MoreLink href="/proyek/">Semua proyek &amp; galeri</MoreLink>
          </div>
          <MediaGallery items={videos.slice(0, 6)} layout="video" />
        </Container>
      </section>
      <HomeEduTeaser />
      <HomeCtaBand />
    </>
  );
}

/* ---------------- Tentang ---------------- */

export function TentangPageView() {
  return (
    <>
      <PageBanner
        eyebrow="Tentang Kami"
        title="Membangun ruang & harapan, berawal dari perencanaan yang tepat"
        intro="Perusahaan jasa konstruksi, perencanaan bangunan, dan desain arsitektur di Bali yang mengutamakan perencanaan matang, biaya transparan, dan kualitas pekerjaan."
        image="/video/sloof.webp"
      />
      <TentangSection />
      <ValuesSection />
      <FilosofiSection />
      <PromiseSection />
      <EduAccountSection />
    </>
  );
}

/* ---------------- Layanan ---------------- */

const BUILD_IMG: Record<string, string> = {
  'Rumah Tinggal': '/images/interior/render-2.webp',
  Kost: '/video/pasang-bata.webp',
  Kafe: '/images/interior/render-1.webp',
  Kantor: '/video/dinding-kolom.webp',
  Renovasi: '/video/panel-interior-2.webp',
  Interior: '/images/interior/06.webp',
};

/** Jenis bangunan yang dikerjakan: kartu bergambar, klik langsung konsultasi via WhatsApp */
function BuildingTypesSection() {
  return (
    <section className={`${section} bg-surface/60`}>
      <Container>
        <SectionHeading eyebrow="Jenis Bangunan" title="Bangunan yang kami kerjakan" />
        <p className="mt-5 max-w-2xl leading-relaxed text-muted">
          Dari hunian pribadi sampai ruang usaha. Pilih jenis bangunan Anda untuk langsung
          berkonsultasi.
        </p>
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {projectTypes.map((p) => (
            <li key={p.label} data-reveal-block>
              <a
                href={buildWhatsAppLink(
                  `Halo ${site.name}, saya ingin konsultasi untuk proyek ${p.label.toLowerCase()}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-[4/3] overflow-hidden rounded-3xl bg-ink text-white"
              >
                <Image
                  src={BUILD_IMG[p.label] ?? '/video/hero.webp'}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-4 md:p-6">
                  <span className="block text-[11px] text-white/70 md:text-xs">{p.hint}</span>
                  <span className="mt-0.5 block text-lg font-semibold md:text-2xl">{p.label}</span>
                  <span className="mt-2 hidden text-xs font-semibold text-white/80 group-hover:underline sm:block">
                    Konsultasi via WhatsApp →
                  </span>
                </span>
                <span className="sr-only"> (WhatsApp, tab baru)</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function LayananPageView() {
  return (
    <>
      <PageBanner
        eyebrow="Layanan"
        title="Dari rencana sampai serah terima"
        intro="Perencanaan, desain & gambar kerja, RAB, pelaksanaan, pengawasan, hingga renovasi. Klik setiap layanan untuk melihat detail dan langsung bertanya lewat WhatsApp."
        image="/video/dinding-kolom.webp"
      />
      <LayananSection />
      <PackagesSection />
      <BuildingTypesSection />
      <DeliverablesSection />
      <CaraKerjaSection />
    </>
  );
}

/* ---------------- Proyek ---------------- */

export function ProyekPageView() {
  return (
    <>
      <PageBanner
        eyebrow="Proyek & Galeri"
        title="Dokumentasi pekerjaan kami"
        intro="Video proyek dari pondasi sampai finishing, desain interior beserta material pilihan, dan materi edukasi konstruksi."
        image="/video/pasang-bata.webp"
      />
      <GalleryStats />
      <ProyekSection />
      <StagesTimeline />
      <InteriorSection />
      <EdukasiSection />
      <InstagramSection />
      <SimilarProjectCta />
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
        <SectionHeading eyebrow="Area Layanan" title="Melayani proyek di seluruh Bali" />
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
