import type { Metadata } from 'next';
import { InstagramIcon, ThreadsIcon, WhatsAppIcon } from '@/components/icons';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { SurveyComposer } from '@/components/SurveyComposer';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Kontak & Survei Gratis',
  description: `Hubungi Nadira Furniture via WhatsApp ${siteConfig.waDisplay}. Survei dan konsultasi gratis untuk area Bandung Raya.`,
  alternates: { canonical: '/kontak' },
};

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

const areas = [
  ['Kota Bandung', 'Antapani, Buahbatu, Coblong, Sukajadi, dan sekitarnya'],
  ['Kabupaten Bandung', 'Soreang, Baleendah, Dayeuhkolot, Rancamanyar'],
  ['Bandung Barat', 'Lembang, Padalarang, Ngamprah'],
  ['Cimahi', 'Cimahi Utara, Tengah, dan Selatan'],
  ['Sumedang', 'Jatinangor, Tanjungsari'],
] as const;

export default function KontakPage() {
  const channels = [
    {
      label: 'WhatsApp',
      value: siteConfig.waDisplay,
      note: 'Cara tercepat untuk tanya & pesan',
      href: buildWhatsAppLink(generalMessage),
      Icon: WhatsAppIcon,
      strong: true,
    },
    {
      label: 'Instagram',
      value: siteConfig.instagramHandle,
      note: 'Karya & video terbaru',
      href: siteConfig.instagram,
      Icon: InstagramIcon,
    },
    {
      label: 'Threads',
      value: siteConfig.instagramHandle,
      note: 'Cerita di balik pengerjaan',
      href: siteConfig.threads,
      Icon: ThreadsIcon,
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Kontak"
        title="Siap Mewujudkan Interior Impian?"
        description="Semua pertanyaan dan pemesanan kami layani lewat WhatsApp. Survei dan konsultasi gratis untuk area Bandung Raya."
        image="/projects/kitchen-set-navy-gold/01.webp"
      />

      {/* ---------- Saluran kontak ---------- */}
      <section aria-label="Saluran kontak" className="pt-16">
        <ul className="mx-auto grid max-w-5xl gap-4 px-4 sm:grid-cols-3 sm:px-6">
          {channels.map(({ label, value, note, href, Icon, strong }) => (
            <li key={label}>
              <a
                href={href}
                {...external}
                className={`flex h-full flex-col rounded-3xl p-6 transition-colors ${
                  strong
                    ? 'bg-accent text-background hover:bg-accent-strong'
                    : 'border border-line hover:border-accent'
                }`}
              >
                <Icon className="size-6" />
                <span
                  className={`mt-4 text-xs tracking-widest uppercase ${strong ? 'opacity-80' : 'text-muted'}`}
                >
                  {label}
                </span>
                <span className="mt-1 text-lg font-semibold">{value}</span>
                <span className={`mt-1 text-sm ${strong ? 'opacity-80' : 'text-muted'}`}>
                  {note}
                </span>
                <span className="sr-only"> (tab baru)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Pembuat pesan survei ---------- */}
      <section aria-labelledby="judul-survei" className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHeading
            id="judul-survei"
            eyebrow="Survei gratis"
            title="Susun Pesan Survei dalam 1 Menit"
            align="center"
          />
          <SurveyComposer />
        </div>
      </section>

      {/* ---------- Area layanan ---------- */}
      <section aria-labelledby="judul-area" className="border-t border-line bg-surface/40 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            id="judul-area"
            eyebrow="Area layanan"
            title="Melayani Bandung Raya"
            description="Di luar area ini? Tanyakan dulu lewat WhatsApp, kami bantu cek jadwalnya."
            align="center"
          />
          <ul data-stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {areas.map(([n, d]) => (
              <li key={n} className="reveal rounded-3xl border border-line bg-background p-5">
                <svg
                  viewBox="0 0 24 24"
                  className="size-6 text-accent"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                >
                  <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
                <h3 className="mt-3 font-semibold">{n}</h3>
                <p className="mt-1 text-sm text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
