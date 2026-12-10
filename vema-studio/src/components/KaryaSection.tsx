'use client';

// Portofolio: filter kategori + grid poster. Klik = modal galeri (semua slide post) + tanya WA dengan pratinjau.
// Modal juga terbuka dari link #karya-<slug> (poster hero & link di pesan WA).
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { DetailModal } from './DetailModal';
import { WaComposer } from './WaComposer';
import { categories, karya, type Category, type KaryaFull } from '@/data/vema';
import { karyaUrl } from '@/lib/whatsapp';

const catLabel = Object.fromEntries(categories.map((c) => [c.id, c.label])) as Record<Category, string>;
const dateFmt = new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' });

const topics = [
  { id: 'serupa', label: 'Mau desain serupa', ask: 'Saya ingin dibuatkan desain dengan konsep serupa.' },
  { id: 'biaya', label: 'Tanya biaya desain', ask: 'Boleh info estimasi biaya desainnya?' },
  { id: 'bangun', label: 'Sekalian dibangun', ask: 'Apakah bisa sekalian dibangun/dikerjakan?' },
  { id: 'konsul', label: 'Konsultasi dulu', ask: 'Saya ingin konsultasi dulu.' },
] as const;

function KaryaModal({ k, onClose }: { k: KaryaFull | null; onClose: () => void }) {
  const images = (k?.images ?? []).map((im, i) => ({ ...im, alt: `${k?.title} – gambar ${i + 1}` }));
  return (
    <DetailModal open={!!k} onClose={onClose} images={images} labelledBy="modal-karya" portrait>
      {k && (
        <>
          <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-text">{catLabel[k.category]}</span>
          <h3 id="modal-karya" className="mt-4 font-display text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] leading-tight font-bold tracking-tight text-balance">
            {k.title}
          </h3>
          <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-line py-4 text-sm">
            <div>
              <dt className="text-xs text-muted">Lokasi</dt>
              <dd className="mt-0.5 font-medium">{k.location ?? 'Malang & sekitarnya'}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Diunggah</dt>
              <dd className="mt-0.5 font-medium">{k.date ? dateFmt.format(new Date(k.date)) : '-'}</dd>
            </div>
          </dl>
          <p className="mt-5 leading-relaxed text-muted">{k.text}</p>
          <a
            href={k.images[0]?.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-text underline-offset-4 hover:underline"
          >
            Lihat postingan di Instagram <span aria-hidden="true">↗</span>
            <span className="sr-only"> (tab baru)</span>
          </a>
          <WaComposer intro={`saya melihat karya "${k.title}" di website.`} topics={topics} link={karyaUrl(k.slug)} copyLabel="Salin link karya" />
        </>
      )}
    </DetailModal>
  );
}

export function KaryaSection() {
  const [cat, setCat] = useState<Category | 'semua'>('semua');
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const list = cat === 'semua' ? karya : karya.filter((k) => k.category === cat);
  const current = karya.find((k) => k.slug === openSlug) ?? null;

  useEffect(() => {
    const fromHash = () => {
      const m = location.hash.match(/^#karya-(.+)$/);
      if (m && karya.some((k) => k.slug === m[1])) setOpenSlug(m[1] ?? null);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const close = useCallback(() => {
    setOpenSlug(null);
    if (location.hash.startsWith('#karya-')) history.replaceState(null, '', location.pathname + location.search);
  }, []);

  return (
    <section id="karya" className="wrap py-20 sm:py-28">
      <div className="reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow">Portofolio</p>
          <h2 className="h-section mt-4 max-w-2xl">Karya yang sudah kami rancang</h2>
        </div>
        <p className="max-w-sm leading-relaxed text-muted">
          Semua desain diambil dari Instagram @vema.studio. Klik karya untuk melihat semua gambarnya.
        </p>
      </div>

      <div className="no-scrollbar -mx-[clamp(1rem,4vw,3rem)] mt-10 overflow-x-auto px-[clamp(1rem,4vw,3rem)]">
        <div className="flex w-max gap-2" role="group" aria-label="Filter kategori">
          {categories.map((c) => {
            const n = c.id === 'semua' ? karya.length : karya.filter((k) => k.category === c.id).length;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={cat === c.id}
                onClick={() => setCat(c.id)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium whitespace-nowrap transition hover:border-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
              >
                {c.label}
                <span className="text-xs opacity-60 tabular-nums">{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-x-4 gap-y-8 min-[420px]:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4" aria-live="polite">
        {list.map((k) => {
          const cover = k.images[0];
          if (!cover) return null;
          return (
            <li key={k.slug} className="group relative">
              <div className="zoom-img relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-surface-2">
                <Image src={cover.thumb} alt="" fill sizes="(min-width: 1536px) 22vw, (min-width: 1024px) 30vw, (min-width: 420px) 48vw, 92vw" className="object-cover" />
                <span className="absolute top-3 right-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
                  {k.images.length} gambar
                </span>
              </div>
              <div className="mt-3 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-display text-lg leading-snug font-bold tracking-tight">
                    <button type="button" onClick={() => setOpenSlug(k.slug)} className="text-left after:absolute after:inset-0 after:content-['']">
                      {k.title}
                    </button>
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {catLabel[k.category]}
                    {k.location ? ` · ${k.location}` : ''}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-line transition group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink"
                >
                  ↗
                </span>
              </div>
            </li>
          );
        })}
      </ul>
      <KaryaModal key={openSlug ?? 'tutup'} k={current} onClose={close} />
    </section>
  );
}
