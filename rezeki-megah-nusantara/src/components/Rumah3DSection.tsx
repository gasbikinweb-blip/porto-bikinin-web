'use client';

// Model 3D BS House: geser untuk mengubah gambar kerja jadi bangunan, seret untuk memutar.
// three.js baru dimuat saat bagian ini hampir terlihat; tanpa WebGL yang tampil fotonya.
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { Rumah3D } from '@/lib/rumah3d';
import { ArrowIcon } from './icons';

const LAMA = 5000;

export function Rumah3DSection() {
  const wadah = useRef<HTMLDivElement>(null);
  const model = useRef<Rumah3D | null>(null);
  const seret = useRef<{ x: number; y: number } | null>(null);
  const dipegang = useRef(false);
  const [siap, setSiap] = useState(false);
  const [nilai, setNilai] = useState(0);

  useEffect(() => {
    const el = wadah.current!;
    let batal = false;
    let raf = 0;
    let ukur: ResizeObserver | undefined;

    const tayang = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        tayang.disconnect();
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setNilai(60);
        const mulai = performance.now();
        const f = (now: number) => {
          if (dipegang.current || batal) return;
          const t = Math.min(1, (now - mulai) / LAMA);
          setNilai(100 * t * t * (3 - 2 * t));
          if (t < 1) raf = requestAnimationFrame(f);
        };
        raf = requestAnimationFrame(f);
      },
      { threshold: 0.5 },
    );
    const muat = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        muat.disconnect();
        import('@/lib/rumah3d')
          .then(({ Rumah3D }) => {
            if (batal) return;
            const kanvas = document.createElement('canvas');
            kanvas.className = 'absolute inset-0 size-full';
            const m = (model.current = new Rumah3D(kanvas));
            el.append(kanvas);
            const pas = () => m.ukuran(el.clientWidth, el.clientHeight);
            pas();
            ukur = new ResizeObserver(pas);
            ukur.observe(el);
            setSiap(true);
            tayang.observe(el);
          })
          .catch(() => {});
      },
      { rootMargin: '400px' },
    );
    muat.observe(el);
    return () => {
      batal = true;
      cancelAnimationFrame(raf);
      muat.disconnect();
      tayang.disconnect();
      ukur?.disconnect();
      model.current?.buang();
      model.current = null;
      el.querySelector('canvas')?.remove();
    };
  }, []);

  useEffect(() => model.current?.geser(nilai / 100), [nilai, siap]);

  return (
    <section
      id="model"
      aria-labelledby="judul-model"
      className="mx-auto w-full max-w-7xl scroll-mt-20 px-4 pt-[clamp(2rem,5vw,4rem)] max-[219px]:px-2.5 sm:px-6"
    >
      <div className="theme-dark overflow-hidden rounded-3xl bg-gradient-to-b from-[#1d2129] to-[#0e0e0d]">
        <div className="px-6 pt-[clamp(1.5rem,4vw,3rem)] sm:px-10">
          <h2
            id="judul-model"
            className="font-serif text-[clamp(1.8rem,1.3rem+2.2vw,3rem)] leading-tight font-medium text-balance"
          >
            Geser, gambarnya jadi rumah
          </h2>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">
            Model 3D sederhana dari BS House di Banda Aceh. Seret bangunannya untuk melihat dari
            sisi lain.
          </p>
        </div>
        <div
          ref={wadah}
          role="img"
          aria-label="Model 3D BS House: dinding terakota, roster hitam, dan taman dalam"
          className="relative h-[clamp(14rem,min(44vw,58svh),70rem)] cursor-grab touch-pan-y select-none active:cursor-grabbing"
          onPointerDown={(e) => {
            seret.current = { x: e.clientX, y: e.clientY };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const s = seret.current;
            if (!s) return;
            model.current?.putar((s.x - e.clientX) * 0.007, (e.clientY - s.y) * 0.005);
            seret.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerUp={() => (seret.current = null)}
          onPointerCancel={() => (seret.current = null)}
        >
          {!siap && (
            <Image
              src="/projects/bs-house/03.webp"
              alt=""
              fill
              sizes="100vw"
              className="object-cover opacity-40"
            />
          )}
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 px-6 pb-[clamp(1.5rem,3vw,2.5rem)] sm:px-10">
          <label className="flex min-w-0 flex-1 basis-72 items-center gap-4 text-sm font-semibold max-[279px]:basis-full max-[279px]:flex-wrap max-[279px]:gap-2">
            <span>Gambar</span>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={Math.round(nilai)}
              disabled={!siap}
              aria-label="Geser dari gambar kerja ke bangunan jadi"
              aria-valuetext={`${Math.round(nilai)}% jadi`}
              onPointerDown={() => (dipegang.current = true)}
              onKeyDown={() => (dipegang.current = true)}
              onChange={(e) => {
                dipegang.current = true;
                setNilai(+e.target.value);
              }}
              className="h-11 min-w-0 flex-1 cursor-ew-resize accent-accent"
            />
            <span>Rumah</span>
          </label>
          <a
            href="#produk-bs-house"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-strong"
          >
            Lihat proyek BS House <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
