import Image from 'next/image';
import { JsonLd } from '@/components/JsonLd';
import { OrderSteps } from '@/components/OrderSteps';
import { ProductCard } from '@/components/ProductCard';
import { InstagramIcon, PinIcon, PlusIcon, ThreadsIcon, WhatsAppIcon } from '@/components/icons';
import { SectionHeading } from '@/components/SectionHeading';
import { SurveyComposer } from '@/components/SurveyComposer';
import { catatan } from '@/data/products';
import { siteConfig } from '@/lib/config';
import { metaHalaman } from '@/lib/meta';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

export const metadata = metaHalaman(
  'Cara Kerja & Kontak',
  'Alur konsultasi, desain, sampai pembangunan bersama Rezeki Megah Nusantara. Kantor di Peunayong, Banda Aceh, melayani seluruh Aceh.',
  '/kontak/',
);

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

const tautan = 'flex gap-3 transition-colors hover:text-accent-strong';

export default function KontakPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }}
      />
      <OrderSteps />

      {/* ---------- Susun pesan ---------- */}
      <section className="mx-auto w-full max-w-7xl px-4 py-[clamp(3.5rem,8vw,6.5rem)] max-[219px]:px-2.5 sm:px-6">
        <SurveyComposer />
      </section>

      {/* ---------- Kantor & peta ---------- */}
      <section
        id="kontak"
        aria-labelledby="judul-kontak"
        className="scroll-mt-20 bg-surface py-[clamp(3.5rem,8vw,6.5rem)]"
      >
        <div className="mx-auto grid max-w-7xl gap-8 px-4 max-lg:grid-cols-1 max-[219px]:px-2.5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-14">
          <div className="min-w-0">
            <SectionHeading
              id="judul-kontak"
              title="Kantor kami di Banda Aceh"
              description="Atur jadwal dulu lewat WhatsApp sebelum datang, supaya tim kami ada di tempat."
            />
            <ul className="mt-7 space-y-5 [overflow-wrap:anywhere]">
              <li>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={tautan}
                >
                  <PinIcon className="mt-0.5 size-5 shrink-0 text-accent" />
                  <span className="min-w-0">{siteConfig.address}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppLink(generalMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={tautan}
                >
                  <WhatsAppIcon className="mt-0.5 size-5 shrink-0 text-accent" />
                  <span className="min-w-0">{siteConfig.waDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={tautan}
                >
                  <InstagramIcon className="mt-0.5 size-5 shrink-0 text-accent" />
                  <span className="min-w-0">{siteConfig.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.threads}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={tautan}
                >
                  <ThreadsIcon className="mt-0.5 size-5 shrink-0 text-accent" />
                  <span className="min-w-0">Threads {siteConfig.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
          <iframe
            src={siteConfig.mapsEmbed}
            title="Peta kantor Rezeki Megah Nusantara di Peunayong, Banda Aceh"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="h-[clamp(18rem,45vw,30rem)] w-full rounded-2xl border border-line bg-surface-2"
          />
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section aria-labelledby="judul-faq" className="py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading id="judul-faq" title="Yang sering ditanyakan" />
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
          </div>
        </div>
      </section>

      {/* ---------- Catatan proses & kegiatan tim ---------- */}
      <section
        id="catatan"
        aria-labelledby="judul-catatan"
        className="scroll-mt-20 border-t border-line py-[clamp(3.5rem,8vw,6.5rem)]"
      >
        <div className="mx-auto max-w-7xl px-4 max-[219px]:px-2.5 sm:px-6">
          <SectionHeading
            id="judul-catatan"
            title="Catatan dari tim"
            description="Hal yang kami perhatikan saat merenovasi dan membangun, juga kegiatan bersama komunitas arsitek."
          />
          <ul className="mt-8 grid gap-x-4 gap-y-9 min-[340px]:grid-cols-2 sm:gap-x-6 lg:grid-cols-4">
            {catatan.map((p) => (
              <li key={p.slug} className="min-w-0">
                <ProductCard product={p} simpanan={false} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
