'use client';

import { useEffect, useRef, useState } from 'react';
import type { Panggung } from '@/lib/alat3d';

/** Model 3D di dalam modal katalog: seret untuk memutar. three.js baru dimuat saat modal dibuka. */
export function Model3D({ nama, thumb, judul }: { nama: string; thumb: string; judul: string }) {
  const wadah = useRef<HTMLDivElement>(null);
  const panggung = useRef<Panggung | null>(null);
  const [siap, setSiap] = useState('');
  const seret = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const el = wadah.current!;
    let batal = false;
    let ukur: ResizeObserver | undefined;
    void Promise.all([import('@/lib/alat3d'), import('@/lib/adegan')])
      .then(([{ Alat, Panggung, kosongkan }, { susun }]) => {
        if (batal) return;
        let p = panggung.current;
        if (!p) {
          const kanvas = document.createElement('canvas');
          kanvas.className = 'absolute inset-0 h-full w-full';
          p = panggung.current = new Panggung(kanvas);
          el.append(kanvas);
        }
        kosongkan(p.isi);
        const s = susun(nama, new Alat(p.isi));
        if (!s) return;
        p.pas();
        p.arah(s.az, s.el);
        const pasUkuran = () => p.ukuran(el.clientWidth, el.clientHeight);
        pasUkuran();
        ukur = new ResizeObserver(pasUkuran);
        ukur.observe(el);
        setSiap(nama);
      })
      // Tanpa WebGL: gambar diam di bawahnya tetap terlihat
      .catch(() => {});
    return () => {
      batal = true;
      ukur?.disconnect();
    };
  }, [nama]);

  useEffect(() => {
    const el = wadah.current!;
    return () => {
      panggung.current?.buang();
      panggung.current = null;
      el.querySelector('canvas')?.remove();
    };
  }, []);

  return (
    <div
      ref={wadah}
      role="img"
      aria-label={`Ilustrasi 3D: ${judul}`}
      data-siap={siap}
      className="relative h-[42svh] max-h-[460px] w-full cursor-grab touch-pan-y bg-[#ebe3d7] active:cursor-grabbing sm:aspect-square sm:h-auto sm:max-h-none md:aspect-auto md:h-full"
      onPointerDown={(e) => {
        seret.current = { x: e.clientX, y: e.clientY };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        const s = seret.current;
        if (!s) return;
        panggung.current?.putar((s.x - e.clientX) * 0.009, (e.clientY - s.y) * 0.006);
        seret.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerUp={() => (seret.current = null)}
      onPointerCancel={() => (seret.current = null)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={thumb}
        alt=""
        className={`absolute inset-0 h-full w-full object-contain ${siap === nama ? 'opacity-0' : ''}`}
      />
      <span className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-full bg-white/85 px-3 py-1 text-[11px] font-medium text-[#3a1c0b]">
        Ilustrasi 3D · seret untuk memutar
      </span>
    </div>
  );
}
