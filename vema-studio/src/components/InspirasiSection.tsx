'use client';

// Carousel edukasi dari Instagram (warna rumah minimalis, tips interior) + testimoni klien.
import Image from 'next/image';
import { useState } from 'react';
import { DetailModal } from './DetailModal';
import { WaComposer } from './WaComposer';
import { inspirasi, testimoni } from '@/data/vema';

const topics = [
  { id: 'terapkan', label: 'Terapkan di rumah saya', ask: 'Saya ingin menerapkan ide ini di rumah saya.' },
  { id: 'konsul', label: 'Konsultasi warna', ask: 'Saya ingin konsultasi warna dan konsep interior.' },
] as const;

export function InspirasiSection() {
  const [open, setOpen] = useState<{ slug: string; start: number } | null>(null);
  const cur = inspirasi.find((x) => x.slug === open?.slug);

  return (
    <section id="inspirasi" className="bg-surface-2/60">
      <div className="wrap py-20 sm:py-28">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">Inspirasi</p>
          <h2 className="h-section mt-4">Tips kecil untuk ruang yang lebih nyaman</h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] xl:gap-10">
          <div className="grid min-w-0 grid-cols-1 gap-10">
            {inspirasi.map((ins) => (
              <div key={ins.slug} className="reveal min-w-0">
                <h3 className="font-display text-xl font-bold tracking-tight sm:text-2xl">{ins.title}</h3>
                <ul className="no-scrollbar -mx-[clamp(1rem,4vw,3rem)] mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[clamp(1rem,4vw,3rem)] pb-2 xl:mx-0 xl:px-0">
                  {ins.post!.images.map((im, n) => (
                    <li key={im.src} className="w-[62vw] max-w-[15rem] shrink-0 snap-start min-[480px]:w-[40vw] md:w-[24vw] xl:w-auto xl:flex-1">
                      <button
                        type="button"
                        onClick={() => setOpen({ slug: ins.slug, start: n })}
                        className="zoom-img relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-surface ring-1 ring-line"
                      >
                        <Image src={im.thumb} alt={`${ins.title} – slide ${n + 1}`} fill sizes="(min-width: 1280px) 12vw, (min-width: 768px) 24vw, 60vw" className="object-cover" />
                        <span className="absolute bottom-2 left-2 rounded-full bg-black/55 px-2 py-0.5 text-[11px] text-white">{n + 1}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {testimoni && testimoni.images[0] && (
            <figure className="reveal self-start rounded-[1.5rem] bg-surface p-4 ring-1 ring-line sm:p-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface-2">
                <Image src={testimoni.images[0].thumb} alt="Postingan testimoni klien Vema Studio di Instagram" fill sizes="(min-width: 1280px) 28vw, 90vw" className="object-cover" />
              </div>
              <figcaption className="mt-4">
                <p className="font-display text-lg font-bold">Testimoni klien</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  Terima kasih sudah mempercayakan Vema untuk mewujudkan rumah impian keluarga.
                </p>
                <a
                  href={testimoni.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-text hover:underline"
                >
                  Baca di Instagram <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (tab baru)</span>
                </a>
              </figcaption>
            </figure>
          )}
        </div>
      </div>

      <DetailModal
        key={open ? `${open.slug}-${open.start}` : 'tutup'}
        open={!!cur}
        onClose={() => setOpen(null)}
        images={(cur?.post?.images ?? []).map((im, n) => ({ ...im, alt: `${cur?.title} – slide ${n + 1}` }))}
        initial={open?.start ?? 0}
        labelledBy="modal-inspirasi"
        portrait
      >
        {cur && (
          <>
            <p className="eyebrow">Inspirasi</p>
            <h3 id="modal-inspirasi" className="mt-3 font-display text-[clamp(1.4rem,1.2rem+1vw,2rem)] leading-tight font-bold tracking-tight">
              {cur.title}
            </h3>
            <p className="mt-4 leading-relaxed text-muted">Geser gambar untuk melihat semua slide. Ingin ide ini diterapkan di rumah Anda?</p>
            <WaComposer intro={`saya melihat inspirasi "${cur.title}" di website.`} topics={topics} />
          </>
        )}
      </DetailModal>
    </section>
  );
}
