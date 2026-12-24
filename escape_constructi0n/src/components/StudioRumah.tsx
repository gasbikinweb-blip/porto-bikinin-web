'use client';

import { useEffect, useRef, useState } from 'react';
import { WhatsAppIcon } from './WhatsApp';
import { site } from '@/data/site';
import { buildWhatsAppLink } from '@/lib/config';
import {
  awal,
  barisHitungan,
  batas,
  dariKode,
  hitung,
  keKode,
  pilihanAtap,
  tahapan,
  type Rumah,
} from '@/lib/rumah';
import type { Label, RumahTahap } from '@/lib/rumah3d';

const pil =
  'flex-1 rounded-full px-2 py-2 text-sm whitespace-nowrap font-medium transition-colors aria-pressed:bg-amber aria-pressed:text-accent-fg';

/** Beranda: rumah 3D yang dibangun tahap demi tahap. Ukurannya bisa diubah, hasilnya dikirim ke WhatsApp. */
export function StudioRumah() {
  const wadah = useRef<HTMLDivElement>(null);
  const bilah = useRef<HTMLDivElement>(null);
  const kiri = useRef<HTMLDivElement>(null);
  const titik = useRef<Record<string, HTMLAnchorElement | null>>({});
  const rumah3d = useRef<RumahTahap | null>(null);
  const seret = useRef<{ x: number; y: number } | null>(null);
  const [r, setR] = useState<Rumah>(awal);
  const kini = useRef(r);
  const [maju, setMaju] = useState(0);
  const [label, setLabel] = useState<Label[]>([]);
  const [status, setStatus] = useState<'muat' | 'siap' | 'gagal'>('muat');
  const [tersalin, setTersalin] = useState(false);

  function ubah(baru: Rumah) {
    kini.current = baru;
    setR(baru);
    setTersalin(false);
    const s = rumah3d.current;
    if (!s) return;
    s.bangun(baru);
    setLabel(s.label);
  }

  useEffect(() => {
    const el = wadah.current!;
    let batal = false;
    const bersihkan: (() => void)[] = [];
    const dariHash = () => {
      const h = dariKode(window.location.hash.replace('#rumah=', ''));
      if (h) ubah(h);
    };
    dariHash();
    window.addEventListener('hashchange', dariHash);
    bersihkan.push(() => window.removeEventListener('hashchange', dariHash));

    import('@/lib/rumah3d')
      .then(({ RumahTahap }) => {
        if (batal) return;
        const kanvas = document.createElement('canvas');
        kanvas.className = 'absolute inset-0 h-full w-full';
        // Tempelkan keterangan ke titiknya setiap kali gambar diperbarui
        const tempel = () => {
          const s = rumah3d.current;
          if (!s) return;
          for (const l of s.label) {
            const a = titik.current[l.key];
            if (!a) continue;
            const { x, y } = s.layar(l.di);
            a.style.transform = `translate(${x}px, ${y}px)`;
            const tampak =
              Math.ceil(s.posisi) === l.tahap && s.posisi > l.tahap - 0.25 && s.terlihat(...l.arah);
            a.style.opacity = tampak ? '1' : '0';
            a.style.visibility = tampak ? 'visible' : 'hidden';
          }
        };
        const s = (rumah3d.current = new RumahTahap(kanvas, tempel, setMaju));
        el.prepend(kanvas);
        const gelap = () => s.malam(document.documentElement.dataset.theme === 'dark');
        gelap();
        const tema = new MutationObserver(gelap);
        tema.observe(document.documentElement, { attributeFilter: ['data-theme'] });
        s.bangun(kini.current);
        setLabel(s.label);
        const ukur = () => {
          const lebar = window.matchMedia('(min-width: 1024px)').matches;
          s.ukuran(el.clientWidth, el.clientHeight, {
            atas: lebar ? 20 : 0,
            bawah: bilah.current!.offsetHeight + (lebar ? 30 : 8),
            kiri: lebar ? kiri.current!.getBoundingClientRect().right : 0,
          });
        };
        ukur();
        const ro = new ResizeObserver(ukur);
        ro.observe(el);
        bersihkan.push(() => {
          tema.disconnect();
          ro.disconnect();
          s.buang();
          rumah3d.current = null;
          kanvas.remove();
        });
        setStatus('siap');
        s.keTahap(tahapan.length, true);
        if (s.posisi === tahapan.length) setMaju(tahapan.length);
      })
      .catch(() => !batal && setStatus('gagal'));
    return () => {
      batal = true;
      bersihkan.forEach((f) => f());
    };
  }, []);

  const tahap = Math.min(tahapan.length - 1, Math.max(0, Math.ceil(maju) - 1));
  const link = `${site.url}/#rumah=${keKode(r)}`;
  const atap = pilihanAtap.find((a) => a.id === r.atap)!.label.toLowerCase();
  const pesan = [
    `Halo ${site.name}, saya mencoba rancangan rumah di website:`,
    `Ukuran ${r.p} x ${r.l} m, ${r.lantai} lantai, atap ${atap}, luas lantai sekitar ${hitung(r).luas} m².`,
    'Boleh dibantu hitung RAB-nya?',
    '',
    link,
  ].join('\n');

  async function salin() {
    try {
      await navigator.clipboard.writeText(link);
      setTersalin(true);
    } catch {
      setTersalin(false);
    }
  }

  return (
    <section
      id="rancang"
      className="relative flex scroll-mt-20 flex-col bg-[#e9dfd0] lg:min-h-[max(560px,calc(100svh-5rem))] dark:bg-[#2a2220]"
    >
      <div
        ref={wadah}
        tabIndex={0}
        role="group"
        aria-label="Rumah 3D. Seret atau pakai tombol panah untuk memutar."
        className="relative order-2 h-[56svh] min-h-[380px] cursor-grab touch-pan-y overflow-hidden active:cursor-grabbing lg:absolute lg:inset-0 lg:h-auto"
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest('a, button, input')) return;
          seret.current = { x: e.clientX, y: e.clientY };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const s = seret.current;
          if (!s) return;
          rumah3d.current?.putar((s.x - e.clientX) * 0.008, (e.clientY - s.y) * 0.005);
          seret.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={() => (seret.current = null)}
        onPointerCancel={() => (seret.current = null)}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
          const g = {
            ArrowLeft: [-0.25, 0],
            ArrowRight: [0.25, 0],
            ArrowUp: [0, 0.12],
            ArrowDown: [0, -0.12],
          }[e.key];
          if (!g) return;
          e.preventDefault();
          rumah3d.current?.putar(g[0]!, g[1]);
        }}
      >
        {status === 'gagal' && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/images/rumah.webp"
            alt="Ilustrasi rumah dua lantai dengan atap limasan"
            className="absolute inset-0 h-full w-full object-contain lg:left-auto lg:w-2/3"
          />
        )}
        {label.map((l) => (
          <a
            key={l.key}
            ref={(a) => {
              titik.current[l.key] = a;
            }}
            href={`/pekerjaan/#${l.key}`}
            draggable={false}
            style={{ opacity: 0, visibility: 'hidden' }}
            className="group absolute top-0 left-0 z-10 transition-opacity duration-300"
          >
            <span className="absolute top-0 left-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#7a3b16]" />
            <span className="absolute bottom-3 left-0 -translate-x-1/2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-[#3a1c0b] shadow-md group-hover:bg-[#7a3b16] group-hover:text-white">
              {l.teks}
            </span>
          </a>
        ))}
      </div>

      {/* Tahap pembangunan */}
      <div
        ref={bilah}
        className={`order-3 -mt-[7.25rem] px-5 pb-10 lg:absolute lg:right-28 lg:bottom-6 lg:mt-0 lg:w-[min(560px,calc(100vw-37rem))] lg:p-0 xl:right-[max(7rem,calc((100vw-80rem)/2+2.5rem))] ${status === 'gagal' ? 'hidden' : ''}`}
      >
        <div className="relative z-10 rounded-2xl bg-bg/95 px-4 pt-3 pb-2 shadow-lg">
          <input
            type="range"
            min={0}
            max={tahapan.length}
            step={0.01}
            value={maju}
            onChange={(e) => {
              const n = Number(e.target.value);
              setMaju(n);
              rumah3d.current?.geser(n);
            }}
            aria-label="Tahap pembangunan"
            aria-valuetext={tahapan[tahap]!.judul}
            className="block h-6 w-full cursor-pointer accent-amber"
          />
          <div className="mt-1 grid grid-cols-5">
            {tahapan.map((t, i) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={tahap === i}
                onClick={() => rumah3d.current?.keTahap(i + 1)}
                className="rounded-lg py-2 text-[11px] font-medium text-muted transition-colors hover:text-fg aria-pressed:font-bold aria-pressed:text-amber sm:text-sm"
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={kiri}
        className="contents lg:pointer-events-none lg:relative lg:z-10 lg:order-1 lg:my-auto lg:ml-10 lg:flex lg:w-[25rem] lg:flex-col lg:py-4 xl:ml-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]"
      >
        <div className="order-1 px-5 pt-8 pb-2 lg:p-0">
          <p className="text-sm font-semibold text-amber">
            Kontraktor &amp; perencana bangunan di Bali
          </p>
          <h1 className="mt-2 text-[2rem] leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl lg:text-[2.35rem]">
            Geser, lihat rumahnya dibangun.
          </h1>
        </div>

        <div className="order-4 px-5 pb-10 lg:pointer-events-auto lg:mt-4 lg:p-0">
          <div className="rounded-3xl bg-bg p-5 shadow-lg lg:p-4">
            <div className="grid grid-cols-2 gap-5">
              {(
                [
                  ['p', 'Lebar depan'],
                  ['l', 'Panjang ke belakang'],
                ] as const
              ).map(([k, nama]) => (
                <label key={k} className="block text-xs text-muted">
                  {nama}
                  <span className="block text-xl font-bold text-fg">{r[k]} m</span>
                  <input
                    type="range"
                    min={batas[k][0]}
                    max={batas[k][1]}
                    value={r[k]}
                    onChange={(e) => ubah({ ...kini.current, [k]: Number(e.target.value) })}
                    className="mt-1 block h-6 w-full cursor-pointer accent-amber"
                  />
                </label>
              ))}
            </div>
            <div
              className="mt-3 flex rounded-full bg-surface p-1"
              role="group"
              aria-label="Jumlah lantai"
            >
              {([1, 2] as const).map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={r.lantai === n}
                  onClick={() => ubah({ ...kini.current, lantai: n })}
                  className={pil}
                >
                  {n} lantai
                </button>
              ))}
            </div>
            <div
              className="mt-2 flex rounded-full bg-surface p-1"
              role="group"
              aria-label="Bentuk atap"
            >
              {pilihanAtap.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={r.atap === a.id}
                  onClick={() => ubah({ ...kini.current, atap: a.id })}
                  className={pil}
                >
                  {a.label}
                </button>
              ))}
            </div>
            <dl className="mt-4 text-sm lg:mt-3 lg:grid lg:grid-cols-2 lg:gap-x-5 lg:text-[13px]">
              {barisHitungan(r).map(([k, v]) => (
                <div
                  key={k}
                  className="flex justify-between gap-2 border-b border-line py-1.5 lg:first:col-span-2"
                >
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-semibold tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Hitungan kasar dari gambar ini. RAB sebenarnya disusun setelah survei.
            </p>
            <div className="mt-4 flex gap-2 lg:mt-3">
              <a
                href={buildWhatsAppLink(pesan)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-amber px-4 py-3 text-sm font-semibold text-accent-fg hover:opacity-90"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Minta RAB-nya
                <span className="sr-only"> lewat WhatsApp (tab baru)</span>
              </a>
              <button
                type="button"
                onClick={salin}
                className="rounded-full border border-line px-4 py-3 text-sm font-medium hover:border-fg"
              >
                {tersalin ? 'Tersalin ✓' : 'Salin link'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
