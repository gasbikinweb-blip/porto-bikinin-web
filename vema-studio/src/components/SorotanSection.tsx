'use client';

// Galeri video desain per kategori (kamar tidur, kitchen set, dll) dari sorotan Instagram.
// Tab kategori, satu video besar di depan, sisanya grid. Klik = pop-up: galeri di kiri, penjelasan di kanan.
import Image from 'next/image';
import { useState } from 'react';
import { DetailModal } from './DetailModal';
import { WhatsAppIcon } from './icons';
import { sorotan } from '@/data/vema';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { siteConfig } from '@/lib/config';

type Cat = (typeof sorotan)[number];

function VideoModal({ cat, start, onClose }: { cat: Cat | null; start: number; onClose: () => void }) {
  const images = (cat?.items ?? []).map((it, i) => ({
    src: it.src,
    thumb: it.poster,
    video: it.type === 'video',
    badge: it.type === 'video' ? 'Video' : undefined,
    alt: `${cat?.name} – ${it.type === 'video' ? 'video' : 'gambar'} ${i + 1}`,
  }));
  const nVideo = images.filter((m) => m.video).length;
  return (
    <DetailModal key={`${cat?.slug}-${start}`} open={!!cat} onClose={onClose} images={images} initial={start} labelledBy="modal-video" portrait>
      {cat && (
        <>
          <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-text">{cat.name}</span>
          <h3 id="modal-video" className="mt-4 font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] leading-tight font-bold tracking-tight text-balance">
            {cat.title}
          </h3>
          <p className="mt-4 leading-relaxed text-muted">{cat.text}</p>
          <ul className="mt-5 grid gap-2.5 border-y border-line py-4 text-sm">
            {cat.points.map((p) => (
              <li key={p} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-[10px] text-accent-ink">
                  ✓
                </span>
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">
            {nVideo} video{images.length - nVideo ? ` · ${images.length - nVideo} gambar` : ''}. Gunakan panah atau gambar kecil untuk berpindah.
          </p>
          <a
            href={buildWhatsAppLink(`Halo ${siteConfig.name}, saya melihat video desain ${cat.name.toLowerCase()} di website dan ingin konsultasi.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink transition hover:brightness-105 sm:w-auto"
          >
            <WhatsAppIcon className="size-5" />
            Konsultasi desain {cat.name.toLowerCase()}
            <span className="sr-only"> (tab baru)</span>
          </a>
        </>
      )}
    </DetailModal>
  );
}

export function SorotanSection() {
  const [tab, setTab] = useState(sorotan[0]!.slug);
  const [open, setOpen] = useState<{ slug: string; i: number } | null>(null);
  const cur = sorotan.find((c) => c.slug === tab) ?? sorotan[0]!;
  const vIdx = cur.items.findIndex((it) => it.type === 'video');
  const fIdx = vIdx < 0 ? 0 : vIdx;
  const f = cur.items[fIdx];
  const total = sorotan.reduce((n, c) => n + c.items.filter((i) => i.type === 'video').length, 0);

  return (
    <section id="sorotan" className="bg-ink text-white">
      <div className="wrap py-20 sm:py-28">
        <div className="reveal grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow !text-white/55">Video desain</p>
            <h2 className="h-section mt-4">
              Tur singkat <span className="text-accent">desain kami</span>
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-white/70 lg:justify-self-end">
            {total} video dari sorotan Instagram, dikelompokkan per ruang. Pilih kategori, lalu tekan video untuk melihat lebih jelas beserta penjelasannya.
          </p>
        </div>

        <div className="no-scrollbar -mx-[clamp(1rem,4vw,3rem)] mt-10 overflow-x-auto px-[clamp(1rem,4vw,3rem)]">
          <div className="flex w-max gap-2" role="tablist" aria-label="Kategori video">
            {sorotan.map((c) => (
              <button
                key={c.slug}
                type="button"
                role="tab"
                aria-selected={tab === c.slug}
                onClick={() => setTab(c.slug)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-semibold whitespace-nowrap transition hover:border-accent aria-selected:border-accent aria-selected:bg-accent aria-selected:text-accent-ink"
              >
                {c.name}
                <span className="text-xs opacity-70 tabular-nums">{c.items.length}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-6">
          {f && (
            <button
              type="button"
              onClick={() => setOpen({ slug: cur.slug, i: fIdx })}
              className="group relative block aspect-[9/14] overflow-hidden rounded-[1.5rem] bg-ink-2 text-left sm:aspect-[4/3] lg:aspect-auto lg:min-h-[36rem]"
            >
              {f.type === 'video' ? (
                <video key={f.src} src={f.src} poster={f.poster} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" className="absolute inset-0 size-full object-cover" />
              ) : (
                <Image src={f.poster} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              )}
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 pt-24 sm:p-7 sm:pt-28">
                <span className="block font-display text-[clamp(1.4rem,1.1rem+1vw,2.1rem)] leading-tight font-bold">{cur.title}</span>
                <span className="mt-2 line-clamp-3 block max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">{cur.text}</span>
                <span className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-accent-ink">▶ Putar & lihat detail</span>
              </span>
            </button>
          )}

          <ul className="grid grid-cols-2 gap-3 self-start sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">
            {cur.items.map((it, i) =>
              i === fIdx ? null : (
                <li key={it.src}>
                  <button
                    type="button"
                    onClick={() => setOpen({ slug: cur.slug, i })}
                    className="group relative block aspect-[9/14] w-full overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-white/10"
                  >
                    <Image src={it.poster} alt={`${cur.name} ${i + 1}`} fill sizes="(min-width: 1280px) 12vw, (min-width: 640px) 30vw, 45vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    {it.type === 'video' && (
                      <span aria-hidden="true" className="absolute top-2 left-2 grid size-8 place-items-center rounded-full bg-accent text-[10px] text-accent-ink shadow">
                        ▶
                      </span>
                    )}
                  </button>
                </li>
              ),
            )}
            {cur.items.length === 1 && (
              <li className="col-span-full rounded-2xl border border-dashed border-white/20 p-5 text-sm text-white/60">
                Kategori ini berisi 1 video. Pilih kategori lain di atas untuk melihat lebih banyak.
              </li>
            )}
          </ul>
        </div>
      </div>
      <VideoModal cat={open ? (sorotan.find((c) => c.slug === open.slug) ?? null) : null} start={open?.i ?? 0} onClose={() => setOpen(null)} />
    </section>
  );
}
