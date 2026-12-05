'use client';

// Hero beranda (split): kiri judul, tombol & 4 keunggulan di latar krem;
// kanan kolase 3 foto (1 besar + 2 kecil) yang berganti tiap 7 detik, plus navigasi slide.
// Bila pengguna memilih "kurangi animasi", slide tidak berganti otomatis.
import Image from 'next/image';
import { useEffect, useState } from 'react';

const INTERVAL = 7000;

const slides = [
  {
    bg: '/projects/kitchen-set-dgdb6gmauss/01.webp',
    card: '/projects/kitchen-set-dgdb6gmauss/02.webp',
    slug: 'kitchen-set-dgdb6gmauss',
    eyebrow: 'Kitchen set & interior custom di Kudus',
    light: 'Dapur Rapi, Masak Jadi',
    bold: 'Lebih Semangat',
    cardTitle: 'Kitchen Set Custom',
    cardText: 'Kabinet atas & bawah dibuat sesuai ukuran dapur Anda.',
  },
  {
    bg: '/projects/kamar-set-dfo-od0gwxp/01.webp',
    card: '/projects/kamar-set-dfo-od0gwxp/02.webp',
    slug: 'kamar-set-dfo-od0gwxp',
    eyebrow: 'Kamar set custom',
    light: 'Kamar Tidur yang Nyaman dan',
    bold: 'Serasi',
    cardTitle: 'Kamar Set',
    cardText: 'Dipan, headboard, dan lemari yang dibuat senada.',
  },
  {
    bg: '/projects/kamar-anak-dgfgqade3ql/01.webp',
    card: '/projects/kamar-anak-dgfgqade3ql/02.webp',
    slug: 'kamar-anak-dgfgqade3ql',
    eyebrow: 'Kamar anak',
    light: 'Kamar Anak yang Ceria dan',
    bold: 'Penuh Warna',
    cardTitle: 'Kamar Set Anak',
    cardText: 'Tema dan warna favorit anak, banyak ruang simpan.',
  },
  {
    bg: '/projects/backdrop-tv-dch9ka-awcw/01.webp',
    card: '/projects/backdrop-tv-dfoq--wgukh/01.webp',
    slug: 'backdrop-tv-dch9ka-awcw',
    eyebrow: 'Backdrop TV & lemari',
    light: 'Ruang Keluarga Terasa',
    bold: 'Lebih Hidup',
    cardTitle: 'Backdrop TV Custom',
    cardText: 'Rak display dan pencahayaan, kabel tersembunyi rapi.',
  },
];

const pad = (n: number) => String(n).padStart(2, '0');

function Arrow({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
      <path
        d={dir === 'right' ? 'M4 10h12m-5-5 5 5-5 5' : 'M16 10H4m5-5-5 5 5 5'}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const features = [
  {
    title: 'Custom Ukuran',
    text: 'Pas dengan ruang Anda',
    d: 'M3 21h18M6 21V9l6-5 6 5v12M10 21v-5h4v5',
  },
  {
    title: 'Banyak Model',
    text: 'Dapur, kamar, lemari',
    d: 'M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM12 12l8-4.5M12 12v9M12 12L4 7.5',
  },
  {
    title: 'Area Kudus',
    text: 'Kudus & sekitarnya',
    d: 'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  },
  {
    title: 'Dipasang Rapi',
    text: 'Sampai siap pakai',
    d: 'M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3zM8.5 12l2.5 2.5 4.5-5',
  },
] as const;

function Icon({ d, className = 'size-5' }: { d: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

export function HeroRotator() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = slides.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);

  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setTimeout(() => setI((v) => (v + 1) % n), INTERVAL);
    return () => window.clearTimeout(id);
  }, [i, paused, n]);

  const s = slides[i]!;
  const next = slides[(i + 1) % n]!;

  return (
    <div
      className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 pt-24 pb-14 sm:px-6 sm:pt-28 lg:min-h-[100svh] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14 lg:pb-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Ornamen lembut di latar */}
      <div
        aria-hidden="true"
        className="absolute top-20 -right-40 -z-10 size-[34rem] rounded-full bg-accent/10 blur-3xl"
      />

      {/* Kiri: label, judul, deskripsi, tombol, keunggulan */}
      <div>
        <div key={i} aria-live="polite">
          <p className="animate-in inline-flex items-center gap-2 rounded-md bg-sage/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-sage uppercase">
            <Icon d={features[0].d} className="size-3.5" />
            {s.eyebrow}
          </p>
          <h1
            className="animate-in mt-5 font-serif text-[2.5rem] leading-[1.05] font-bold tracking-tight sm:text-6xl xl:text-[4.1rem]"
            style={{ '--delay': '120ms' } as React.CSSProperties}
          >
            {s.light} <span className="text-accent">{s.bold}.</span>
          </h1>
        </div>
        <p className="mt-5 max-w-lg leading-relaxed text-muted">
          Kitchen set, kamar set, kamar anak, wardrobe, dan backdrop TV custom: dibuat sesuai ukuran
          ruang dan dipasang langsung di rumah Anda di Kudus.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href="#portofolio"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-strong"
          >
            Lihat Portofolio
            <Arrow dir="right" />
          </a>
          <a
            href="#video"
            className="inline-flex items-center gap-2.5 rounded-lg border border-line px-5 py-3.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
            Tonton Video
          </a>
        </div>
        <ul className="mt-10 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
          {features.map((f) => (
            <li key={f.title} className="bg-background p-4">
              <Icon d={f.d} className="size-5 text-accent" />
              <p className="mt-2 text-sm font-semibold">{f.title}</p>
              <p className="text-xs text-muted">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Kanan: kolase 1 foto besar + 2 foto kecil */}
      <div>
        <div className="grid grid-cols-[1.6fr_1fr] grid-rows-2 gap-3 sm:gap-4">
          <a
            href={`#produk-${s.slug}`}
            className="group relative row-span-2 aspect-[4/5] overflow-hidden rounded-2xl bg-surface-2"
            aria-label={`Lihat ${s.cardTitle}`}
          >
            {slides.map((x, idx) => (
              <Image
                key={x.bg}
                src={x.bg}
                alt=""
                fill
                priority={idx === 0}
                sizes="(min-width: 1024px) 32vw, 60vw"
                className={`object-cover transition-[opacity,transform] duration-[1200ms] ease-out group-hover:scale-105 ${
                  idx === i ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-12 text-white sm:p-5 sm:pt-16">
              <span className="block text-sm font-semibold sm:text-base">{s.cardTitle}</span>
              <span className="mt-0.5 hidden text-xs text-white/80 sm:block">{s.cardText}</span>
            </span>
          </a>
          <div className="relative overflow-hidden rounded-2xl bg-surface-2">
            <Image
              src={s.card}
              alt=""
              fill
              sizes="(min-width: 1024px) 20vw, 35vw"
              className="object-cover"
            />
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={`Berikutnya: ${next.cardTitle}`}
            className="group relative overflow-hidden rounded-2xl bg-surface-2"
          >
            <Image
              src={next.bg}
              alt=""
              fill
              sizes="(min-width: 1024px) 20vw, 35vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 grid place-items-center bg-black/35 text-xs font-semibold text-white">
              <span className="inline-flex items-center gap-1.5">
                Berikutnya <Arrow dir="right" />
              </span>
            </span>
          </button>
        </div>

        {/* Navigasi slide */}
        <div
          className="mt-5 flex items-center justify-between gap-4"
          role="group"
          aria-label="Navigasi slide"
        >
          <div className="flex gap-2">
            {slides.map((x, idx) => (
              <button
                key={x.slug}
                type="button"
                onClick={() => setI(idx)}
                aria-label={`Tampilkan ${x.cardTitle}`}
                aria-current={idx === i}
                className="h-1.5 w-8 rounded-full bg-line transition-colors aria-[current=true]:bg-accent"
              />
            ))}
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="tabular-nums text-muted">
              {pad(i + 1)} / {pad(n)}
            </span>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Slide sebelumnya"
              className="grid size-10 place-items-center rounded-lg border border-line transition-colors hover:border-accent hover:text-accent"
            >
              <Arrow dir="left" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Slide berikutnya"
              className="grid size-10 place-items-center rounded-lg border border-line transition-colors hover:border-accent hover:text-accent"
            >
              <Arrow dir="right" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
