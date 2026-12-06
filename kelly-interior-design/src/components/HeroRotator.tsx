'use client';

// Hero beranda minimalis: video latar (karya kitchen set & backdrop TV dari Instagram klien) dengan
// satu judul, satu kalimat, dan dua tombol. Video lebar (16:9) untuk layar >= 640px, video vertikal
// untuk HP; dipilih saat halaman dibuka supaya hanya satu video yang diunduh.
// Bila pengguna memilih "kurangi animasi", video tidak diputar otomatis (tampil foto poster saja).
import { useEffect, useRef, useState } from 'react';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

export function HeroRotator() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<{ video: string; poster: string } | null>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const wide = matchMedia('(min-width: 640px)').matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- pilih video sekali saat dibuka
    setSrc(
      wide
        ? { video: '/hero/hero-wide.mp4', poster: '/hero/hero-wide.webp' }
        : { video: '/hero/hero-tall.mp4', poster: '/hero/hero-tall.webp' },
    );
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      {/* Latar: poster tampil dulu, lalu video */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[url(/hero/hero-tall.webp)] bg-cover bg-center sm:bg-[url(/hero/hero-wide.webp)]"
      >
        {src && (
          <video
            ref={ref}
            key={src.video}
            src={src.video}
            poster={src.poster}
            autoPlay={playing}
            muted
            loop
            playsInline
            preload="auto"
            className="size-full object-cover"
          />
        )}
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/35 to-black/45" />

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col items-center justify-end px-4 pt-24 pb-16 text-center sm:px-6 sm:pb-20">
        <p className="animate-in text-xs font-medium tracking-[0.35em] text-foreground/80 uppercase">
          Kitchen set & interior custom · Bekasi
        </p>
        <h1
          className="animate-in mt-5 max-w-3xl font-serif text-4xl leading-[1.1] font-medium sm:text-6xl"
          style={{ '--delay': '120ms' } as React.CSSProperties}
        >
          Interior custom yang pas untuk rumah Anda.
        </h1>
        <p
          className="animate-in mt-5 max-w-md text-sm leading-relaxed text-foreground/80 sm:text-base"
          style={{ '--delay': '220ms' } as React.CSSProperties}
        >
          Dibuat di workshop kami sendiri, dipasang langsung di rumah Anda.
        </p>
        <div
          className="animate-in mt-8 flex flex-wrap justify-center gap-3"
          style={{ '--delay': '320ms' } as React.CSSProperties}
        >
          <a
            href="#portofolio"
            className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-105"
          >
            Lihat Karya
          </a>
          <a
            href={buildWhatsAppLink(generalMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/50 px-8 py-3.5 text-sm font-semibold transition-colors hover:bg-white hover:text-black"
          >
            Konsultasi
            <span className="sr-only"> via WhatsApp (membuka tab baru)</span>
          </a>
        </div>
      </div>

      {/* Tombol jeda video (aksesibilitas) */}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Jeda video latar' : 'Putar video latar'}
        className="absolute bottom-4 left-4 grid size-10 place-items-center rounded-full border border-white/30 bg-black/30 backdrop-blur transition-colors hover:bg-white hover:text-black sm:bottom-6 sm:left-6"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M7 5h3v14H7zM14 5h3v14h-3z" /> : <path d="M8 5v14l11-7z" />}
        </svg>
      </button>
    </>
  );
}
