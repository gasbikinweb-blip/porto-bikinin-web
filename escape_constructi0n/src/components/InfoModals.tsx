'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { InstagramLink } from './InstagramLink';
import { WhatsAppIcon } from './WhatsApp';
import { edukasi, services, steps } from '@/data/content';
import { keys, shareUrl } from '@/data/share';
import { site } from '@/data/site';
import { buildWhatsAppLink } from '@/lib/config';

/* ---------- Bagian bersama ---------- */

/** Buka modal otomatis bila alamat berisi #<key> (dari link WhatsApp /lihat/<key>/) */
function useOpenFromHash(keysList: string[], open: (i: number) => void) {
  useEffect(() => {
    const fromHash = () => {
      const i = keysList.indexOf(window.location.hash.slice(1));
      if (i >= 0) open(i);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** <dialog> modal: dibuka/ditutup lewat `open`, tutup dengan Esc atau klik latar */
function Modal({
  open,
  onClose,
  label,
  onKey,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  onKey?: (key: string) => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => {
        const tag = (e.target as HTMLElement).tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') onKey?.(e.key);
      }}
      aria-label={label}
      className="m-auto max-h-[calc(100svh-1.5rem)] w-[min(1080px,calc(100vw-1.5rem))] max-w-none overflow-y-auto rounded-3xl bg-bg p-0 text-fg backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      {open && (
        <>
          {/* HP: tombol tutup selalu terlihat walau isi modal digulir */}
          <button
            type="button"
            onClick={onClose}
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
          {children}
        </>
      )}
    </dialog>
  );
}

export function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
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
  );
}

/** Kotak "Mau tanya apa?" + catatan + pratinjau pesan WhatsApp + tombol kirim */
function WaAsk({
  questions,
  intro,
  thumb,
  cardTitle,
  cardText,
  link,
}: {
  questions: readonly (readonly [string, string])[];
  /** Kalimat pembuka pesan, mis. 'Halo ..., saya membaca "X".' */
  intro: string;
  thumb?: string;
  cardTitle: string;
  cardText: string;
  /** Link halaman item (/lihat/...): WhatsApp menampilkannya sebagai kartu bergambar */
  link: string;
}) {
  const [q, setQ] = useState(0);
  const [note, setNote] = useState('');
  const pesan = [
    `${intro} ${questions[q]?.[1] ?? ''}`,
    ...(note.trim() ? [`Catatan: ${note.trim()}`] : []),
    '',
    link,
  ].join('\n');
  return (
    <>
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
        <input
          className="mt-3 w-full rounded-xl border border-line bg-bg px-3.5 py-2.5 text-xs outline-none focus:border-amber"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Catatan, mis. lokasi atau luas tanah (opsional)"
          maxLength={160}
          aria-label="Catatan (opsional)"
        />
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
                {thumb ? (
                  <span className="relative h-16 w-16 shrink-0">
                    <Image src={thumb} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                ) : (
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center bg-[#3a1c0b] text-lg font-bold text-[#f3e6c8]">
                    EC
                  </span>
                )}
                <span className="min-w-0 py-1.5 pr-2 text-[11px] leading-snug">
                  <span className="block truncate font-semibold">{cardTitle}</span>
                  <span className="line-clamp-2 block opacity-70">{cardText}</span>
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
      <a
        href={buildWhatsAppLink(pesan)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex items-center justify-center gap-2 rounded-full bg-amber px-5 py-3 text-sm font-semibold text-accent-fg hover:opacity-90"
      >
        <WhatsAppIcon className="h-4 w-4" />
        Kirim via WhatsApp
        <span className="sr-only"> (tab baru)</span>
      </a>
    </>
  );
}

function NavButtons({ go, n, total }: { go: (d: number) => void; n: number; total: number }) {
  return (
    <div className="mt-6 flex items-center justify-between gap-3 text-sm">
      <button
        type="button"
        onClick={() => go(-1)}
        className="rounded-full border border-line px-4 py-2 hover:border-fg"
      >
        ← Sebelumnya
      </button>
      <span className="text-muted">
        {n} / {total}
      </span>
      <button
        type="button"
        onClick={() => go(1)}
        className="rounded-full border border-line px-4 py-2 hover:border-fg"
      >
        Berikutnya →
      </button>
    </div>
  );
}

/* ---------- Cara Kerja ---------- */

// Ikon tiap langkah: konsultasi, survei lokasi, desain & RAB, pelaksanaan, serah terima
const STEP_ICONS = [
  'M4 5h16v11H8l-4 4V5zM8 9h8M8 12h5',
  'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  'M4 20l4-1 11-11-3-3L5 16l-1 4zM14 6l3 3M4 4h6M4 8h3',
  'M3 21h18M5 21V10h5v11M14 21V5h5v16M7 13h1M7 16h1M16 8h1M16 11h1M16 14h1',
  'M7 11l3 3 7-7M5 21h14a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1z',
];

function StepIcon({ i, className = '' }: { i: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <path d={STEP_ICONS[i] ?? STEP_ICONS[0]} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const STEP_QUESTIONS = [
  ['Mulai konsultasi', 'Saya ingin mulai konsultasi untuk rencana bangunan saya.'],
  ['Jadwalkan survei', 'Kapan bisa dijadwalkan survei lokasi?'],
  ['Minta RAB', 'Saya ingin dibuatkan estimasi biaya (RAB).'],
  ['Tanya tahap ini', 'Saya ingin tahu lebih lanjut tentang tahap ini.'],
] as const;

export function StepsList() {
  const [open, setOpen] = useState<number | null>(null);
  useOpenFromHash(
    steps.map((x) => keys.langkah(x.title)),
    (i) => setOpen(i),
  );
  const s = open === null ? null : steps[open];
  const go = (d: number) =>
    setOpen((i) => (i === null ? i : (i + d + steps.length) % steps.length));
  return (
    <>
      <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((st, i) => (
          <li key={st.title} data-reveal-block>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group flex h-full w-full flex-col rounded-2xl border border-white/15 p-5 text-left transition-colors hover:border-white/50 hover:bg-white/5"
            >
              <span className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white transition-colors group-hover:bg-white group-hover:text-[#2b1d14]">
                  <StepIcon i={i} className="h-6 w-6" />
                </span>
                <span className="font-serif text-3xl text-white/40">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </span>
              <span className="mt-3 font-semibold">{st.title}</span>
              <span className="mt-2 flex-1 text-sm leading-relaxed text-white/70">{st.text}</span>
              <span className="mt-4 text-xs font-semibold text-white underline-offset-4 group-hover:underline">
                Lihat detail &amp; konsultasi →
              </span>
            </button>
          </li>
        ))}
      </ol>
      <Modal
        open={s !== null}
        onClose={() => setOpen(null)}
        label={s?.title ?? ''}
        onKey={(k) => (k === 'ArrowRight' ? go(1) : k === 'ArrowLeft' && go(-1))}
      >
        {s && open !== null && (
          <div className="grid gap-6 p-4 pt-16 sm:p-7 md:grid-cols-2 md:gap-10">
            <div>
              <div className="flex items-start justify-between gap-4">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-amber uppercase">
                  Langkah {open + 1} dari {steps.length}
                </p>
              </div>
              <div className="mt-3 flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber text-accent-fg">
                  <StepIcon i={open} className="h-7 w-7" />
                </span>
                <h3 className="font-serif text-3xl md:text-4xl">{s.title}</h3>
              </div>
              <p className="mt-4 leading-relaxed text-muted">{s.detail}</p>
              <ul className="mt-5 space-y-2.5 text-sm">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                    {p}
                  </li>
                ))}
              </ul>
              {/* Garis waktu kecil semua langkah */}
              <ol className="mt-8 flex flex-wrap gap-2">
                {steps.map((x, i) => (
                  <li key={x.title}>
                    <button
                      type="button"
                      onClick={() => setOpen(i)}
                      aria-current={i === open}
                      className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs hover:border-amber aria-[current=true]:border-amber aria-[current=true]:bg-amber aria-[current=true]:text-accent-fg"
                    >
                      <StepIcon i={i} className="h-3.5 w-3.5" />
                      {x.title}
                    </button>
                  </li>
                ))}
              </ol>
              <NavButtons go={go} n={open + 1} total={steps.length} />
            </div>
            <div className="min-w-0">
              <div className="hidden justify-end md:flex">
                <CloseButton onClick={() => setOpen(null)} />
              </div>
              <WaAsk
                key={s.title}
                questions={STEP_QUESTIONS}
                intro={`Halo ${site.name}, saya melihat tahap "${s.title}" di website.`}
                cardTitle={`Langkah ${open + 1}: ${s.title}`}
                cardText={s.text}
                link={shareUrl(keys.langkah(s.title))}
              />
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}

/* ---------- Edukasi ---------- */

const EDU_QUESTIONS = [
  ['Tanya materi ini', 'Saya ingin bertanya lebih lanjut tentang materi ini.'],
  ['Terapkan di proyek', 'Saya ingin menerapkan hal ini di proyek saya.'],
  ['Konsultasi', 'Saya ingin konsultasi soal rencana bangunan saya.'],
] as const;

export function EduGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const [slide, setSlide] = useState(0);
  useOpenFromHash(
    edukasi.map((x) => keys.edukasi(x.title)),
    (i) => {
      setOpen(i);
      setSlide(0);
    },
  );
  const strip = useRef<HTMLDivElement>(null);
  const e = open === null ? null : edukasi[open];
  const total = e?.slides.length ?? 0;
  const go = (d: number) => setSlide((i) => (i + d + total) % total);

  useEffect(() => {
    strip.current
      ?.querySelector<HTMLElement>(`[data-i="${slide}"]`)
      ?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [slide]);

  return (
    <>
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {edukasi.map((x, i) => (
          <li key={x.title} data-reveal-block>
            <button
              type="button"
              onClick={() => {
                setOpen(i);
                setSlide(0);
              }}
              className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-line bg-bg text-left shadow-sm transition-shadow hover:shadow-lg"
            >
              <span className="relative block aspect-[4/3] overflow-hidden bg-surface">
                <Image
                  src={x.slides[0]!}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-black/60 px-3 py-1 text-[11px] font-medium text-white">
                  {x.slides.length} slide
                </span>
              </span>
              <span className="flex flex-1 flex-col p-5">
                <span className="text-lg font-semibold">{x.title}</span>
                <span className="mt-1 flex-1 text-sm text-muted">{x.text}</span>
                <span className="mt-4 text-xs font-semibold text-amber group-hover:underline">
                  Baca materi →
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Modal
        open={e !== null}
        onClose={() => setOpen(null)}
        label={e?.title ?? ''}
        onKey={(k) => (k === 'ArrowRight' ? go(1) : k === 'ArrowLeft' && go(-1))}
      >
        {e && (
          <div className="grid gap-6 p-3 sm:p-6 md:h-[min(820px,calc(100svh-1.5rem))] md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:gap-8">
            <div className="min-w-0 md:flex md:h-full md:min-h-0 md:flex-col">
              <div className="relative flex items-center justify-center overflow-hidden rounded-2xl bg-surface md:min-h-0 md:flex-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={e.slides[slide]}
                  alt={`${e.title}, slide ${slide + 1}`}
                  className="max-h-[42svh] w-full object-contain sm:max-h-[70svh] md:h-full md:max-h-none"
                />
                {[
                  { d: -1, label: 'Slide sebelumnya', cls: 'left-3', path: 'M10 3L5 8l5 5' },
                  { d: 1, label: 'Slide berikutnya', cls: 'right-3', path: 'M6 3l5 5-5 5' },
                ].map((b) => (
                  <button
                    key={b.d}
                    type="button"
                    onClick={() => go(b.d)}
                    className={`absolute top-1/2 ${b.cls} flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 sm:h-10 sm:w-10 text-[#3a1c0b] shadow-md hover:bg-white`}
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
                  {slide + 1} / {total}
                </span>
              </div>
              <div
                ref={strip}
                className="mt-3 flex shrink-0 gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]"
              >
                {e.slides.map((src, i) => (
                  <button
                    key={src}
                    data-i={i}
                    type="button"
                    onClick={() => setSlide(i)}
                    aria-current={i === slide}
                    className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 border-transparent opacity-70 hover:opacity-100 aria-[current=true]:border-amber aria-[current=true]:opacity-100"
                  >
                    <Image src={src} alt="" fill sizes="64px" className="object-cover" />
                    <span className="sr-only">Slide {i + 1}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="min-w-0 md:h-full md:overflow-y-auto md:pr-2">
              <div className="flex items-start justify-between gap-4">
                <p className="pt-1 text-[11px] font-semibold tracking-[0.22em] text-amber uppercase">
                  Edukasi Konstruksi
                </p>
                <CloseButton onClick={() => setOpen(null)} />
              </div>
              <h3 className="mt-1 font-serif text-2xl sm:text-3xl md:-mt-1">{e.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{e.text}</p>
              <p className="mt-3 text-xs text-muted">
                Geser dengan panah atau tombol ← → di keyboard. Materi dari akun edukasi kami
                @escape_civil.
              </p>
              <InstagramLink src={e.slides[0]!} className="mt-4" />
              <WaAsk
                key={e.title}
                questions={EDU_QUESTIONS}
                intro={`Halo ${site.name}, saya membaca materi "${e.title}" di website.`}
                thumb={e.slides[0]}
                cardTitle={e.title}
                cardText={e.text}
                link={shareUrl(keys.edukasi(e.title))}
              />
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}

/* ---------- Layanan ---------- */

const SERVICE_QUESTIONS = [
  ['Tanya biaya', 'Berapa kisaran biaya untuk layanan ini?'],
  ['Cara kerjanya', 'Bagaimana alur dan lama pengerjaannya?'],
  ['Jadwalkan survei', 'Kapan bisa dijadwalkan survei ke lokasi saya?'],
  ['Konsultasi proyek', 'Saya ingin konsultasi untuk proyek saya.'],
] as const;

export function ServicesList() {
  const [open, setOpen] = useState<number | null>(null);
  useOpenFromHash(
    services.map((x) => keys.layanan(x.title)),
    (i) => setOpen(i),
  );
  const sv = open === null ? null : services[open];
  const go = (d: number) =>
    setOpen((i) => (i === null ? i : (i + d + services.length) % services.length));
  return (
    <>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((x, i) => (
          <li key={x.title} data-reveal-block>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-line bg-bg text-left shadow-sm transition-shadow hover:shadow-lg"
            >
              <span className="relative block aspect-[16/10] overflow-hidden">
                <Image
                  src={x.img}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-sm font-bold text-[#2b1d14]">
                  {i + 1}
                </span>
              </span>
              <span className="flex flex-1 flex-col p-6">
                <span className="text-lg font-semibold">{x.title}</span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-muted">{x.text}</span>
                <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-surface px-4 py-2 text-xs font-semibold transition-colors group-hover:bg-amber group-hover:text-accent-fg">
                  Lihat detail &amp; tanya →
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Modal
        open={sv !== null}
        onClose={() => setOpen(null)}
        label={sv?.title ?? ''}
        onKey={(k) => (k === 'ArrowRight' ? go(1) : k === 'ArrowLeft' && go(-1))}
      >
        {sv && open !== null && (
          <div className="grid gap-6 p-3 sm:p-6 md:h-[min(820px,calc(100svh-1.5rem))] md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-8">
            <div className="min-w-0 md:flex md:h-full md:min-h-0 md:flex-col">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface md:aspect-auto md:min-h-0 md:flex-1">
                <Image
                  src={sv.img}
                  alt={sv.title}
                  fill
                  sizes="(min-width: 768px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex shrink-0 gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]">
                {services.map((x, i) => (
                  <button
                    key={x.title}
                    type="button"
                    onClick={() => setOpen(i)}
                    aria-current={i === open}
                    className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border-2 border-transparent opacity-70 hover:opacity-100 aria-[current=true]:border-amber aria-[current=true]:opacity-100"
                  >
                    <Image src={x.img} alt="" fill sizes="80px" className="object-cover" />
                    <span className="sr-only">{x.title}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="min-w-0 md:h-full md:overflow-y-auto md:pr-2">
              <div className="flex items-start justify-between gap-4">
                <p className="pt-1 text-[11px] font-semibold tracking-[0.22em] text-amber uppercase">
                  Layanan {open + 1} dari {services.length}
                </p>
                <CloseButton onClick={() => setOpen(null)} />
              </div>
              <h3 className="mt-1 font-serif text-2xl sm:text-3xl md:-mt-1">{sv.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{sv.detail}</p>
              <h4 className="mt-5 font-serif text-xl">Cakupan Pekerjaan</h4>
              <ul className="mt-2 border-t border-line text-sm">
                {sv.includes.map((x) => (
                  <li key={x} className="flex items-center gap-3 border-b border-line py-2.5">
                    <svg
                      viewBox="0 0 16 16"
                      className="h-4 w-4 shrink-0 text-amber"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M3 8.5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {x}
                  </li>
                ))}
              </ul>
              <WaAsk
                key={sv.title}
                questions={SERVICE_QUESTIONS}
                intro={`Halo ${site.name}, saya tertarik dengan layanan "${sv.title}".`}
                thumb={sv.img}
                cardTitle={sv.title}
                cardText={sv.text}
                link={shareUrl(keys.layanan(sv.title))}
              />
              <NavButtons go={go} n={open + 1} total={services.length} />
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
