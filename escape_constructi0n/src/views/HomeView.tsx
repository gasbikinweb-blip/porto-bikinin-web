import Image from 'next/image';
import { FeaturedCarousel } from '@/components/FeaturedCarousel';
import { SocialIcons } from '@/components/icons';
import { Container, Eyebrow, SectionHeading } from '@/components/ui';
import { ExternalLink, WhatsAppIcon } from '@/components/WhatsApp';
import { AutoVideo } from '@/components/AutoVideo';
import { ArrowRight, ArrowUpRight } from '@/components/icons';
import {
  edukasi,
  faqs,
  interior,
  projectTypes,
  reels,
  renders,
  services,
  steps,
  videos,
} from '@/data/content';
import { site } from '@/data/site';
import { ui } from '@/i18n/ui';
import { buildWhatsAppLink } from '@/lib/config';

const t = ui.id;
const section = 'scroll-mt-24 py-20 md:py-28';

export function HomeView() {
  return (
    <>
      {/* Hero: video penuh, judul tebal, lalu kartu mengambang yang menimpa batas bawah */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <video
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          src="/video/dinding-kolom.mp4"
          poster="/video/dinding-kolom.webp"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-black/45 to-black/70" />
        <Container className="flex min-h-[78svh] flex-col justify-center pt-16 pb-40 md:pb-48">
          <div className="fade-up max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#e9c98f] uppercase">
              Kontraktor &amp; Konsultan Konstruksi · Bali
            </p>
            <h1 className="mt-5 text-[2.5rem] leading-[1.05] font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Plan Right,
              <br />
              Build with Confidence.
            </h1>
            <p className="mt-6 max-w-xl leading-relaxed text-white/85">
              Membangun dengan perencanaan yang matang dan biaya yang transparan. Perencanaan,
              desain, RAB, pengawasan, hingga pelaksanaan konstruksi di seluruh Bali.
            </p>
            <a
              href={buildWhatsAppLink(t.defaultWa)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#e9c98f] px-7 py-3 text-sm font-semibold text-[#2a1609] transition-opacity hover:opacity-90"
            >
              Konsultasi Gratis
              <ArrowRight className="h-4 w-4" />
              <span className="sr-only">{t.viaWaNewTab}</span>
            </a>
          </div>
        </Container>
      </section>

      {/* Kartu cepat: pilih jenis proyek, pesan WhatsApp langsung terisi */}
      <Container className="relative z-10 -mt-28 md:-mt-32">
        <div className="rounded-3xl border border-line bg-bg p-5 shadow-xl md:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <p className="flex-1 rounded-full bg-surface px-5 py-3.5 text-sm text-muted">
              Mau bangun atau renovasi apa? Pilih jenis proyek Anda.
            </p>
            <a
              href={buildWhatsAppLink(t.quoteWa)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-amber px-6 py-3.5 text-center text-sm font-semibold text-accent-fg hover:opacity-90"
            >
              Minta Estimasi RAB
              <span className="sr-only">{t.viaWaNewTab}</span>
            </a>
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {projectTypes.map((p) => (
              <li key={p.label}>
                <a
                  href={buildWhatsAppLink(
                    `Halo Escape Construction, saya ingin konsultasi untuk proyek ${p.label.toLowerCase()}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full rounded-2xl border border-line bg-surface/60 px-4 py-3 transition-colors hover:border-amber"
                >
                  <span className="block text-[11px] text-muted">{p.hint}</span>
                  <span className="mt-1 block font-semibold">{p.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      {/* Layanan: kartu bergambar dengan tombol kontak */}
      <section id="layanan" className={section}>
        <Container>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Layanan Escape Construction</h2>
          <p className="mt-3 max-w-2xl text-muted">
            Dari rencana sampai serah terima, dikerjakan satu tim.
          </p>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li
                key={s.title}
                className="flex flex-col overflow-hidden rounded-3xl border border-line bg-bg shadow-sm transition-shadow hover:shadow-lg"
                data-reveal-block
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={s.img}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.text}</p>
                  <a
                    href={buildWhatsAppLink(
                      `Halo Escape Construction, saya tertarik dengan layanan ${s.title}.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-surface px-4 py-2 text-xs font-semibold hover:bg-amber hover:text-accent-fg"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    Hubungi
                    <span className="sr-only">{t.viaWaNewTab}</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>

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
                href="#proyek"
                className="mt-6 inline-flex rounded-full bg-amber px-6 py-2.5 text-sm font-semibold text-accent-fg hover:opacity-90"
              >
                Lihat Proyek
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Tentang: judul besar + lencana berputar, foto membulat + teks + tombol, angka, misi */}
      <section id="tentang" className={`${section} bg-surface/60`}>
        <Container>
          <div className="flex items-start justify-between gap-8">
            <h2 className="max-w-3xl text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Building with Purpose, Creating with Integrity
            </h2>
            <a
              href="#kontak"
              className="relative hidden h-36 w-36 shrink-0 md:block"
              aria-label="Ke bagian kontak"
            >
              <svg viewBox="0 0 100 100" className="spin-slow h-full w-full text-fg" aria-hidden="true">
                <defs>
                  <path id="lingkar" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                </defs>
                <circle cx="50" cy="50" r="49" fill="none" stroke="currentColor" strokeOpacity=".2" />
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
                src="/video/tulangan.webp"
                alt="Tim Escape Construction merakit tulangan besi di lokasi proyek"
                fill
                sizes="(min-width: 768px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col" data-reveal-block>
              <p className="text-lg leading-relaxed">
                Setiap bangunan memiliki cerita. Di {site.name}, kami mewujudkannya sejak tahap
                perencanaan: menghitung kebutuhan dengan teliti, merancang desain yang fungsional,
                lalu mengawal pembangunan sampai selesai.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {['Perencanaan', 'Desain', 'RAB', 'Pengawasan', 'Konstruksi'].map((x) => (
                  <li key={x} className="rounded-full border border-line bg-bg px-3 py-1 text-xs">
                    {x}
                  </li>
                ))}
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
              <h3 className="text-3xl font-bold tracking-tight">Misi Kami</h3>
              <p className="mt-4 leading-relaxed text-muted">
                Memberikan layanan konstruksi yang terencana, transparan, dan bisa
                dipertanggungjawabkan: RAB yang jelas sebelum mulai, pengawasan rutin selama
                pekerjaan, serta hasil yang rapi dan kokoh. Kami juga berbagi edukasi konstruksi
                agar klien memahami setiap tahapnya.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Proyek: video lapangan */}
      <section id="proyek" className={section}>
        <Container>
          <SectionHeading eyebrow="Dari Lapangan" title="Proyek yang sedang kami kerjakan" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((v) => (
              <li key={v.src} className="overflow-hidden rounded-3xl bg-ink text-white" data-reveal-block>
                <AutoVideo
                  className="aspect-video w-full object-cover"
                  src={v.src}
                  poster={v.poster}
                  label={v.title}
                />
                <div className="p-5">
                  <h3 className="font-semibold">{v.title}</h3>
                  <p className="mt-1 text-sm text-white/70">{v.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <ul className="mx-auto mt-5 grid max-w-4xl gap-5 sm:grid-cols-3">
            {reels.map((v) => (
              <li key={v.src} className="overflow-hidden rounded-3xl bg-ink text-white" data-reveal-block>
                <AutoVideo
                  className="aspect-[9/14] w-full object-cover"
                  src={v.src}
                  poster={v.poster}
                  label={v.title}
                />
                <div className="p-5">
                  <h3 className="font-semibold">{v.title}</h3>
                  <p className="mt-1 text-sm text-white/70">{v.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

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
          <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-4">
            {[...renders, ...interior].map((img, i) => (
              <li
                key={img.src}
                className={`relative overflow-hidden rounded-md ${i < 3 ? 'col-span-2 aspect-[4/3] md:col-span-2' : i < 5 ? 'col-span-2 aspect-[4/5] md:col-span-3' : 'aspect-[3/4] md:col-span-2'}`}
                data-reveal-block
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes={i < 5 ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 33vw, 50vw'}
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Edukasi konstruksi */}
      <section id="edukasi" className={section}>
        <Container>
          <SectionHeading eyebrow="Edukasi Konstruksi" title="Belajar konstruksi bersama kami" />
          <p className="mt-5 max-w-2xl leading-relaxed text-muted">
            Materi singkat dari Instagram kami. Geser untuk membaca setiap slide.
          </p>
          <div className="mt-12 space-y-16">
            {edukasi.map((e) => (
              <article key={e.title}>
                <h3 className="font-serif text-2xl md:text-3xl">{e.title}</h3>
                <p className="mt-2 text-sm text-muted">{e.text}</p>
                <div className="-mt-6">
                  <FeaturedCarousel label={`Slide ${e.title}`}>
                    {e.slides.map((src, i) => (
                      <li
                        key={src}
                        className={`relative shrink-0 snap-start overflow-hidden rounded-md border border-line ${e.ratio} ${e.ratio === 'aspect-video' ? 'w-[85%] sm:w-[60%] lg:w-[42%]' : 'w-[70%] sm:w-[40%] lg:w-[26%]'}`}
                      >
                        <Image
                          src={src}
                          alt={`${e.title}, slide ${i + 1}`}
                          fill
                          sizes="(min-width: 1024px) 40vw, 85vw"
                          className="object-cover"
                        />
                      </li>
                    ))}
                  </FeaturedCarousel>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Cara kerja */}
      <section id="cara-kerja" className={`${section} bg-ink text-white`}>
        <Container>
          <Eyebrow className="text-white/60">Cara Kerja</Eyebrow>
          <h2 className="mt-3 font-serif text-4xl leading-[1.1] md:text-5xl">
            Lima langkah yang <em className="text-[#e9c98f]">jelas</em>
          </h2>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t border-white/20 pt-5" data-reveal-block>
                <span className="font-serif text-3xl text-[#e9c98f]">{i + 1}</span>
                <h3 className="mt-3 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" className={section}>
        <Container className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="FAQ" title="Pertanyaan yang sering diajukan" />
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-medium">
                  {f.q}
                  <span className="text-xl text-amber transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* Kontak */}
      <section id="kontak" className="scroll-mt-24">
        <Container>
          <div className="grid gap-10 rounded-md bg-surface p-8 md:grid-cols-2 md:p-14">
            <div>
              <Eyebrow>Kontak</Eyebrow>
              <h2 className="mt-3 font-serif text-4xl leading-[1.1] md:text-5xl">
                Diskusikan rencana bangunan Anda
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                Melayani seluruh Bali: {site.serviceArea.slice(0, -1).join(', ')}, dan sekitarnya.
              </p>
              <SocialIcons tone="dark" className="mt-6" />
            </div>
            <dl className="space-y-5 text-sm">
              <div>
                <dt className="text-muted">WhatsApp</dt>
                <dd className="mt-1 text-lg font-semibold">
                  <ExternalLink lang="id" href={buildWhatsAppLink(t.defaultWa)} className="hover:text-amber">
                    {site.whatsapp[0].label}
                  </ExternalLink>
                </dd>
              </div>
              <div>
                <dt className="text-muted">Email</dt>
                <dd className="mt-1 text-lg font-semibold break-all">
                  <a href={`mailto:${site.email}`} className="hover:text-amber">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-muted">Instagram & Threads</dt>
                <dd className="mt-1 text-lg font-semibold">@escape_constructi0n</dd>
              </div>
              <div>
                <dt className="text-muted">Area layanan</dt>
                <dd className="mt-1 text-lg font-semibold">Seluruh Bali</dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>
    </>
  );
}
