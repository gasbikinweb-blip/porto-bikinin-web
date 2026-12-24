'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { InstagramLink } from './InstagramLink';
import { MapsShortcut } from './LocationField';
import { Model3D } from './Model3D';
import { WhatsAppIcon } from './WhatsApp';
import type { Media } from '@/data/media';
import { shareUrl } from '@/data/share';
import { site } from '@/data/site';
import { buildWhatsAppLink } from '@/lib/config';

/** Putar video modal dengan suara (dibuka lewat klik, jadi browser mengizinkan).
 *  Kalau browser tetap menolak, putar tanpa suara; pengunjung bisa menyalakannya sendiri. */
function playWithSound(v: HTMLVideoElement | null) {
  if (!v) return;
  v.muted = false;
  v.volume = 1;
  v.play().catch(() => {
    v.muted = true;
    v.play().catch(() => {});
  });
}

// Pilihan pertanyaan cepat; kalimatnya masuk ke pesan WhatsApp
const QUESTIONS = {
  video: [
    ['Tanya biaya', 'Berapa kisaran biaya untuk pekerjaan seperti ini?'],
    ['Jadwal survei', 'Kapan bisa dijadwalkan survei ke lokasi saya?'],
    ['Lama pengerjaan', 'Kira-kira berapa lama pengerjaan tahap ini?'],
    ['Konsultasi proyek', 'Saya ingin konsultasi untuk proyek saya.'],
  ],
  interior: [
    ['Tanya harga', 'Boleh info kisaran harganya?'],
    ['Custom ukuran/warna', 'Apakah bisa custom ukuran dan warnanya?'],
    ['Pakai material ini', 'Saya ingin memakai material seperti ini di rumah saya.'],
    ['Konsultasi desain', 'Saya ingin konsultasi desain interior.'],
  ],
} as const;

/** Kartu katalog: gambar di atas, nama dan ringkasan di bawah */
function Kartu({ it, buka }: { it: Media; buka: () => void }) {
  return (
    <button
      type="button"
      onClick={buka}
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-bg text-left transition-colors hover:border-amber md:rounded-3xl"
    >
      <span className="relative block aspect-[4/3] w-full overflow-hidden bg-[#ebe3d7]">
        <Image
          src={it.thumb}
          alt=""
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span
          className={`absolute top-2 left-2 rounded-full px-2.5 py-1 text-[10px] font-semibold md:top-3 md:left-3 md:text-[11px] ${it.kind === 'model' ? 'bg-white/85 text-[#3a1c0b]' : 'bg-[#7a3b16] text-white'}`}
        >
          {it.kind === 'model' ? 'Ilustrasi 3D' : it.kind === 'video' ? 'Video asli' : 'Foto'}
        </span>
      </span>
      <span className="flex flex-1 flex-col p-3 md:p-5">
        <span className="text-sm leading-snug font-semibold md:text-base">{it.title}</span>
        <span className="mt-1 text-xs leading-relaxed text-muted md:text-sm">{it.text}</span>
      </span>
      <span className="sr-only">, buka detail</span>
    </button>
  );
}

/**
 * Grid thumbnail. Klik → modal gaya katalog: media besar + panah + strip thumbnail di kiri,
 * detail, spesifikasi, pilihan pertanyaan, dan pratinjau pesan WhatsApp di kanan.
 * Tiap item punya alamat sendiri (#<key>) yang bisa disalin.
 */
export function MediaGallery({
  items,
  layout,
  batas = items.length,
}: {
  items: Media[];
  layout: 'video' | 'katalog';
  /** Jumlah kartu yang tampil; sisanya tetap ada di halaman tetapi disembunyikan */
  batas?: number;
}) {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const nomor = items.findIndex((it) => it.key === openKey);
  const open = nomor < 0 ? null : nomor;
  const [q, setQ] = useState(0);
  const [note, setNote] = useState('');
  const [size, setSize] = useState('');
  const [loc, setLoc] = useState('');
  const [geo, setGeo] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');

  // Lokasi perangkat pengunjung → tautan Google Maps (hanya saat tombol ditekan)
  function lokasiSaya() {
    if (!('geolocation' in navigator)) return setGeo('error');
    setGeo('loading');
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setLoc(
          `https://maps.google.com/?q=${p.coords.latitude.toFixed(6)},${p.coords.longitude.toFixed(6)}`,
        );
        setGeo('ok');
      },
      () => setGeo('error'),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }
  const [copied, setCopied] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const m = open === null ? null : items[open];
  const jenis = m?.grup === 'interior' || m?.key.startsWith('interior-') ? 'interior' : 'video';

  // Buka langsung dari tautan bersama (#proyek-galian-pondasi)
  useEffect(() => {
    const fromHash = () => {
      const it = items.find((x) => `#${x.key}` === window.location.hash);
      if (it) setOpenKey(it.key);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [items]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
    if (open !== null) {
      history.replaceState(null, '', `#${items[open]!.key}`);
      strip.current
        ?.querySelector<HTMLElement>(`[data-i="${open}"]`)
        ?.scrollIntoView({ block: 'nearest', inline: 'center' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function show(i: number | null) {
    setOpenKey(i === null ? null : items[i]!.key);
    setQ(0);
    setNote('');
    setLoc('');
    setGeo('idle');
    setSize('');
    setCopied(false);
    if (i === null) history.replaceState(null, '', window.location.pathname);
  }
  const go = (dir: number) => open !== null && show((open + dir + items.length) % items.length);

  const questions = QUESTIONS[jenis];
  const link = m ? shareUrl(m.key) : '';
  const pesan = m
    ? [
        `Halo ${site.name}, saya tertarik dengan "${m.title}". ${questions[q]![1]}`,
        ...(size.trim()
          ? [`${jenis === 'video' ? 'Luas/ukuran proyek' : 'Perkiraan ukuran'}: ${size.trim()}`]
          : []),
        ...(note.trim() ? [`Catatan: ${note.trim()}`] : []),
        ...(loc.trim() ? [`Lokasi proyek: ${loc.trim()}`] : []),
        '',
        link,
      ].join('\n')
    : '';

  async function salin() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const grid =
    layout === 'video'
      ? 'mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5'
      : 'mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 xl:grid-cols-4';

  const input =
    'w-full min-w-0 rounded-xl border border-line bg-bg px-3.5 py-2.5 text-xs outline-none focus:border-amber';

  return (
    <>
      <ul className={grid}>
        {items.map((it, i) => (
          <li
            key={it.key}
            className={layout === 'video' ? 'aspect-[4/3]' : i < batas ? '' : 'hidden'}
            data-reveal-block
          >
            {layout === 'katalog' ? (
              <Kartu it={it} buka={() => show(i)} />
            ) : (
              <button
                type="button"
                onClick={() => show(i)}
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
                  <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#3a1c0b] shadow-lg transition-transform group-hover:scale-110">
                    <svg
                      viewBox="0 0 24 24"
                      className="ml-0.5 h-6 w-6"
                      fill="currentColor"
                      aria-hidden="true"
                    >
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
            )}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => open !== null && show(null)}
        onClick={(e) => e.target === e.currentTarget && show(null)}
        onKeyDown={(e) => {
          const tag = (e.target as HTMLElement).tagName;
          if (tag === 'INPUT' || tag === 'TEXTAREA') return;
          if (e.key === 'ArrowRight') go(1);
          if (e.key === 'ArrowLeft') go(-1);
        }}
        aria-label={m?.title}
        className="m-auto max-h-[calc(100svh-1.5rem)] w-[min(1180px,calc(100vw-1.5rem))] max-w-none overflow-y-auto rounded-3xl md:h-[min(860px,calc(100svh-1.5rem))] md:overflow-hidden bg-bg p-0 text-fg backdrop:bg-black/75 backdrop:backdrop-blur-sm"
      >
        {m && open !== null && (
          <div className="grid gap-5 p-3 sm:gap-6 sm:p-6 md:h-full md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-8">
            {/* HP: tombol tutup selalu terlihat walau isi modal digulir */}
            <button
              type="button"
              onClick={() => show(null)}
              className="fixed top-5 right-5 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#2b1d14] shadow-lg md:hidden"
            >
              <span className="sr-only">Tutup</span>
              <svg
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M3 3l10 10M13 3L3 13" strokeLinecap="round" />
              </svg>
            </button>
            {/* Kiri: media + panah + strip thumbnail */}
            <div className="min-w-0 md:flex md:h-full md:min-h-0 md:flex-col">
              <div className="relative overflow-hidden rounded-2xl bg-black md:min-h-0 md:flex-1">
                {m.kind === 'video' ? (
                  <video
                    key={m.src}
                    src={m.src}
                    poster={m.thumb}
                    ref={playWithSound}
                    loop
                    playsInline
                    controls
                    className="h-[42svh] max-h-[460px] w-full object-contain sm:h-auto sm:max-h-none sm:aspect-square md:h-full md:aspect-auto"
                  />
                ) : m.kind === 'model' ? (
                  <Model3D nama={m.src} thumb={m.thumb} judul={m.title} />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={m.src}
                    src={m.src}
                    alt={m.title}
                    className="max-h-[42svh] w-full object-contain sm:max-h-none sm:aspect-square sm:object-cover md:h-full md:aspect-auto"
                  />
                )}
                {[
                  { d: -1, label: 'Sebelumnya', cls: 'left-3', path: 'M10 3L5 8l5 5' },
                  { d: 1, label: 'Berikutnya', cls: 'right-3', path: 'M6 3l5 5-5 5' },
                ].map((b) => (
                  <button
                    key={b.d}
                    type="button"
                    onClick={() => go(b.d)}
                    className={`absolute top-1/2 ${b.cls} flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#3a1c0b] shadow-md hover:bg-white sm:h-10 sm:w-10`}
                  >
                    <span className="sr-only">{b.label}</span>
                    <svg
                      viewBox="0 0 16 16"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d={b.path} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                ))}
                <span className="absolute right-3 bottom-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] text-white">
                  {open + 1} / {items.length}
                </span>
              </div>
              <div
                ref={strip}
                className="mt-3 flex shrink-0 snap-x gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]"
                aria-label="Pilih item lain"
              >
                {items.map((it, i) => (
                  <button
                    key={it.key}
                    data-i={i}
                    type="button"
                    onClick={() => show(i)}
                    aria-current={i === open}
                    className="relative h-12 w-12 shrink-0 snap-start overflow-hidden rounded-xl border-2 border-transparent opacity-70 transition hover:opacity-100 aria-[current=true]:border-amber aria-[current=true]:opacity-100 sm:h-16 sm:w-16 md:h-[4.5rem] md:w-[4.5rem]"
                  >
                    <Image src={it.thumb} alt="" fill sizes="72px" className="object-cover" />
                    <span className="sr-only">{it.title}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Kanan: detail + spesifikasi + pertanyaan + pratinjau WA */}
            <div className="flex min-w-0 flex-col md:h-full md:overflow-y-auto md:pr-2">
              <div className="flex items-start justify-between gap-4">
                <p className="pt-1 text-[11px] font-semibold tracking-[0.22em] text-amber uppercase">
                  {m.tag}
                </p>
                <button
                  type="button"
                  onClick={() => show(null)}
                  className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line hover:border-fg md:flex"
                >
                  <span className="sr-only">Tutup</span>
                  <svg
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    <path d="M3 3l10 10M13 3L3 13" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
              <h3 className="mt-1 font-serif text-2xl leading-tight sm:text-3xl md:-mt-1 md:text-[2.1rem]">
                {m.title}
              </h3>
              <p className="mt-2 text-sm text-amber">Konsultasi gratis via WhatsApp</p>
              <div className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                {m.desc.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              {m.spec && (
                <div className="mt-5">
                  <h4 className="font-serif text-xl">
                    {jenis === 'video' ? 'Detail Pekerjaan' : 'Spesifikasi'}
                  </h4>
                  <dl className="mt-2 border-t border-line text-sm">
                    {m.spec.map(([k, v]) => (
                      <div
                        key={k}
                        className="grid grid-cols-[6rem_1fr] gap-3 sm:grid-cols-[7.5rem_1fr] border-b border-line py-2.5"
                      >
                        <dt className="text-muted">{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              <div className="mt-5 rounded-2xl border border-line p-4">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-muted uppercase">
                  Mau tanya apa?
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {questions.map(([label], i) => (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={q === i}
                      onClick={() => setQ(i)}
                      className="rounded-full border border-line px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-amber aria-pressed:border-amber aria-pressed:bg-amber aria-pressed:text-accent-fg"
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div className={`mt-3 grid gap-2 ${jenis === 'interior' ? 'sm:grid-cols-2' : ''}`}>
                  <input
                    className={input}
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    placeholder={
                      jenis === 'video' ? 'Luas proyek (opsional)' : 'Perkiraan ukuran (opsional)'
                    }
                    maxLength={60}
                    aria-label="Ukuran (opsional)"
                  />
                  {jenis === 'interior' && (
                    <input
                      className={input}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Catatan, mis. warna (opsional)"
                      maxLength={160}
                      aria-label="Catatan (opsional)"
                    />
                  )}
                </div>
                {jenis === 'video' && (
                  <div className="mt-2">
                    <div className="flex gap-2">
                      <input
                        className={input}
                        value={loc}
                        onChange={(e) => setLoc(e.target.value)}
                        placeholder="Lokasi atau tempel link Google Maps"
                        maxLength={300}
                        aria-label="Lokasi proyek atau link Google Maps (opsional)"
                      />
                      <button
                        type="button"
                        onClick={lokasiSaya}
                        className="flex shrink-0 items-center gap-1.5 rounded-xl bg-amber px-3 text-xs font-semibold text-accent-fg hover:opacity-90"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="h-3.5 w-3.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                          <circle cx="12" cy="9.5" r="2.5" />
                        </svg>
                        {geo === 'loading' ? 'Mencari…' : 'Lokasi saya'}
                      </button>
                    </div>
                    <p className="mt-1.5 text-[11px] text-muted" aria-live="polite">
                      {geo === 'error'
                        ? 'Lokasi tidak bisa diambil. Izinkan akses lokasi, atau tempel link dari Google Maps.'
                        : geo === 'ok'
                          ? 'Titik lokasi Anda ditambahkan (Google Maps).'
                          : 'Di Google Maps: tekan lokasi → Bagikan → Salin link, lalu tempel di sini.'}
                    </p>
                    <MapsShortcut query={loc} className="mt-2" />
                  </div>
                )}

                {/* Pratinjau gaya WhatsApp, lengkap dengan gambar */}
                <div className="mt-4 overflow-hidden rounded-xl border border-line">
                  <div className="flex items-center gap-2 bg-[#075e54] px-3 py-2 text-white">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f3e6c8] text-[10px] font-bold text-[#3a1c0b]">
                      EC
                    </span>
                    <p className="text-xs">
                      <span className="font-semibold">{site.name}</span>
                      <span className="text-white/70"> · pratinjau pesan</span>
                    </p>
                  </div>
                  <div className="bg-[#efeae2] p-3 dark:bg-[#0b141a]">
                    <div className="ml-auto max-w-[92%] overflow-hidden rounded-lg rounded-tr-none bg-[#d9fdd3] text-neutral-900 shadow-sm dark:bg-[#005c4b] dark:text-white">
                      <div className="m-1 flex gap-2 overflow-hidden rounded-md bg-black/5 dark:bg-black/20">
                        <span className="relative h-16 w-16 shrink-0">
                          <Image src={m.thumb} alt="" fill sizes="64px" className="object-cover" />
                          {m.kind === 'video' && (
                            <span className="absolute inset-0 m-auto flex h-6 w-6 items-center justify-center rounded-full bg-black/55 text-white">
                              <svg
                                viewBox="0 0 24 24"
                                className="ml-0.5 h-3 w-3"
                                fill="currentColor"
                                aria-hidden="true"
                              >
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </span>
                          )}
                        </span>
                        <span className="min-w-0 py-1.5 pr-2 text-[11px] leading-snug">
                          <span className="block truncate font-semibold">{m.title}</span>
                          <span className="line-clamp-2 block opacity-70">{m.text}</span>
                          <span className="block truncate opacity-50">
                            {site.url.replace(/^https?:\/\//, '')}
                          </span>
                        </span>
                      </div>
                      <p className="px-2.5 pt-1 pb-0.5 text-[12px] leading-relaxed break-words whitespace-pre-line">
                        {pesan}
                      </p>
                      <p className="px-2.5 pb-1.5 text-right text-[10px] opacity-60">✓✓</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-[1.4fr_1fr]">
                <a
                  href={buildWhatsAppLink(pesan)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-amber px-5 py-3 text-sm font-semibold text-accent-fg hover:opacity-90"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Kirim via WhatsApp
                  <span className="sr-only"> (tab baru)</span>
                </a>
                <button
                  type="button"
                  onClick={salin}
                  className="rounded-full border border-line px-5 py-3 text-sm font-medium hover:border-fg"
                >
                  {copied ? 'Link tersalin ✓' : 'Salin Link'}
                </button>
              </div>
              <InstagramLink src={m.thumb} className="mt-2" />
              <p className="mt-3 text-[11px] leading-relaxed text-muted">
                Pesan dikirim dari WhatsApp Anda sendiri. Survei, desain, dan RAB dibicarakan
                setelah konsultasi.
              </p>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
