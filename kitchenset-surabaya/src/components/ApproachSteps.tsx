'use client';

// Section "Pendekatan": judul + daftar 5 tahap di kiri; tahap yang dipilih mengganti foto dan
// penjelasan di kanan. Klik/tekan Enter pada tahap untuk memilih (pola tab ARIA).
import Image from 'next/image';
import { useState } from 'react';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink } from '@/lib/whatsapp';

const steps = [
  {
    title: 'Konsultasi',
    image: '/projects/kitchen-set-ddvoiykk16i/01.webp',
    alt: 'Kitchen set custom buatan Kitchenset Surabaya',
    lead: 'Ceritakan furnitur yang Anda inginkan lewat WhatsApp: jenis, gaya, warna, dan kisaran anggaran.',
    detail: 'Kirim foto ruangan atau referensi model, kami bantu sarankan desain yang cocok.',
  },
  {
    title: 'Survei & Ukur',
    image: '/projects/kamar-set-ddnno5keywq/01.webp',
    alt: 'Kamar set custom buatan Kitchenset Surabaya',
    lead: 'Tim kami survei dan mengukur lokasi secara gratis, supaya hasilnya benar-benar pas.',
    detail: 'Posisi stopkontak, jendela, dan pipa ikut dicek agar tidak ada yang terlewat.',
  },
  {
    title: 'Desain & Penawaran',
    image: '/projects/wardrobe-dd18hpbk7jl/01.webp',
    alt: 'Wardrobe custom buatan Kitchenset Surabaya',
    lead: 'Model, ukuran, dan warna disusun bersama sampai Anda setuju, lengkap dengan rincian harga.',
    detail: 'Tidak ada biaya tambahan tersembunyi setelah penawaran disepakati.',
  },
  {
    title: 'Produksi',
    image: '/projects/kantor-detzwywe8qc/01.webp',
    alt: 'Interior kantor custom buatan Kitchenset Surabaya',
    lead: 'Furnitur dikerjakan di workshop kami (Surabaya, Sidoarjo, Malang) sesuai ukuran dan desain yang sudah disepakati.',
    detail:
      'Material PVC anti rayap atau Multiplek dengan finishing HPL, dirapikan sebelum dikirim.',
  },
  {
    title: 'Pemasangan',
    image: '/projects/kamar-anak-dgfau5ie5my/01.webp',
    alt: 'Kamar anak custom yang sudah terpasang',
    lead: 'Tim kami memasang furnitur di rumah Anda sampai rapi dan siap dipakai.',
    detail: 'Semoga awet dan berkah: kami tetap siap membantu bila ada yang perlu disetel ulang.',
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
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
      <div>
        <p className="text-xs font-semibold tracking-[0.25em] text-accent uppercase">
          Pendekatan kami
        </p>
        <h2
          id="judul-intro"
          className="mt-3 font-serif text-4xl leading-tight font-medium sm:text-5xl"
        >
          Dari ide <span className="text-accent">—</span>
          <br />
          ke hasil yang ideal
        </h2>
        <p className="mt-5 max-w-md leading-relaxed text-muted">
          {siteConfig.name} mendampingi Anda di setiap tahap, dari konsultasi sampai furnitur
          terpasang rapi di rumah, dengan perhatian pada detail dan keinginan Anda.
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
                id={`tahap-${n}`}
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
                    document.getElementById(`tahap-${next}`)?.focus();
                  }
                }}
                className={`group flex w-full items-center gap-5 rounded-2xl px-4 py-4 text-left transition-colors ${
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
                  className={`grid size-9 shrink-0 place-items-center rounded-full border transition-colors ${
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
        aria-labelledby={`tahap-${i}`}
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
            `Halo ${siteConfig.name}, saya ingin mulai dari tahap ${s.title.toLowerCase()} untuk pesanan furnitur saya.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-accent-strong"
        >
          Konsultasikan tahap ini
          <span className="transition-transform group-hover:translate-x-1">→</span>
          <span className="sr-only"> (WhatsApp, tab baru)</span>
        </a>
      </div>
    </div>
  );
}
