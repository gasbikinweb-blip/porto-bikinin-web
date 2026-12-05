'use client';

// Hero beranda: foto penuh berganti tiap 7 detik; kiri judul, tombol & 4 keunggulan; kanan kartu kaca;
// bawah kartu "Jelajahi Proyek" + thumbnail, penghitung vertikal, dan tombol Scroll Down.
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

  return (
    <>
      {/* Latar foto penuh, berganti otomatis */}
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        {slides.map((x, idx) => (
          <Image
            key={x.bg}
            src={x.bg}
            alt=""
            fill
            priority={idx === 0}
            sizes="100vw"
            className={`object-cover transition-[opacity,transform] duration-[1600ms] ease-out ${
              idx === i ? 'scale-105 opacity-100' : 'scale-100 opacity-0'
            }`}
          />
        ))}
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-black/70 to-transparent" />

      <div
        className="relative mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col px-4 pt-24 pb-6 sm:px-6 lg:pt-28"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="grid flex-1 items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          {/* Kiri: badge, judul, deskripsi, tombol, keunggulan */}
          <div>
            <div key={i} aria-live="polite">
              <p className="animate-in inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium backdrop-blur-md">
                <Icon d={features[0].d} className="size-3.5 text-accent-strong" />
                {s.eyebrow}
              </p>
              <h1
                className="animate-in mt-5 max-w-2xl text-[2.6rem] leading-[1.05] font-semibold tracking-tight sm:text-6xl xl:text-[4.25rem]"
                style={{ '--delay': '120ms' } as React.CSSProperties}
              >
                {s.light}
                <span className="mt-1 block text-accent-strong">{s.bold}.</span>
              </h1>
            </div>
            <p className="mt-5 max-w-lg leading-relaxed text-foreground/85">
              Kitchen set, kamar set, kamar anak, wardrobe, dan backdrop TV custom: dibuat sesuai
              ukuran ruang dan dipasang langsung di rumah Anda di Kudus.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href="#portofolio"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-accent-strong"
              >
                Lihat Portofolio
                <Arrow dir="right" />
              </a>
              <a
                href="#video"
                className="group inline-flex items-center gap-3 text-sm font-semibold"
              >
                <span className="grid size-11 place-items-center rounded-full border border-white/40 bg-white/10 backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-black">
                  <svg
                    viewBox="0 0 24 24"
                    className="ml-0.5 size-4"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                Tonton Video
              </a>
            </div>
            <ul className="mt-8 grid max-w-xl grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
              {features.map((f) => (
                <li key={f.title}>
                  <span className="grid size-10 place-items-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md">
                    <Icon d={f.d} />
                  </span>
                  <p className="mt-2.5 text-sm font-semibold">{f.title}</p>
                  <p className="text-xs text-foreground/70">{f.text}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Kanan: kartu kaca melayang (proyek slide aktif) */}
          <div className="hidden justify-end self-start lg:flex lg:pt-10">
            <a
              key={`c${i}`}
              href={`#produk-${s.slug}`}
              className="animate-in group flex w-72 items-center gap-4 rounded-3xl border border-white/20 bg-white/10 p-4 backdrop-blur-md transition-colors hover:bg-white/15"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/15">
                <Icon d={features[1].d} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{s.cardTitle}</span>
                <span className="mt-0.5 line-clamp-2 block text-xs text-foreground/75">
                  {s.cardText}
                </span>
              </span>
              <span className="transition-transform group-hover:translate-x-1">
                <Arrow dir="right" />
              </span>
            </a>
          </div>
        </div>

        {/* Bawah: kartu "Jelajahi Proyek" + thumbnail, penghitung vertikal, scroll down */}
        <div className="mt-8 flex items-end justify-between gap-6">
          <div className="flex max-w-full items-center gap-3 overflow-x-auto rounded-3xl border border-white/15 bg-black/30 p-3 backdrop-blur-md [scrollbar-width:none] sm:gap-4 sm:p-4">
            <a
              href="#portofolio"
              className="flex shrink-0 items-center gap-3 pr-1 pl-1 text-sm font-semibold"
            >
              <span className="leading-tight">
                Jelajahi
                <br />
                Proyek Kami
              </span>
              <Arrow dir="right" />
            </a>
            {slides.map((x, idx) => (
              <button
                key={x.card}
                type="button"
                onClick={() => setI(idx)}
                aria-label={`Tampilkan ${x.cardTitle}`}
                aria-current={idx === i}
                className="relative size-14 shrink-0 overflow-hidden rounded-2xl border-2 border-transparent opacity-70 transition aria-[current=true]:border-accent-strong aria-[current=true]:opacity-100 hover:opacity-100 sm:size-16"
              >
                <Image src={x.card} alt="" fill sizes="64px" className="object-cover" />
              </button>
            ))}
          </div>

          <div className="hidden shrink-0 flex-col items-center gap-6 sm:flex">
            <div
              className="flex flex-col items-center gap-2 text-xs"
              role="group"
              aria-label="Navigasi slide"
            >
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Slide sebelumnya"
                className="hover:text-accent-strong"
              >
                {pad(i + 1)}
              </button>
              <span className="relative h-16 w-px bg-white/25">
                <span
                  className="absolute inset-x-0 top-0 bg-foreground transition-[height] duration-700"
                  style={{ height: `${((i + 1) / n) * 100}%` }}
                />
              </span>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Slide berikutnya"
                className="text-foreground/60 hover:text-accent-strong"
              >
                {pad(n)}
              </button>
            </div>
            <a
              href="#tentang"
              className="flex flex-col items-center gap-2 text-xs text-foreground/80"
            >
              <span className="grid size-11 place-items-center rounded-full border border-white/40 transition-colors hover:bg-white hover:text-black">
                <svg
                  viewBox="0 0 20 20"
                  className="size-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M10 4v12m-5-5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              Scroll Down
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
