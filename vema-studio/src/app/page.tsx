import Image from 'next/image';
import { Hero } from '@/components/Hero';
import { InspirasiSection } from '@/components/InspirasiSection';
import { JsonLd } from '@/components/JsonLd';
import { KaryaSection } from '@/components/KaryaSection';
import { LayananSection } from '@/components/LayananSection';
import { SorotanSection } from '@/components/SorotanSection';
import { TentangSection } from '@/components/TentangSection';
import { WaComposer } from '@/components/WaComposer';
import { InstagramIcon, ThreadsIcon, WhatsAppIcon } from '@/components/icons';
import { faqs, karya, site, steps } from '@/data/vema';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

function Grup() {
  return (
    <section aria-labelledby="grup-judul" className="wrap py-20 sm:py-28">
      <div className="reveal grid gap-8 rounded-[1.75rem] border border-line p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:items-center">
        <div>
          <p className="eyebrow">Grup Vema</p>
          <h2 id="grup-judul" className="mt-3 font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.5rem)] leading-tight font-bold tracking-tight">
            Satu keluarga, dari desain sampai furnitur
          </h2>
        </div>
        <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {site.group.map((g) => (
            <li key={g.handle}>
              <a
                href={g.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-16 items-center justify-between gap-3 rounded-2xl bg-surface px-4 py-3 ring-1 ring-line transition hover:ring-accent"
              >
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{g.handle}</span>
                  <span className="block text-xs text-muted">{g.role}</span>
                </span>
                <span aria-hidden="true" className="text-muted transition group-hover:text-accent-text">
                  ↗
                </span>
                <span className="sr-only"> Instagram (tab baru)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Kutipan dari caption Instagram @vema.studio sendiri (bukan testimoni karangan)
function Kutipan() {
  const bg = karya.find((k) => k.slug === 'japandi')?.images[0];
  return (
    <section aria-label="Kutipan" className="relative isolate overflow-hidden bg-ink text-white">
      {bg && <Image src={bg.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25" />}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/80 via-ink/50 to-ink/90" />
      <figure className="wrap reveal py-24 text-center sm:py-32 2xl:py-44">
        <span aria-hidden="true" className="block font-display text-[clamp(4rem,3rem+5vw,9rem)] leading-[0.6] font-extrabold text-accent">
          &ldquo;
        </span>
        <blockquote className="mx-auto mt-4 max-w-5xl font-display text-[clamp(1.6rem,1rem+3vw,4.2rem)] leading-[1.1] font-bold tracking-[-0.03em] text-balance">
          Tidak ada ruang yang sia-sia kalau desainnya tepat.
        </blockquote>
        <p className="mx-auto mt-6 max-w-2xl text-[clamp(1rem,0.9rem+0.4vw,1.25rem)] leading-relaxed text-white/70">
          Jepang mengajarkan kesederhanaan yang mindful, Skandinavia mengajarkan kehangatan yang fungsional.
        </p>
        <figcaption className="mt-8 text-xs font-bold tracking-[0.24em] text-accent uppercase">Vema Studio · Malang</figcaption>
      </figure>
    </section>
  );
}

function Proses() {
  return (
    <section id="proses" className="relative overflow-hidden bg-ink text-white">
      <div className="wrap py-20 sm:py-28">
        <div className="reveal grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow !text-white/55">Proses</p>
            <h2 className="h-section mt-4">
              Cara kami <span className="text-accent">bekerja</span>
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-white/70 lg:justify-self-end">
            Lima langkah dari obrolan pertama sampai ruang Anda benar-benar jadi. Semua bisa dimulai lewat WhatsApp.
          </p>
        </div>

        <ol className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4 xl:gap-5">
          {/* Garis penghubung antar langkah (layar lebar) */}
          <span aria-hidden="true" className="absolute top-6 right-[10%] left-[10%] hidden border-t-2 border-dashed border-white/20 lg:block" />
          {steps.map((s, i) => {
            const img = karya.find((k) => k.slug === s.karya)?.images[s.img];
            return (
              <li key={s.title} className="reveal group relative flex flex-col" style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}>
                <span className="relative z-10 grid size-12 place-items-center rounded-full bg-accent font-display text-lg font-extrabold text-accent-ink ring-8 ring-ink">
                  {i + 1}
                </span>
                <div className="mt-5 flex flex-1 flex-col overflow-hidden rounded-[1.25rem] bg-white/[0.06] ring-1 ring-white/10 transition duration-500 group-hover:bg-white/[0.1] group-hover:ring-accent/60">
                  {img && (
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image src={img.thumb} alt="" fill sizes="(min-width: 1024px) 18vw, (min-width: 640px) 45vw, 92vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-xl font-bold tracking-tight">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{s.text}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="reveal mt-12 flex flex-col items-start gap-4 rounded-[1.25rem] border border-white/15 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <p className="font-display text-lg font-bold sm:text-xl">Siap mulai dari langkah pertama?</p>
          <a
            href={buildWhatsAppLink(generalMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink transition hover:brightness-105"
          >
            Konsultasi via WhatsApp<span className="sr-only"> (tab baru)</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="wrap grid gap-10 pb-20 sm:pb-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div className="reveal">
        <p className="eyebrow">FAQ</p>
        <h2 className="h-section mt-4">Yang sering ditanyakan</h2>
      </div>
      <div className="reveal divide-y divide-line border-y border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 font-semibold">
              {f.q}
              <span aria-hidden="true" className="faq-plus grid size-9 shrink-0 place-items-center rounded-full border border-line text-lg transition-transform group-open:bg-accent group-open:text-accent-ink">
                +
              </span>
            </summary>
            <p className="max-w-2xl pb-6 leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

const kontakTopics = [
  { id: 'rumah', label: 'Desain rumah', ask: 'Saya ingin konsultasi desain rumah.' },
  { id: 'interior', label: 'Desain interior', ask: 'Saya ingin konsultasi desain interior.' },
  { id: 'kitchen', label: 'Kitchen set', ask: 'Saya ingin konsultasi kitchen set custom.' },
  { id: 'lembaga', label: 'Kantor / sekolah', ask: 'Saya ingin konsultasi desain untuk kantor/sekolah/lembaga.' },
  { id: 'usaha', label: 'Cafe / toko', ask: 'Saya ingin konsultasi desain untuk usaha (cafe/toko).' },
];

function Kontak() {
  return (
    <section id="kontak" className="wrap py-20 sm:py-28">
      <div className="grid overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#e0570a] via-[#c4470a] to-[#9e3606] text-white grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="reveal relative flex min-w-0 flex-col p-5 sm:p-10 xl:p-14">
          <span aria-hidden="true" className="logo-mask pointer-events-none absolute -right-[10%] -bottom-[6%] block aspect-[551/210] w-[80%] text-white/[0.07]" />
          <p className="text-xs font-bold tracking-[0.2em] text-white/75 uppercase">Kontak</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,1.2rem+3.6vw,4.5rem)] leading-[0.98] font-extrabold tracking-[-0.04em] text-balance">
            Need an architect? <span className="text-[#ffd9bf]">Ngobrol dulu yuk.</span>
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-white/85">
            Ceritakan ruang yang ingin Anda wujudkan. Kami di {site.city}, siap membantu dari konsultasi sampai pengerjaan.
          </p>
          <div className="relative mt-auto grid gap-6 pt-10 sm:grid-cols-2 lg:grid-cols-1 2xl:grid-cols-2">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-white/70 uppercase">WhatsApp</p>
              <a
                href={buildWhatsAppLink(generalMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-12 items-center gap-3 rounded-full bg-white px-4 font-display text-base font-bold whitespace-nowrap min-[360px]:px-5 min-[360px]:text-lg text-[#9e3606] shadow-lg shadow-black/10 transition hover:bg-[#fff3ea]"
              >
                <WhatsAppIcon className="size-5 text-wa" />
                {siteConfig.waDisplay}
                <span className="sr-only"> (tab baru)</span>
              </a>
            </div>
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-white/70 uppercase">Sosial media</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {[
                  { href: site.instagram, label: 'Instagram', Icon: InstagramIcon },
                  { href: site.threads, label: 'Threads', Icon: ThreadsIcon },
                ].map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 bg-white/10 px-4 text-sm font-semibold backdrop-blur transition hover:bg-white hover:text-[#9e3606]"
                    >
                      <Icon className="size-5" />
                      {label}
                      <span className="sr-only"> (tab baru)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="reveal min-w-0 bg-background p-4 text-foreground sm:p-8 lg:m-3 lg:rounded-[1.4rem] xl:p-10">
          <p className="font-display text-xl font-bold">Tulis pesan Anda</p>
          <p className="mt-1 text-sm text-muted">Pilih topik, isi seperlunya, lalu kirim ke WhatsApp kami.</p>
          <div className="-mt-4">
            <WaComposer intro="saya menemukan Vema Studio dari website." topics={kontakTopics} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ProfessionalService',
          name: siteConfig.name,
          description: siteConfig.description,
          url: siteConfig.url,
          telephone: `+${siteConfig.waNumber}`,
          image: new URL('/og.jpg', siteConfig.url).href,
          address: { '@type': 'PostalAddress', addressLocality: 'Malang', addressRegion: 'Jawa Timur', addressCountry: 'ID' },
          areaServed: site.areas,
          sameAs: [site.instagram, site.threads],
        }}
      />
      <Hero />
      <TentangSection />
      <KaryaSection />
      <LayananSection />
      <Grup />
      <SorotanSection />
      <InspirasiSection />
      <Proses />
      <Faq />
      <Kutipan />
      <Kontak />
    </>
  );
}
