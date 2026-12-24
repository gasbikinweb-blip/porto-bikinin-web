// Bagian tambahan per halaman.
// Isi diambil dari profil resmi klien dan praktik umum konstruksi (tanpa testimoni/angka karangan).
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Container, Eyebrow } from '@/components/ui';
import { WhatsAppIcon } from '@/components/WhatsApp';
import { site } from '@/data/site';
import { buildWhatsAppLink } from '@/lib/config';

const section = 'scroll-mt-24 py-20 md:py-28';

function Icon({ d, className = 'h-5 w-5' }: { d: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Beranda: ajakan konsultasi dengan 3 langkah singkat */
export function HomeCtaBand() {
  return (
    <section className="pb-8">
      <Container>
        <div className="grid gap-8 rounded-3xl bg-amber p-8 text-accent-fg md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-center md:p-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Punya rencana membangun atau renovasi?
            </h2>
            <p className="mt-3 leading-relaxed opacity-85">
              Ceritakan kebutuhan Anda, kami bantu hitungkan dan rencanakan. Konsultasi awal gratis.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
            <a
              href={buildWhatsAppLink(`Halo ${site.name}, saya ingin konsultasi gratis.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-bg px-6 py-3.5 text-sm font-semibold text-fg hover:opacity-90"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Chat WhatsApp
              <span className="sr-only"> (tab baru)</span>
            </a>
            <Link
              href="/kontak/"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-current px-6 py-3.5 text-sm font-semibold hover:bg-white/10"
            >
              Isi formulir singkat
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Kontak: semua saluran kontak dalam kartu */
export function ChannelsSection() {
  const wa = site.whatsapp[0];
  const items: {
    label: string;
    value: string;
    href: string;
    d: string;
    ext?: boolean;
    note: ReactNode;
  }[] = [
    {
      label: 'WhatsApp',
      value: wa.label,
      href: buildWhatsAppLink(`Halo ${site.name}, saya ingin konsultasi.`),
      d: 'M4 20l1.5-4A8 8 0 1 1 8 18.5L4 20z',
      ext: true,
      note: 'Cara tercepat untuk konsultasi',
    },
    {
      label: 'Telepon',
      value: wa.label,
      href: `tel:+${wa.number}`,
      d: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
      note: 'Langsung bicara dengan tim',
    },
    {
      label: 'Email',
      value: site.email,
      href: `mailto:${site.email}`,
      d: 'M4 6h16v12H4zM4 7l8 6 8-6',
      note: 'Untuk kirim dokumen & gambar',
    },
    {
      label: 'Instagram',
      value: '@escape_constructi0n',
      href: site.social.instagram,
      d: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
      ext: true,
      note: 'Progres proyek terbaru',
    },
    {
      label: 'Threads',
      value: '@escape_constructi0n',
      href: site.social.threads,
      d: 'M12 21a9 9 0 1 1 9-9v1.5a2.5 2.5 0 0 1-5 0V12a4 4 0 1 0-1.5 3.1',
      ext: true,
      note: 'Tulisan & edukasi singkat',
    },
  ];
  return (
    <section className="pt-20 md:pt-28">
      <Container>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((c, i) => (
            <li key={c.label}>
              <a
                href={c.href}
                {...(c.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={`group flex h-full flex-col rounded-3xl p-5 transition-colors ${i === 0 ? 'bg-[#25D366] text-white' : 'border border-line bg-bg hover:border-amber'}`}
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full ${i === 0 ? 'bg-white/20' : 'bg-surface text-amber'}`}
                >
                  <Icon d={c.d} />
                </span>
                <span
                  className={`mt-4 text-xs font-semibold tracking-wide uppercase ${i === 0 ? 'text-white/80' : 'text-muted'}`}
                >
                  {c.label}
                </span>
                <span className="mt-1 font-semibold break-all">{c.value}</span>
                <span className={`mt-2 text-xs ${i === 0 ? 'text-white/85' : 'text-muted'}`}>
                  {c.note}
                </span>
                {c.ext && <span className="sr-only"> (tab baru)</span>}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

const PREP = [
  ['Lokasi & ukuran lahan', 'Alamat atau titik Google Maps, serta perkiraan luas tanah.'],
  ['Kebutuhan ruang', 'Jumlah kamar, lantai, atau fungsi bangunan (rumah, kost, kafe, kantor).'],
  ['Kisaran anggaran', 'Perkiraan budget membantu kami menyusun pilihan yang realistis.'],
  ['Referensi desain', 'Foto atau gambar gaya bangunan/interior yang Anda sukai.'],
  ['Foto kondisi saat ini', 'Khusus renovasi: foto bagian bangunan yang ingin diperbaiki.'],
  ['Dokumen lahan', 'Sertifikat dan PBG/IMB bila sudah ada (tidak wajib di awal).'],
] as const;

/** Kontak: hal yang sebaiknya disiapkan sebelum konsultasi */
export function PrepSection() {
  return (
    <section className={section}>
      <Container className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:gap-16">
        <div>
          <Eyebrow>Sebelum Konsultasi</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Siapkan ini agar konsultasi lebih cepat
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            Tidak harus lengkap. Kirim saja yang sudah ada, sisanya kita lengkapi bersama.
          </p>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2">
          {PREP.map(([t, x], i) => (
            <li key={t} className="rounded-3xl border border-line p-5" data-reveal-block>
              <span className="font-serif text-2xl text-amber">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-2 font-semibold">{t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{x}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
