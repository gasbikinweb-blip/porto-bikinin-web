// Bagian-bagian halaman (dipakai bersama oleh Beranda, Tentang, Layanan, Proyek, Kontak)
import Image from 'next/image';
import { HeroBookCard } from '@/components/HeroBookCard';
import { HeroRotator } from '@/components/HeroRotator';
import { QuoteRotator } from '@/components/QuoteRotator';
import { EduGallery, ServicesList, StepsList } from '@/components/InfoModals';
import { Container, Eyebrow, SectionHeading } from '@/components/ui';

import { ArrowRight, ArrowUpRight, SocialIcons } from '@/components/icons';
import { ContactWa } from '@/components/ContactWa';
import { MediaGallery } from '@/components/MediaGallery';
import { faqs, misi, visi } from '@/data/content';
import { interiorItems, videos } from '@/data/media';
import { site } from '@/data/site';
import { ui } from '@/i18n/ui';
import { buildWhatsAppLink } from '@/lib/config';

const t = ui.id;
const section = 'scroll-mt-24 py-20 md:py-28';

export function HeroSection() {
  return (
    <>
      {/* Hero: latar video, teks + tombol di kiri, kartu konsultasi di kanan, 4 keunggulan di bawah */}
      <section className="relative isolate bg-ink text-white">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <video
            className="h-full w-full object-cover"
            src="/video/hero.mp4"
            poster="/video/hero.webp"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/35" />
        </div>
        <Container className="grid items-center gap-10 pt-14 pb-36 md:pt-20 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14 lg:pb-44">
          <div className="fade-up">
            <p className="inline-flex rounded-full border border-white/35 bg-white/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-white uppercase backdrop-blur">
              Kontraktor &amp; Konsultan Konstruksi · Bali
            </p>
            <HeroRotator />
            <p className="mt-6 text-sm font-semibold">Mari bicarakan proyek Anda</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href={buildWhatsAppLink(t.quoteWa)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#3a1c0b] shadow-lg transition-colors hover:bg-[#ece7e1]"
              >
                Minta Estimasi RAB
                <ArrowRight className="h-4 w-4" />
                <span className="sr-only">{t.viaWaNewTab}</span>
              </a>
              <a href={`tel:+${site.whatsapp[0].number}`} className="group flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 transition-colors group-hover:bg-white group-hover:text-[#3a1c0b]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="text-sm leading-tight">
                  <span className="block text-white/70">Telepon sekarang</span>
                  <span className="block font-semibold">{site.whatsapp[0].label}</span>
                </span>
              </a>
            </div>
          </div>
          <div className="fade-up lg:justify-self-end lg:w-full lg:max-w-sm">
            <HeroBookCard />
          </div>
        </Container>
      </section>

      {/* 4 keunggulan, menimpa batas bawah hero */}
      <Container className="relative z-10 -mt-24 lg:-mt-28">
        <ul className="grid overflow-hidden rounded-3xl bg-bg shadow-xl sm:grid-cols-2 lg:grid-cols-4">
          {[
            [
              'Perencanaan Matang',
              'Konsep, desain, dan gambar kerja disusun teliti sebelum membangun.',
              'M4 20h16M6 20V9l6-5 6 5v11M10 20v-6h4v6',
            ],
            [
              'Biaya Transparan',
              'RAB rinci per item pekerjaan, tanpa biaya tersembunyi.',
              'M7 3h10v18l-2-1.5L13 21l-1-1.5L11 21l-2-1.5L7 21zM10 8h4M10 12h4M10 16h2',
            ],
            [
              'Pengawasan Rutin',
              'Tim kami mengawal mutu, waktu, dan biaya di lapangan.',
              'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
            ],
            [
              'Seluruh Bali',
              'Melayani Denpasar, Badung, Gianyar, Tabanan, dan sekitarnya.',
              'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
            ],
          ].map(([title, text, d], i) => (
            <li
              key={title}
              className={`p-6 text-center md:p-7 ${i === 2 ? 'bg-ink text-white' : 'border-line max-lg:border-b sm:border-r'}`}
            >
              <span
                className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full ${i === 2 ? 'bg-white/10 text-white' : 'bg-surface text-amber'}`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                >
                  <path d={d} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p
                className={`mt-2 text-sm leading-relaxed ${i === 2 ? 'text-white/70' : 'text-muted'}`}
              >
                {text}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}

export function LayananSection() {
  return (
    <>
      {/* Layanan: kartu bergambar dengan tombol kontak */}
      <section id="layanan" className={section}>
        <Container>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Layanan Escape Construction
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Dari rencana sampai serah terima, dikerjakan satu tim. Klik layanan untuk melihat detail
            dan bertanya.
          </p>
          <ServicesList />

          {/* Kartu lebar: gambar kiri, teks kanan */}
          <div
            className="mt-14 grid items-center gap-8 rounded-3xl border border-line bg-surface/60 p-4 md:grid-cols-[1.1fr_1fr] md:p-6"
            data-reveal-block
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">
              <Image
                src="/video/pasang-bata.webp"
                alt="Pemasangan bata lantai atas di proyek Escape Construction"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-2 md:p-4">
              <h3 className="text-2xl font-bold tracking-tight md:text-3xl">
                Membangun di Seluruh Bali
              </h3>
              <p className="mt-4 leading-relaxed text-muted">
                Tim kami turun langsung ke lokasi: dari survei lahan, galian pondasi, struktur,
                hingga finishing interior. Progres pekerjaan dilaporkan rutin supaya Anda selalu
                tahu kondisi proyek.
              </p>
              <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-muted">Area</dt>
                  <dd className="font-semibold">Denpasar, Badung, Gianyar, dll.</dd>
                </div>
                <div>
                  <dt className="text-muted">Proyek</dt>
                  <dd className="font-semibold">Rumah, kost, kafe, kantor</dd>
                </div>
              </dl>
              <a
                href="/proyek/"
                className="mt-6 inline-flex rounded-full bg-amber px-6 py-2.5 text-sm font-semibold text-accent-fg hover:opacity-90"
              >
                Lihat Proyek
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

export function TentangSection() {
  return (
    <>
      {/* Tentang: judul besar + lencana berputar, foto membulat + teks + tombol, angka, misi */}
      <section id="tentang" className={`${section} bg-surface/60`}>
        <Container>
          <div className="flex items-start justify-between gap-8">
            <h2 className="max-w-3xl text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Plan Right, Build with Confidence.
            </h2>
            <a
              href="/kontak/"
              className="relative hidden h-36 w-36 shrink-0 md:block"
              aria-label="Ke bagian kontak"
            >
              <svg
                viewBox="0 0 100 100"
                className="spin-slow h-full w-full text-fg"
                aria-hidden="true"
              >
                <defs>
                  <path id="lingkar" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                </defs>
                <circle
                  cx="50"
                  cy="50"
                  r="49"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity=".2"
                />
                <text fontSize="9.5" letterSpacing="3.2" fill="currentColor">
                  <textPath href="#lingkar">ESCAPE • CONSTRUCTION • BALI •</textPath>
                </text>
              </svg>
              <span className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber text-accent-fg">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </a>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-[1.4fr_1fr]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl" data-reveal-block>
              <Image
                src="/video/sloof.webp"
                alt="Tim Escape Construction mengerjakan sloof di lokasi proyek"
                fill
                sizes="(min-width: 768px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col" data-reveal-block>
              <p className="text-lg leading-relaxed">
                {site.name} bergerak di bidang jasa konstruksi, perencanaan bangunan, dan desain
                arsitektur, dengan komitmen menghadirkan solusi pembangunan yang profesional,
                terencana, dan berorientasi pada kualitas.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Setiap proyek yang baik dimulai dari perencanaan yang matang. Kami teliti di setiap
                tahap: konsultasi, desain, gambar kerja, perhitungan RAB, hingga pelaksanaan dan
                pengawasan konstruksi, dengan biaya yang transparan dan komunikasi yang terbuka.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {['Konsultasi', 'Desain', 'Gambar Kerja', 'RAB', 'Pelaksanaan', 'Pengawasan'].map(
                  (x) => (
                    <li key={x} className="rounded-full border border-line bg-bg px-3 py-1 text-xs">
                      {x}
                    </li>
                  ),
                )}
              </ul>
              <div className="mt-8 grid grid-cols-2 gap-3 md:mt-auto">
                <a
                  href={buildWhatsAppLink(t.defaultWa)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-amber px-5 py-3.5 text-center text-sm font-semibold text-accent-fg hover:opacity-90"
                >
                  Konsultasi
                  <span className="sr-only">{t.viaWaNewTab}</span>
                </a>
                <a
                  href={`tel:+${site.whatsapp[0].number}`}
                  className="rounded-full border border-fg/40 px-5 py-3.5 text-center text-sm font-semibold hover:border-fg"
                >
                  Telepon Kami
                </a>
              </div>
            </div>
          </div>

          <ul className="mt-14 grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              ['6', 'Jenis layanan'],
              ['5', 'Tahap kerja yang jelas'],
              ['12', 'Video proyek di lapangan'],
              ['100%', 'Melayani seluruh Bali'],
            ].map(([n, l]) => (
              <li key={l}>
                <p className="text-4xl font-bold tracking-tight md:text-5xl">{n}</p>
                <p className="mt-1 text-sm text-muted">{l}</p>
              </li>
            ))}
          </ul>

          <div className="mt-16 grid items-center gap-8 md:grid-cols-2">
            <div className="relative h-72 md:h-96" data-reveal-block>
              <div className="absolute top-0 left-0 h-3/4 w-3/4 overflow-hidden rounded-3xl">
                <Image
                  src="/images/interior/render-1.webp"
                  alt="Render desain kitchen dan pantry"
                  fill
                  sizes="(min-width: 768px) 38vw, 75vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute right-0 bottom-0 h-3/5 w-3/5 overflow-hidden rounded-3xl border-8 border-surface">
                <Image
                  src="/video/panel-interior-2.webp"
                  alt="Hasil pemasangan panel dinding interior"
                  fill
                  sizes="(min-width: 768px) 30vw, 60vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="rounded-3xl bg-bg p-7 md:p-10" data-reveal-block>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-amber uppercase">
                Visi
              </p>
              <p className="mt-3 text-lg leading-relaxed font-medium">{visi}</p>
              <p className="mt-8 text-[11px] font-semibold tracking-[0.22em] text-amber uppercase">
                Misi
              </p>
              <ol className="mt-3 space-y-3 text-sm leading-relaxed text-muted">
                {misi.map((x, i) => (
                  <li key={x} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface text-xs font-semibold text-fg">
                      {i + 1}
                    </span>
                    {x}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

export function FilosofiSection() {
  return (
    <>
      {/* Filosofi branding: section kutipan */}
      <section className="relative isolate overflow-hidden bg-ink py-24 text-white md:py-32">
        <Image
          src="/video/pasang-bata.webp"
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-25"
        />
        <Container>
          <p className="text-center text-[11px] font-semibold tracking-[0.3em] text-white/60 uppercase">
            Filosofi {site.name}
          </p>
          <div className="mt-10">
            <QuoteRotator />
          </div>
        </Container>
      </section>
    </>
  );
}

export function ProyekSection() {
  return (
    <>
      {/* Proyek: thumbnail video, klik untuk modal + penjelasan */}
      <section id="proyek" className={section}>
        <Container>
          <SectionHeading eyebrow="Dari Lapangan" title="Proyek yang sedang kami kerjakan" />
          <p className="mt-5 max-w-2xl leading-relaxed text-muted">
            Dokumentasi pekerjaan kami dari pondasi sampai interior. Klik untuk memutar video dan
            membaca penjelasan tiap tahap.
          </p>
          <MediaGallery items={videos} layout="video" />
        </Container>
      </section>
    </>
  );
}

export function InteriorSection() {
  return (
    <>
      {/* Interior & material */}
      <section id="interior" className={`${section} bg-surface`}>
        <Container>
          <SectionHeading
            eyebrow="Interior & Material"
            title="Desain interior dengan material pilihan"
          />
          <p className="mt-5 max-w-2xl leading-relaxed text-muted">
            Kitchen set, wardrobe, backdrop TV, kamar tidur, dan ruang tamu. Kami bantu dari konsep
            desain, pemilihan material panel kayu dan marmer, sampai estimasi biayanya.
          </p>
          <MediaGallery items={interiorItems} layout="interior" />
        </Container>
      </section>
    </>
  );
}

export function EdukasiSection() {
  return (
    <>
      {/* Edukasi konstruksi */}
      <section id="edukasi" className={section}>
        <Container>
          <SectionHeading eyebrow="Edukasi Konstruksi" title="Belajar konstruksi bersama kami" />
          <p className="mt-5 max-w-2xl leading-relaxed text-muted">
            Materi singkat dari Instagram kami. Klik salah satu topik untuk membaca semua slide-nya.
          </p>
          <EduGallery />
        </Container>
      </section>
    </>
  );
}

export function CaraKerjaSection() {
  return (
    <>
      {/* Cara kerja */}
      <section id="cara-kerja" className={`${section} bg-ink text-white`}>
        <Container>
          <Eyebrow className="text-white/60">
            Cara Kerja · klik tiap langkah untuk konsultasi
          </Eyebrow>
          <h2 className="mt-3 font-serif text-4xl leading-[1.1] md:text-5xl">
            Lima langkah yang <em>jelas</em>
          </h2>
          <StepsList />
        </Container>
      </section>
    </>
  );
}

export function FaqSection() {
  return (
    <>
      {/* FAQ */}
      <section id="faq" className={section}>
        <Container className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:items-center">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-3 font-serif text-4xl leading-[1.1] md:text-5xl">
              Pertanyaan yang sering diajukan
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Belum menemukan jawabannya? Tanyakan langsung lewat WhatsApp.
            </p>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-medium">
                  {f.q}
                  <span className="text-xl text-amber transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

export function KontakSection() {
  return (
    <>
      {/* Kontak: penyusun pesan WhatsApp + pratinjau */}
      <section id="kontak" className="scroll-mt-24">
        <Container>
          <div className="rounded-3xl bg-surface p-5 sm:p-8 md:p-12">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <Eyebrow>Kontak</Eyebrow>
                <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
                  Diskusikan rencana bangunan Anda
                </h2>
                <p className="mt-3 max-w-xl leading-relaxed text-muted">
                  Isi seperlunya, pilih lokasi, lalu cek pratinjau pesan sebelum dikirim ke WhatsApp
                  kami di {site.whatsapp[0].label}.
                </p>
              </div>
              <div className="text-sm">
                <a
                  href={`mailto:${site.email}`}
                  className="block font-semibold break-all hover:text-amber"
                >
                  {site.email}
                </a>
                <p className="mt-1 text-muted">Instagram &amp; Threads @escape_constructi0n</p>
                <SocialIcons tone="dark" className="mt-3" />
              </div>
            </div>
            <div className="mt-10">
              <ContactWa />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
