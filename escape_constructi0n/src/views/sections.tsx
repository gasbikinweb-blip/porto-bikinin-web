// Bagian-bagian halaman (dipakai oleh Beranda, Pekerjaan, dan Kontak)
import Image from 'next/image';
import { EduGallery, ServicesList, StepsList } from '@/components/InfoModals';
import { Container, Eyebrow, SectionHeading } from '@/components/ui';

import { ArrowUpRight, SocialIcons } from '@/components/icons';
import { ContactWa } from '@/components/ContactWa';
import { faqs, misi, visi } from '@/data/content';
import { site } from '@/data/site';
import { ui } from '@/i18n/ui';
import { buildWhatsAppLink } from '@/lib/config';

const t = ui.id;
const section = 'scroll-mt-24 py-20 md:py-28';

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
              ['12', 'Video dari lapangan'],
              ['100', 'Pekerjaan di katalog'],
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
