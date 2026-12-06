'use client';

// Hero beranda (latar terang): kiri label, judul besar dengan satu kata miring berwarna, deskripsi,
// tombol konsultasi + tombol bulat ke portofolio, dan titik slide. Kanan foto besar berbentuk
// melengkung (sudut kiri atas lebar) dengan lencana bulat berputar dan pil statistik kaca.
// Foto & judul berganti tiap 6 detik. Angka statistik berasal dari data asli (bukan karangan).
// Bila pengguna memilih "kurangi animasi", slide tidak berganti otomatis dan lencana tidak berputar.
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

const INTERVAL = 6000;

const slides = [
  {
    img: '/projects/kitchen-set-df9xpb5h8oj/01.webp',
    slug: 'kitchen-set-df9xpb5h8oj',
    eyebrow: 'Dapur rapi. Masak jadi semangat.',
    pre: 'Dapur yang',
    em: 'menginspirasi',
    post: 'setiap hari',
  },
  {
    img: '/projects/kamar-set-df-46rkmop8/01.webp',
    slug: 'kamar-set-df-46rkmop8',
    eyebrow: 'Kamar tidur. Tenang & serasi.',
    pre: 'Kamar yang',
    em: 'menenangkan',
    post: 'dan serasi',
  },
  {
    img: '/projects/kamar-anak-dfwltq9gbzu/01.webp',
    slug: 'kamar-anak-dfwltq9gbzu',
    eyebrow: 'Kamar anak. Ceria & fungsional.',
    pre: 'Kamar anak',
    em: 'ceria',
    post: 'dan fungsional',
  },
  {
    img: '/projects/backdrop-tv-dewfsjgghc9/01.webp',
    slug: 'backdrop-tv-dewfsjgghc9',
    eyebrow: 'Ruang keluarga. Hangat & tertata.',
    pre: 'Ruang keluarga',
    em: 'hangat',
    post: 'dan tertata',
  },
];

type Props = { works: number; categories: number };

function Arrow({ className = 'size-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Lencana bulat: teks melingkar berputar pelan + ikon atap di tengah */
function Badge() {
  const text = 'KELLY INTERIOR DESIGN • CUSTOM FURNITURE • ';
  return (
    <div className="grid size-28 place-items-center rounded-full bg-background/90 shadow-lg backdrop-blur sm:size-32">
      <svg
        viewBox="0 0 120 120"
        className="absolute size-28 animate-[spin_18s_linear_infinite] motion-reduce:animate-none sm:size-32"
        aria-hidden="true"
      >
        <defs>
          <path id="lingkar" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
        </defs>
        <text className="fill-foreground text-[9.5px] font-semibold tracking-[0.18em]">
          <textPath href="#lingkar">{text}</textPath>
        </text>
      </svg>
      <svg
        viewBox="0 0 40 24"
        className="w-10 text-accent"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M2 21 16 5h6L8 21M14 21 28 5h4l8 9" />
      </svg>
    </div>
  );
}

export function HeroRotator({ works, categories }: Props) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = slides.length;

  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setTimeout(() => setI((v) => (v + 1) % n), INTERVAL);
    return () => window.clearTimeout(id);
  }, [i, paused, n]);

  const s = slides[i]!;
  const stats = [
    { value: String(works), label: 'Karya terdokumentasi' },
    { value: String(categories), label: 'Jenis furnitur' },
    { value: '2018', label: 'Dipercaya sejak' },
  ];

  return (
    <div
      className="mx-auto grid min-h-[100svh] w-full max-w-7xl items-center gap-10 px-4 pt-24 pb-12 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 lg:pt-28"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Kiri: teks */}
      <div>
        <div key={i} aria-live="polite">
          <p className="animate-in text-xs font-medium tracking-[0.2em] text-muted uppercase">
            {s.eyebrow}
          </p>
          <h1
            className="animate-in mt-5 font-sans text-[2.75rem] leading-[1.05] font-normal tracking-tight sm:text-6xl xl:text-7xl"
            style={{ '--delay': '100ms' } as React.CSSProperties}
          >
            {s.pre} <em className="font-serif font-normal text-accent italic">{s.em}</em>
            <br />
            {s.post}
          </h1>
        </div>
        <p className="mt-6 max-w-md leading-relaxed text-muted">
          Kitchen set, kamar set, wardrobe, backdrop TV, dan wall panel custom.{' '}
          <span className="font-semibold text-foreground">
            Dibuat di workshop sendiri, dipasang langsung di rumah Anda.
          </span>
        </p>
        <div className="mt-8 flex items-center gap-3">
          <a
            href={buildWhatsAppLink(generalMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-accent-strong px-7 py-3.5 text-sm font-semibold text-background transition-colors hover:bg-accent"
          >
            Mulai Konsultasi <Arrow />
            <span className="sr-only"> via WhatsApp (membuka tab baru)</span>
          </a>
          <a
            href="#portofolio"
            aria-label="Lihat karya"
            className="grid size-12 place-items-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent"
          >
            <Arrow />
          </a>
        </div>
        <div className="mt-10 flex gap-2" role="group" aria-label="Pilih slide">
          {slides.map((x, idx) => (
            <button
              key={x.slug}
              type="button"
              onClick={() => setI(idx)}
              aria-label={`Tampilkan slide ${idx + 1}`}
              aria-current={idx === i}
              className="h-1 w-6 rounded-full bg-line transition-all aria-[current=true]:w-12 aria-[current=true]:bg-accent"
            />
          ))}
        </div>
      </div>

      {/* Kanan: foto melengkung + lencana + statistik */}
      <div className="relative">
        <a
          href={`#produk-${s.slug}`}
          aria-label="Lihat detail karya ini"
          className="relative block aspect-[4/5] overflow-hidden rounded-[2rem] rounded-tl-[7rem] bg-surface-2 sm:aspect-[5/4] sm:rounded-tl-[10rem] lg:aspect-[4/4.2]"
        >
          {slides.map((x, idx) => (
            <Image
              key={x.img}
              src={x.img}
              alt=""
              fill
              priority={idx === 0}
              sizes="(min-width: 1024px) 55vw, 100vw"
              className={`object-cover transition-[opacity,transform] duration-[1400ms] ease-out ${
                idx === i ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
              }`}
            />
          ))}
        </a>

        <div className="absolute -top-6 left-4 sm:-top-8 sm:left-10 lg:-left-6">
          <Badge />
        </div>

        <dl className="absolute inset-x-3 bottom-3 grid grid-cols-3 divide-x divide-white/25 rounded-[1.75rem] border border-white/30 bg-black/35 px-2 py-4 text-white backdrop-blur-md sm:inset-x-8 sm:bottom-6 sm:px-4 sm:py-5">
          {stats.map((st) => (
            <div key={st.label} className="px-2 sm:px-4">
              <dt className="sr-only">{st.label}</dt>
              <dd className="text-2xl font-medium sm:text-4xl">{st.value}</dd>
              <dd className="mt-1 text-[11px] leading-tight text-white/80 sm:text-xs">
                {st.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
