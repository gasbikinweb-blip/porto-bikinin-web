'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { WhatsAppIcon } from './WhatsApp';
import type { Media } from '@/data/media';
import { buildWhatsAppLink } from '@/lib/config';

/**
 * Grid thumbnail. Klik → modal berisi video/gambar besar + penjelasan,
 * dengan tombol sebelumnya/berikutnya dan tombol tanya via WhatsApp.
 */
export function MediaGallery({
  items,
  layout,
}: {
  items: Media[];
  layout: 'video' | 'interior';
}) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const m = open === null ? null : items[open];

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const grid =
    layout === 'video'
      ? 'mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5'
      : 'mt-10 grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-4';
  const tileClass = (i: number) =>
    layout === 'video'
      ? 'aspect-[4/3]'
      : i < 3
        ? 'col-span-2 aspect-[4/3] md:col-span-2'
        : i < 5
          ? 'col-span-2 aspect-[4/3] md:col-span-3'
          : 'aspect-[3/4] md:col-span-2';

  const go = (dir: number) =>
    setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length));

  return (
    <>
      <ul className={grid}>
        {items.map((it, i) => (
          <li key={it.src} className={tileClass(i)} data-reveal-block>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block h-full w-full overflow-hidden rounded-3xl bg-ink text-left text-white"
            >
              <Image
                src={it.thumb}
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              {it.kind === 'video' && (
                <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#2a1609] shadow-lg transition-transform group-hover:scale-110">
                  <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              )}
              <span className="absolute top-3 left-3 rounded-full bg-black/55 px-3 py-1 text-[11px] font-medium backdrop-blur">
                {it.tag}
              </span>
              <span className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                <span className="block font-semibold">{it.title}</span>
                <span className="mt-0.5 block text-xs text-white/75 md:text-sm">{it.text}</span>
              </span>
              <span className="sr-only">, buka detail</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1);
          if (e.key === 'ArrowLeft') go(-1);
        }}
        aria-label={m?.title}
        className="m-auto w-[min(1100px,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-3xl bg-bg p-0 text-fg backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        {m && (
          <div className="grid max-h-[calc(100svh-1.5rem)] overflow-y-auto md:grid-cols-[1.5fr_1fr]">
            <div className="relative flex items-center justify-center bg-black">
              {m.kind === 'video' ? (
                <video
                  key={m.src}
                  src={m.src}
                  poster={m.thumb}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  className={`w-full object-contain ${m.portrait ? 'max-h-[70svh] md:max-h-[85svh]' : 'max-h-[60svh] md:max-h-[85svh]'}`}
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={m.src}
                  src={m.src}
                  alt={m.title}
                  className="max-h-[60svh] w-full object-contain md:max-h-[85svh]"
                />
              )}
            </div>
            <div className="flex flex-col p-6 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-full bg-surface px-3 py-1 text-xs font-medium">{m.tag}</span>
                <button
                  type="button"
                  onClick={() => setOpen(null)}
                  className="-mt-1 -mr-1 flex h-9 w-9 items-center justify-center rounded-full border border-line hover:border-fg"
                >
                  <span className="sr-only">Tutup</span>
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M3 3l10 10M13 3L3 13" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
              <h3 className="mt-4 text-2xl font-bold tracking-tight">{m.title}</h3>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted">
                {m.desc.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <a
                href={buildWhatsAppLink(
                  `Halo Escape Construction, saya melihat "${m.title}" di website dan ingin bertanya lebih lanjut.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-amber px-5 py-2.5 text-sm font-semibold text-accent-fg hover:opacity-90"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Tanya soal ini
                <span className="sr-only"> lewat WhatsApp (tab baru)</span>
              </a>
              <div className="mt-auto flex items-center justify-between gap-3 pt-8 text-sm">
                <button type="button" onClick={() => go(-1)} className="rounded-full border border-line px-4 py-2 hover:border-fg">
                  ← Sebelumnya
                </button>
                <span className="text-muted">
                  {(open ?? 0) + 1} / {items.length}
                </span>
                <button type="button" onClick={() => go(1)} className="rounded-full border border-line px-4 py-2 hover:border-fg">
                  Berikutnya →
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
