import Image from 'next/image';
import { Hero } from '@/components/Hero';
import { JsonLd } from '@/components/JsonLd';
import { ProdukSection } from '@/components/ProdukSection';
import { SorotanSection } from '@/components/SorotanSection';
import { WaComposer } from '@/components/WaComposer';
import { faqs, products, site, steps } from '@/data/nvlw';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

// Pita cerita: tiga kursi ikonik yang direproduksi (cerita dari caption Instagram)
function Ikonik() {
  const pick = ['jeanneret-chair', 'wishbone-chair', 'kennedy-chair', 'elbow-chair']
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => !!p);
  return (
    <section aria-labelledby="ikonik-judul" className="bg-surface-2/70">
      <div className="wrap py-20 sm:py-28">
        <div className="reveal max-w-3xl">
          <p className="eyebrow">Kursi ikonik</p>
          <h2 id="ikonik-judul" className="h-section mt-4">
            Desain klasik mid-century, dikerjakan tangan pengrajin Jepara
          </h2>
        </div>
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {pick.map((p, i) => {
            const img = p.media.find((m) => m.type === 'image');
            return (
              <li key={p.slug} className="reveal group relative flex flex-col overflow-hidden rounded-[1.25rem] bg-surface ring-1 ring-line">
                {img && (
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={img.thumb} alt="" fill sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 92vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <span className="font-display text-sm text-accent-text italic">No. 0{i + 1}</span>
                  <h3 className="mt-1 font-display text-xl font-medium">
                    <a href={`#produk-${p.slug}`} className="after:absolute after:inset-0">
                      {p.name}
                    </a>
                  </h3>
                  <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-muted">{p.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

// Kutipan dari caption Instagram @nvlivingwood sendiri (bukan testimoni karangan)
function Kutipan() {
  const bg = products.find((p) => p.slug === 'elbow-chair')?.media.find((m) => m.type === 'image');
  return (
    <section aria-label="Kutipan" className="relative isolate overflow-hidden bg-ink text-[#f1ebe1]">
      {bg && <Image src={bg.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25" />}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0b2931]/70 via-[#0b2931]/40 to-[#0b2931]/85" />
      <figure className="wrap reveal py-24 text-center sm:py-32 2xl:py-44">
        <span aria-hidden="true" className="block font-display text-[clamp(4rem,3rem+5vw,9rem)] leading-[0.6] text-[#e3b448]">
          &ldquo;
        </span>
        <blockquote className="mx-auto mt-4 max-w-5xl font-display text-[clamp(1.6rem,1rem+3vw,4.2rem)] leading-[1.12] font-normal tracking-[-0.01em] text-balance italic">
          Kursi ini bukan sekadar tempat duduk, melainkan sebuah kursi elegan yang menjadi pusat perhatian di ruangan.
        </blockquote>
        <figcaption className="mt-8 text-xs font-semibold tracking-[0.28em] text-[#e3b448] uppercase">NV Living Wood · Jepara</figcaption>
      </figure>
    </section>
  );
}

function Proses() {
  return (
    <section id="proses" className="wrap py-20 sm:py-28">
      <div className="reveal max-w-2xl">
        <p className="eyebrow">Cara pesan</p>
        <h2 className="h-section mt-4">Lima langkah, semuanya lewat WhatsApp</h2>
      </div>
      <ol className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((s, i) => (
          <li key={s.title} className="reveal relative border-t-2 border-ink pt-5 dark:border-accent">
            <span className="font-display text-[clamp(2.2rem,1.6rem+1.6vw,3.2rem)] leading-none text-accent-text">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="wrap grid gap-10 pb-20 sm:pb-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div className="reveal">
        <p className="eyebrow">FAQ</p>
        <h2 className="h-section mt-4">Pertanyaan yang sering masuk</h2>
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
  { id: 'kursi', label: 'Kursi', ask: 'Saya ingin memesan kursi jati.' },
  { id: 'sofa', label: 'Sofa', ask: 'Saya ingin memesan sofa jati.' },
  { id: 'makan', label: 'Set meja makan', ask: 'Saya ingin memesan set meja makan.' },
  { id: 'custom', label: 'Custom desain sendiri', ask: 'Saya punya desain/referensi sendiri untuk dibuatkan.' },
  { id: 'proyek', label: 'Proyek / jumlah banyak', ask: 'Saya ingin memesan dalam jumlah banyak untuk proyek.' },
];

function Kontak() {
  return (
    <section id="kontak" className="wrap pb-20 sm:pb-28">
      <div className="grid overflow-hidden rounded-[1.75rem] bg-ink text-[#f1ebe1] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="reveal relative flex flex-col p-6 sm:p-10 xl:p-14">
          <p className="text-xs font-semibold tracking-[0.28em] text-gold uppercase">Kontak</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,1.2rem+3.4vw,4.4rem)] leading-[1] font-medium tracking-[-0.02em] text-balance">
            Ceritakan furniture <em className="text-[#e9a571]">impian</em> Anda.
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-[#f1ebe1]/75">Kirim model, ukuran, atau foto referensi. Kami bantu wujudkan dari kayu jati.</p>
          <dl className="mt-auto grid gap-6 pt-10 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#f1ebe1]/55 uppercase">WhatsApp</dt>
              <dd className="mt-1 grid">
                {[
                  [siteConfig.waNumber, siteConfig.waDisplay],
                  [siteConfig.waNumber2, siteConfig.waDisplay2],
                ].map(([n, d]) => (
                  <a key={n} href={buildWhatsAppLink(generalMessage, n)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-display text-xl hover:text-gold">
                    {d}
                    <span className="sr-only"> (tab baru)</span>
                  </a>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#f1ebe1]/55 uppercase">Email & sosial media</dt>
              <dd className="mt-1 grid">
                <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center break-all hover:text-gold">
                  {site.email}
                </a>
                <span className="flex flex-wrap gap-x-4">
                  <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-gold">
                    Instagram<span className="sr-only"> (tab baru)</span>
                  </a>
                  <a href={site.threads} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-gold">
                    Threads<span className="sr-only"> (tab baru)</span>
                  </a>
                </span>
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#f1ebe1]/55 uppercase">Showroom</dt>
              <dd className="mt-1">
                <a href={site.maps} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center leading-snug hover:text-gold">
                  {site.showroom}
                  <span className="sr-only"> (Google Maps, tab baru)</span>
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <div className="reveal bg-background p-4 text-foreground sm:p-8 lg:m-3 lg:rounded-[1.4rem] xl:p-10">
          <p className="font-display text-2xl">Tulis pesan Anda</p>
          <p className="mt-1 text-sm text-muted">Pilih topik, isi seperlunya, lalu kirim ke WhatsApp kami.</p>
          <div className="-mt-4">
            <WaComposer intro="saya menemukan NV Living Wood dari website." topics={kontakTopics} />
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
          '@type': 'FurnitureStore',
          name: siteConfig.name,
          description: siteConfig.description,
          url: siteConfig.url,
          telephone: `+${siteConfig.waNumber}`,
          email: site.email,
          image: new URL('/og.jpg', siteConfig.url).href,
          address: { '@type': 'PostalAddress', streetAddress: 'Jl. Setrekan, Troso RT 07/RW 10', addressLocality: 'Pecangaan, Jepara', addressRegion: 'Jawa Tengah', addressCountry: 'ID' },
          sameAs: [site.instagram, site.threads],
        }}
      />
      <Hero />
      <ProdukSection />
      <Ikonik />
      <Kutipan />
      <SorotanSection />
      <Proses />
      <Faq />
      <Kontak />
    </>
  );
}
