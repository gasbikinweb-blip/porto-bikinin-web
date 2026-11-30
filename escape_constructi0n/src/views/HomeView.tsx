import Image from 'next/image';
import { FeaturedCarousel } from '@/components/FeaturedCarousel';
import { SocialIcons } from '@/components/icons';
import { Container, Eyebrow, SectionHeading } from '@/components/ui';
import { ExternalLink, WhatsAppButton } from '@/components/WhatsApp';
import { buildingTypes, edukasi, faqs, interior, services, steps, videos } from '@/data/content';
import { site } from '@/data/site';
import { ui } from '@/i18n/ui';
import { buildWhatsAppLink } from '@/lib/config';

const t = ui.id;
const section = 'scroll-mt-24 py-20 md:py-28';

export function HomeView() {
  return (
    <>
      {/* Hero: video inspeksi lapangan sebagai latar */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <video
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          src="/video/site-inspection.mp4"
          poster="/video/site-inspection.webp"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
        <Container className="flex min-h-[calc(100svh-5rem)] flex-col justify-center py-20">
          <div className="fade-up max-w-2xl">
            <Eyebrow className="text-[#e9c98f]">Kontraktor & Konsultan Konstruksi · Bali</Eyebrow>
            <h1 className="mt-5 font-serif text-[2.6rem] leading-[1.05] sm:text-6xl md:text-7xl">
              Plan Right,
              <br />
              <em className="text-[#e9c98f]">Build with Confidence.</em>
            </h1>
            <p className="mt-6 max-w-lg leading-relaxed text-white/85">
              Membangun dengan perencanaan yang matang dan biaya yang transparan. Perencanaan,
              desain, RAB, pengawasan, hingga pelaksanaan konstruksi di seluruh Bali.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <WhatsAppButton message={t.defaultWa} variant="light">
                Konsultasi Gratis
              </WhatsAppButton>
              <WhatsAppButton message={t.quoteWa} variant="ghost">
                Minta Estimasi RAB
              </WhatsAppButton>
            </div>
            <ul className="mt-10 flex flex-wrap gap-2 text-xs text-white/85">
              {buildingTypes.map((b) => (
                <li key={b} className="rounded-full border border-white/30 px-3 py-1.5">
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Tentang */}
      <section id="tentang" className={section}>
        <Container className="grid gap-12 md:grid-cols-2 md:items-center">
          <div data-reveal-block>
            <Eyebrow>Tentang Kami</Eyebrow>
            <h2 className="mt-3 font-serif text-4xl leading-[1.1] md:text-5xl">
              Building with Purpose.
              <br />
              <em className="text-amber">Creating with Integrity.</em>
            </h2>
            <p className="mt-6 leading-relaxed text-muted">
              Setiap bangunan memiliki cerita. Di {site.name}, kami membantu mewujudkannya sejak
              tahap perencanaan: menghitung kebutuhan dengan teliti, merancang desain yang fungsional,
              lalu mengawal pembangunan di lapangan sampai selesai.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Kami juga rutin berbagi edukasi konstruksi, karena klien yang paham prosesnya bisa
              mengambil keputusan dengan lebih yakin.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-4" data-reveal-block>
            {[
              ['Perencanaan', 'matang sejak awal'],
              ['Biaya', 'transparan lewat RAB'],
              ['Pengawasan', 'rutin di lokasi'],
              ['Seluruh Bali', 'area layanan'],
            ].map(([a, b]) => (
              <li key={a} className="rounded-md bg-surface p-6">
                <p className="font-serif text-2xl text-amber md:text-3xl">{a}</p>
                <p className="mt-2 text-sm text-muted">{b}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Layanan */}
      <section id="layanan" className={`${section} bg-surface`}>
        <Container>
          <SectionHeading eyebrow="Layanan" title="Dari rencana sampai serah terima" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <li key={s.title} className="rounded-md border border-line bg-bg p-7" data-reveal-block>
                <span className="font-serif text-3xl text-amber">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Dari lapangan */}
      <section id="proyek" className={section}>
        <Container>
          <SectionHeading eyebrow="Dari Lapangan" title="Proyek yang sedang kami kerjakan" />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {videos.map((v) => (
              <li key={v.src} className="overflow-hidden rounded-md bg-ink text-white" data-reveal-block>
                <video
                  className="aspect-[9/14] w-full object-cover"
                  src={v.src}
                  poster={v.poster}
                  muted
                  loop
                  playsInline
                  autoPlay
                  preload="metadata"
                  aria-label={v.title}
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
            {interior.map((img, i) => (
              <li
                key={img.src}
                className={`relative overflow-hidden rounded-md ${i < 2 ? 'col-span-2 aspect-[4/5] md:col-span-3' : 'aspect-[3/4] md:col-span-2'}`}
                data-reveal-block
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes={i < 2 ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 33vw, 50vw'}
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
