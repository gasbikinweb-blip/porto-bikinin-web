'use client';

// Sorotan ala story Instagram: lingkaran sorotan + penampil story (progress bar, auto lanjut,
// ketuk kiri/kanan, panah keyboard, Esc untuk tutup). Video tanpa suara, dikompres 480px.
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { sorotan } from '@/data/nvlw';

const IMAGE_MS = 5000;


function Viewer({ start, onClose }: { start: number; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [h, setH] = useState(start);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const group = sorotan[h];
  const item = group?.items[i];

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = 'hidden';
    }
  }, []);

  const next = useCallback(() => {
    if (!group) return;
    if (i < group.items.length - 1) setI(i + 1);
    else if (h < sorotan.length - 1) {
      setH(h + 1);
      setI(0);
    } else ref.current?.close();
  }, [group, h, i]);

  const prev = useCallback(() => {
    if (i > 0) setI(i - 1);
    else if (h > 0) {
      const ph = sorotan[h - 1];
      setH(h - 1);
      setI((ph?.items.length ?? 1) - 1);
    }
  }, [h, i]);

  // Foto: lanjut otomatis setelah 5 detik
  useEffect(() => {
    if (!item || item.type !== 'image' || paused) return;
    const t = setTimeout(next, IMAGE_MS);
    return () => clearTimeout(t);
  }, [item, paused, next]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (paused) v.pause();
    else void v.play().catch(() => {});
  }, [paused, item]);

  if (!group || !item) return null;

  return (
    <dialog
      ref={ref}
      onClose={() => {
        document.documentElement.style.overflow = '';
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') next();
        if (e.key === 'ArrowLeft') prev();
        if (e.key === ' ') {
          e.preventDefault();
          setPaused((p) => !p);
        }
      }}
      aria-label={`Sorotan ${group.name}`}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-black/95 p-0 text-white backdrop:bg-black/80"
    >
      <div className="flex h-full items-center justify-center gap-4 p-0 sm:p-6">
        <button
          type="button"
          onClick={prev}
          className="hidden size-12 shrink-0 place-items-center rounded-full bg-white/10 transition hover:bg-white/20 md:grid"
        >
          <span className="sr-only">Sebelumnya</span>
          <span aria-hidden="true">←</span>
        </button>

        <div className="relative aspect-[9/16] h-full max-h-full w-full overflow-hidden bg-neutral-900 sm:h-[min(100%,56rem)] sm:w-auto sm:rounded-2xl">
          {item.type === 'video' ? (
            <video
              key={item.src}
              ref={videoRef}
              src={item.src}
              poster={item.poster}
              autoPlay
              muted
              playsInline
              preload="auto"
              onEnded={next}
              className="absolute inset-0 size-full object-contain"
            />
          ) : (
            <Image key={item.src} src={item.src} alt={`Sorotan ${group.name}`} fill sizes="(min-width: 640px) 32rem, 100vw" className="fade-swap object-contain" />
          )}

          {/* Progress & judul */}
          <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/70 to-transparent p-3 pb-10">
            <div className="flex gap-1">
              {group.items.map((it, n) => (
                <span key={it.src} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30">
                  <span
                    key={`${h}-${i}-${n}`}
                    className="block h-full origin-left bg-white"
                    style={
                      n < i
                        ? { transform: 'scaleX(1)' }
                        : n > i
                          ? { transform: 'scaleX(0)' }
                          : {
                              animation: `story-fill ${it.type === 'image' ? IMAGE_MS / 1000 : 15}s linear forwards`,
                              animationPlayState: paused ? 'paused' : 'running',
                            }
                    }
                  />
                </span>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-3">
              <span className="relative size-9 overflow-hidden rounded-full ring-2 ring-[#e3b448]">
                <Image src={group.items[0]!.poster} alt="" fill sizes="36px" className="object-cover" />
              </span>
              <p className="min-w-0 flex-1 truncate text-sm font-semibold">
                {group.name} <span className="font-normal text-white/60">· nvlivingwood</span>
              </p>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="grid size-10 place-items-center rounded-full bg-white/10 text-sm hover:bg-white/20"
              >
                <span className="sr-only">{paused ? 'Putar' : 'Jeda'}</span>
                <span aria-hidden="true">{paused ? '▶' : '❚❚'}</span>
              </button>
              <button type="button" onClick={() => ref.current?.close()} className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                <span className="sr-only">Tutup</span>
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
          </div>

          {/* Area ketuk kiri/kanan (HP) */}
          <button type="button" onClick={prev} className="absolute top-24 bottom-0 left-0 w-1/3" tabIndex={-1} aria-hidden="true" />
          <button type="button" onClick={next} className="absolute top-24 right-0 bottom-0 w-2/3" tabIndex={-1} aria-hidden="true" />
        </div>

        <button
          type="button"
          onClick={next}
          className="hidden size-12 shrink-0 place-items-center rounded-full bg-white/10 transition hover:bg-white/20 md:grid"
        >
          <span className="sr-only">Berikutnya</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </dialog>
  );
}

export function SorotanSection() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="sorotan" className="wrap py-20 sm:py-28">
      <div className="reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow">Sorotan</p>
          <h2 className="h-section mt-4 max-w-2xl">Dari workshop di Jepara sampai ke rumah Anda</h2>
        </div>
        <p className="max-w-sm leading-relaxed text-muted">Story Instagram kami: proses pengerjaan, test produk, pengiriman, pameran, hingga testimoni. Ketuk untuk memutar.</p>
      </div>

      <ul className="mt-10 grid grid-cols-[repeat(auto-fill,minmax(min(100%,9rem),1fr))] gap-4 sm:gap-5">
        {sorotan.map((g, n) => {
          const first = g.items[0]!;
          return (
            <li key={g.slug}>
              <button type="button" onClick={() => setOpen(n)} className="group block w-full text-left">
                <span className="relative block aspect-[9/14] overflow-hidden rounded-2xl bg-surface-2 ring-1 ring-line">
                  <Image src={first.poster} alt="" fill sizes="(min-width: 1024px) 14vw, 45vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 grid size-9 place-items-center rounded-full bg-gold text-xs text-[#0b2931] shadow">▶</span>
                  <span className="absolute inset-x-3 bottom-3 text-white">
                    <span className="block font-display text-base leading-tight font-bold">{g.name}</span>
                    <span className="mt-0.5 block text-xs text-white/75">{g.items.length} story</span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {open !== null && <Viewer start={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
