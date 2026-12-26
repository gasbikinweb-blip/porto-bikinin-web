import type { Metadata } from 'next';
import { OrderSteps } from '@/components/OrderSteps';
import { RakitMebel } from '@/components/RakitMebel';
import { SectionHeading } from '@/components/SectionHeading';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Rakit Mebel 3D & Pesan',
  description:
    'Putar dan bongkar kursi, meja, lemari, buffet, tempat tidur, dan sofa jati Jepara dalam 3D, pilih warnanya, lalu tanya harganya lewat WhatsApp.',
  alternates: { canonical: '/pesan' },
};

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;
const medsos =
  'rounded-full border border-line px-5 py-2.5 transition-colors hover:border-accent hover:text-accent-strong';

export default function OrderPage() {
  return (
    <>
      <RakitMebel />
      <OrderSteps />
      <section
        id="kontak"
        aria-labelledby="judul-kontak"
        className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:items-end"
      >
        <SectionHeading
          id="judul-kontak"
          eyebrow="Kontak"
          title="Mari Berbincang"
          description="Mau model lain, ukuran khusus, atau jumlah banyak untuk cafe, resto, dan villa? Kirim fotonya lewat WhatsApp."
        />
        <div className="reveal min-w-0">
          <address className="text-lg not-italic">{siteConfig.address}</address>
          <p className="mt-1 text-sm text-muted">Kunjungan ke workshop dengan janji temu.</p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <WhatsAppButton>{siteConfig.waDisplay}</WhatsAppButton>
            <a href={siteConfig.instagram} {...external} className={medsos}>
              Instagram @linirumahjepara
            </a>
            <a href={siteConfig.tiktok} {...external} className={medsos}>
              TikTok @linirumahjepara
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
