'use client';

import { useState } from 'react';
import { LocationField } from './LocationField';
import { Select } from './Select';
import { WhatsAppIcon } from './WhatsApp';
import { projectTypes } from '@/data/content';
import { site } from '@/data/site';
import { buildWhatsAppLink } from '@/lib/config';

const field =
  'w-full rounded-2xl border border-line bg-surface/60 px-4 py-3 text-sm outline-none transition-colors focus:border-amber';

/** Kartu "Konsultasi Gratis" di hero: isian singkat → pesan WhatsApp siap kirim */
export function HeroBookCard() {
  const [nama, setNama] = useState('');
  const [jenis, setJenis] = useState('');
  const [lokasi, setLokasi] = useState('');
  const pesan = [
    `Halo ${site.name}, saya${nama.trim() ? ` ${nama.trim()}` : ''} ingin konsultasi gratis${jenis ? ` untuk ${jenis.toLowerCase()}` : ''}.`,
    ...(lokasi.trim() ? [`Lokasi proyek: ${lokasi.trim()}.`] : []),
  ].join('\n');

  return (
    <div className="no-reveal rounded-3xl bg-bg p-6 text-fg shadow-2xl md:p-7">
      <h2 className="text-xl font-bold tracking-tight">Konsultasi Gratis</h2>
      <p className="mt-1 text-sm text-muted">Isi singkat, pesan langsung tersusun di WhatsApp.</p>
      <div className="mt-5 space-y-3">
        <label className="block text-xs font-medium">
          Nama
          <input
            className={`${field} mt-1.5`}
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Nama Anda"
            maxLength={60}
          />
        </label>
        <div className="text-xs font-medium">
          <span id="hero-jenis-label" className="mb-1.5 block">
            Jenis proyek
          </span>
          <Select
            id="hero-jenis"
            labelId="hero-jenis-label"
            value={jenis}
            onChange={setJenis}
            options={projectTypes.map((p) => p.label)}
            placeholder="Pilih jenis proyek"
            up
          />
        </div>
        <div className="text-xs font-medium">
          <span className="mb-1.5 block">Lokasi</span>
          <LocationField
            value={lokasi}
            onChange={setLokasi}
            inputClass={field}
            placeholder="mis. Canggu, atau tempel link Maps"
          />
        </div>
      </div>
      <a
        href={buildWhatsAppLink(pesan)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 flex items-center justify-center gap-2 rounded-full bg-amber px-5 py-3.5 text-sm font-semibold text-accent-fg hover:opacity-90"
      >
        <WhatsAppIcon className="h-4 w-4" />
        Jadwalkan Konsultasi
        <span className="sr-only"> lewat WhatsApp (tab baru)</span>
      </a>
    </div>
  );
}
