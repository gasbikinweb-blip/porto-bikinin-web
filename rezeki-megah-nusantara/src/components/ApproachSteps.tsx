'use client';

// Section "Pendekatan": judul + daftar 5 tahap di kiri; tahap yang dipilih mengganti foto dan
// penjelasan di kanan. Klik/tekan Enter pada tahap untuk memilih (pola tab ARIA).
import Image from 'next/image';
import { useState } from 'react';
import { ArrowIcon } from './icons';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink } from '@/lib/whatsapp';

const steps = [
  {
    title: 'Konsep & Analisis',
    image: '/projects/k-house/03.webp',
    alt: 'Interior K - House hasil konsep dan analisis kebutuhan',
    lead: 'Kami mendengarkan kebutuhan, kebiasaan, dan anggaran Anda, lalu meninjau kondisi lahan atau bangunan.',
    detail:
      'Hasilnya konsep ruang yang jelas sebagai dasar desain, sebelum satu garis pun digambar.',
  },
  {
    title: 'Perancangan',
    image: '/projects/bs-house/01.webp',
    alt: 'Visual 3D BS House di Banda Aceh',
    lead: 'Menyusun denah, tampak, dan visual 3D yang mencerminkan gaya hidup dan fungsi bangunan Anda.',
    detail:
      'Material, pencahayaan, dan detail teknis dipilih bersama, lengkap dengan gambar kerja.',
  },
  {
    title: 'Persetujuan',
    image: '/projects/cafe-japandi/02.webp',
    alt: 'Desain kafe bergaya Japandi',
    lead: 'Desain dan rincian biaya dipresentasikan sampai Anda benar-benar yakin dan menyetujuinya.',
    detail: 'Revisi dibicarakan terbuka, supaya biaya sudah jelas sebelum pekerjaan dimulai.',
  },
  {
    title: 'Pembangunan',
    image: '/projects/soba/01.webp',
    alt: 'Progres pembangunan proyek SOBA dengan kanopi baja',
    lead: 'Tim kami membangun sesuai gambar kerja: struktur, atap, waterproofing, hingga finishing.',
    detail: 'Ukuran dicek ulang di lapangan dan progres didokumentasikan secara rutin.',
  },
  {
    title: 'Pengawasan & Serah Terima',
    image: '/projects/coffee-shop-bireuen/02.webp',
    alt: 'Desain coffee shop di Bireuen',
    lead: 'Setiap detail diperiksa agar hasil akhir sesuai desain dan kualitas yang disepakati.',
    detail: 'Bangunan diserahkan siap pakai, dan kami tetap terbuka untuk konsultasi setelahnya.',
  },
] as const;

function Arrow() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M6 14 14 6M7 6h7v7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ApproachSteps() {
  const [i, setI] = useState(1);
  const s = steps[i]!;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
      <div>
        <h2
          id="judul-intro"
          className="font-serif text-[clamp(1.9rem,1.3rem+2.6vw,3.4rem)] leading-tight font-medium text-balance"
        >
          Lima tahap, satu tim
        </h2>
        <p className="mt-5 max-w-md leading-relaxed text-muted">
          {siteConfig.name} mendampingi proyek Anda di setiap tahap, dari konsep sampai bangunan
          siap dipakai, dengan perhatian pada detail dan keinginan Anda.
        </p>

        <div
          role="tablist"
          aria-label="Tahap kerja"
          aria-orientation="vertical"
          className="mt-10 space-y-1"
        >
          {steps.map((x, n) => {
            const on = n === i;
            return (
              <button
                key={x.title}
                id={`langkah-${n}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="tahap-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setI(n)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                    e.preventDefault();
                    const next =
                      (n + (e.key === 'ArrowDown' ? 1 : steps.length - 1)) % steps.length;
                    setI(next);
                    document.getElementById(`langkah-${next}`)?.focus();
                  }
                }}
                className={`group flex w-full items-center gap-5 rounded-2xl px-4 max-[219px]:gap-2 max-[219px]:px-1 py-4 text-left transition-colors ${
                  on ? 'bg-surface' : 'hover:bg-surface/60'
                }`}
              >
                <span className={`font-mono text-sm ${on ? 'text-accent' : 'text-muted'}`}>
                  {String(n + 1).padStart(2, '0')}
                </span>
                <span
                  className={`flex-1 text-base sm:text-lg ${on ? 'font-semibold' : 'text-foreground/80'}`}
                >
                  {x.title}
                </span>
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full border max-[279px]:hidden transition-colors ${
                    on
                      ? 'border-accent bg-accent text-background'
                      : 'border-line text-muted group-hover:border-accent group-hover:text-accent'
                  }`}
                >
                  <Arrow />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="tahap-panel"
        role="tabpanel"
        aria-labelledby={`langkah-${i}`}
        className="flex flex-col"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-surface shadow-xl">
          {steps.map((x, n) => (
            <Image
              key={x.image}
              src={x.image}
              alt={n === i ? x.alt : ''}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={`object-cover transition-all duration-700 ${
                n === i ? 'scale-100 opacity-100' : 'pointer-events-none scale-105 opacity-0'
              }`}
            />
          ))}
          <span className="absolute top-4 left-4 rounded-full bg-black/55 px-3 py-1 text-xs text-white backdrop-blur">
            Tahap {String(i + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
          </span>
        </div>
        <div key={s.title} className="animate-rise mt-8 grid gap-6 sm:grid-cols-2">
          <p className="leading-relaxed text-foreground/85">{s.lead}</p>
          <p className="leading-relaxed text-muted">{s.detail}</p>
        </div>
        <a
          href={buildWhatsAppLink(
            `Halo ${siteConfig.name}, saya ingin memulai dari tahap ${s.title.toLowerCase()} untuk proyek saya.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-accent-strong"
        >
          Konsultasikan tahap ini
          <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
          <span className="sr-only"> (WhatsApp, tab baru)</span>
        </a>
      </div>
    </div>
  );
}
