'use client';

import { useEffect, useMemo, useState } from 'react';
import { MediaGallery } from './MediaGallery';
import { pekerjaan } from '@/data/media';
import { kelompok } from '@/data/pekerjaan';

const SEKALI = 24;

/** 100 pekerjaan dengan saringan kelompok dan pencarian. #kelompok-<id> membuka langsung satu kelompok. */
export function Katalog() {
  const [grup, setGrup] = useState('semua');
  const [cari, setCari] = useState('');
  const [batas, setBatas] = useState(SEKALI);

  useEffect(() => {
    const dariHash = () => {
      const h = window.location.hash.slice(1);
      const g = kelompok.find((k) => h === `kelompok-${k.id}`);
      if (!g && !pekerjaan.some((m) => m.key === h)) return;
      setGrup(g?.id ?? 'semua');
      setCari('');
      setBatas(SEKALI);
      if (g) document.getElementById('daftar')?.scrollIntoView();
    };
    dariHash();
    window.addEventListener('hashchange', dariHash);
    return () => window.removeEventListener('hashchange', dariHash);
  }, []);

  const items = useMemo(() => {
    const kata = cari.toLowerCase().split(/\s+/).filter(Boolean);
    return pekerjaan.filter((m) => {
      if (grup !== 'semua' && m.grup !== grup) return false;
      const teks = `${m.title} ${m.text} ${m.tag}`.toLowerCase();
      return kata.every((k) => teks.includes(k));
    });
  }, [grup, cari]);

  const pilihan = [
    { id: 'semua', label: 'Semua', n: pekerjaan.length },
    ...kelompok.map((k) => ({ ...k, n: pekerjaan.filter((m) => m.grup === k.id).length })),
  ];

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
          {pilihan.map((k) => (
            <button
              key={k.id}
              type="button"
              aria-pressed={grup === k.id}
              onClick={() => {
                setGrup(k.id);
                setBatas(SEKALI);
              }}
              className="shrink-0 rounded-full border border-line px-4 py-2.5 text-sm font-medium transition-colors hover:border-amber aria-pressed:border-amber aria-pressed:bg-amber aria-pressed:text-accent-fg"
            >
              {k.label} <span className="opacity-70">{k.n}</span>
            </button>
          ))}
        </div>
        <input
          type="search"
          value={cari}
          onChange={(e) => {
            setCari(e.target.value);
            setBatas(SEKALI);
          }}
          placeholder="Cari, mis. genteng"
          aria-label="Cari pekerjaan"
          maxLength={40}
          className="w-full rounded-full border border-line bg-bg px-5 py-2.5 text-base outline-none focus:border-amber lg:w-64 lg:shrink-0 lg:text-sm"
        />
      </div>
      <p className="mt-5 text-sm text-muted" aria-live="polite">
        {items.length
          ? `${items.length} pekerjaan`
          : 'Tidak ada yang cocok. Coba kata lain, atau tanyakan langsung lewat WhatsApp.'}
      </p>
      <MediaGallery items={items} layout="katalog" batas={batas} />
      {items.length > batas && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setBatas(batas + SEKALI)}
            className="rounded-full border border-fg/30 px-7 py-3.5 text-sm font-semibold transition-colors hover:border-amber hover:bg-amber hover:text-accent-fg"
          >
            Tampilkan {Math.min(SEKALI, items.length - batas)} lagi
          </button>
        </div>
      )}
    </div>
  );
}
