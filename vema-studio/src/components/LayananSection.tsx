'use client';

// Layanan: daftar editorial bernomor dengan foto. Klik = modal contoh karya + tanya WA dengan pratinjau.
import Image from 'next/image';
import { useState } from 'react';
import { DetailModal } from './DetailModal';
import { WaComposer } from './WaComposer';
import { karya, services } from '@/data/vema';

type Svc = (typeof services)[number];

const topics = [
  { id: 'biaya', label: 'Estimasi biaya', ask: 'Boleh info estimasi biayanya?' },
  { id: 'proses', label: 'Alur kerjanya', ask: 'Bagaimana alur kerjanya dari awal sampai selesai?' },
  { id: 'jadwal', label: 'Jadwal konsultasi', ask: 'Kapan saya bisa konsultasi?' },
  { id: 'portofolio', label: 'Minta portofolio', ask: 'Boleh minta contoh portofolio lainnya?' },
] as const;

function imagesFor(s: Svc) {
  const k = karya.find((x) => x.slug === s.karya);
  return (k?.images ?? []).map((im, i) => ({ ...im, alt: `${s.name} – contoh ${i + 1}` }));
}

export function LayananSection() {
  const [openId, setOpenId] = useState<Svc['id'] | null>(null);
  const current = services.find((s) => s.id === openId) ?? null;

  return (
    <section id="layanan" className="bg-ink text-white">
      <div className="wrap py-20 sm:py-28">
        <div className="reveal grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow !text-white/55">Layanan</p>
            <h2 className="h-section mt-4">
              Dari gambar sampai <span className="text-accent">jadi</span>
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-white/70 lg:justify-self-end">
            Satu grup untuk desain, pengerjaan interior, furniture, hingga bangun dan renovasi.
          </p>
        </div>

        <ul className="mt-12 border-t border-white/15">
          {services.map((s, i) => {
            const cover = imagesFor(s)[0];
            return (
              <li key={s.id} className="group relative border-b border-white/15">
                <div className="grid gap-5 py-7 sm:grid-cols-[3rem_minmax(0,1fr)] md:grid-cols-[4rem_minmax(0,1.1fr)_minmax(0,1fr)_9rem] md:items-center md:gap-8 lg:py-9">
                  <span className="font-display text-sm text-white/45 tabular-nums">0{i + 1}</span>
                  <h3 className="font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.6rem)] leading-none font-bold tracking-tight transition-colors group-hover:text-accent">
                    <button type="button" onClick={() => setOpenId(s.id)} className="text-left after:absolute after:inset-0 after:content-['']">
                      {s.name}
                    </button>
                  </h3>
                  <div className="sm:col-start-2 md:col-start-auto">
                    <p className="text-sm leading-relaxed text-white/70">{s.text}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {s.points.map((p) => (
                        <li key={p} className="rounded-full border border-white/15 px-2.5 py-1 text-xs text-white/75">
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {cover && (
                    <div className="relative hidden aspect-[4/5] overflow-hidden rounded-xl md:block">
                      <Image src={cover.thumb} alt="" fill sizes="9rem" className="object-cover transition duration-700 group-hover:scale-105" />
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-sm text-white/55">Klik layanan untuk melihat contoh karya dan bertanya lewat WhatsApp.</p>
      </div>

      <DetailModal key={openId ?? 'tutup'} open={!!current} onClose={() => setOpenId(null)} images={current ? imagesFor(current) : []} labelledBy="modal-layanan" portrait>
        {current && (
          <>
            <p className="eyebrow">Layanan</p>
            <h3 id="modal-layanan" className="mt-3 font-display text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] leading-tight font-bold tracking-tight">
              {current.name}
            </h3>
            <p className="mt-4 leading-relaxed text-muted">{current.text}</p>
            <ul className="mt-5 grid gap-2 border-y border-line py-4 text-sm">
              {current.points.map((p) => (
                <li key={p} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-[10px] text-accent-ink">
                    ✓
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <WaComposer intro={`saya ingin bertanya tentang layanan ${current.name}.`} topics={topics} />
          </>
        )}
      </DetailModal>
    </section>
  );
}
