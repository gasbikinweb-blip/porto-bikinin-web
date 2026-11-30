'use client';

import { useState } from 'react';
import { Combobox } from './Combobox';
import { MapsShortcut } from './LocationField';
import { Select } from './Select';
import { WhatsAppIcon } from './WhatsApp';
import { projectTypes } from '@/data/content';
import { site } from '@/data/site';
import { buildWhatsAppLink } from '@/lib/config';

const AREAS = [
  { name: 'Denpasar', hint: 'Kota Denpasar' },
  { name: 'Canggu', hint: 'Badung' },
  { name: 'Seminyak', hint: 'Badung' },
  { name: 'Kuta', hint: 'Badung' },
  { name: 'Jimbaran', hint: 'Badung' },
  { name: 'Nusa Dua', hint: 'Badung' },
  { name: 'Uluwatu', hint: 'Badung' },
  { name: 'Mengwi', hint: 'Badung' },
  { name: 'Sanur', hint: 'Denpasar' },
  { name: 'Ubud', hint: 'Gianyar' },
  { name: 'Gianyar', hint: 'Kab. Gianyar' },
  { name: 'Tabanan', hint: 'Kab. Tabanan' },
  { name: 'Klungkung', hint: 'Kab. Klungkung' },
  { name: 'Bangli', hint: 'Kab. Bangli' },
  { name: 'Karangasem', hint: 'Kab. Karangasem' },
  { name: 'Buleleng', hint: 'Singaraja' },
  { name: 'Jembrana', hint: 'Negara' },
] as const;
const SERVICES = ['Bangun baru', 'Renovasi', 'Desain & RAB saja', 'Pengawasan', 'Interior'];

const field =
  'w-full rounded-2xl border border-line bg-bg px-4 py-3 text-sm outline-none transition-colors focus:border-amber';

/**
 * Penyusun pesan WhatsApp: isian di kiri, pratinjau gelembung chat di kanan.
 * Tidak ada data yang dikirim ke server; tombol hanya membuka WhatsApp pengunjung.
 * Lokasi saat ini (opsional) diambil dari browser lalu dijadikan tautan Google Maps.
 */
export function ContactWa() {
  const [nama, setNama] = useState('');
  const [jenis, setJenis] = useState('');
  const [layanan, setLayanan] = useState('');
  const [area, setArea] = useState('');
  const [maps, setMaps] = useState('');
  const [catatan, setCatatan] = useState('');
  const [geo, setGeo] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');

  function lokasiSaya() {
    if (!('geolocation' in navigator)) return setGeo('error');
    setGeo('loading');
    navigator.geolocation.getCurrentPosition(
      (p) => {
        const { latitude: la, longitude: lo } = p.coords;
        setMaps(`https://maps.google.com/?q=${la.toFixed(6)},${lo.toFixed(6)}`);
        setGeo('ok');
      },
      () => setGeo('error'),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  const pesan = [
    `Halo ${site.name}, saya${nama.trim() ? ` ${nama.trim()}` : ''} ingin konsultasi${layanan ? ` ${layanan.toLowerCase()}` : ''}${jenis ? ` untuk ${jenis.toLowerCase()}` : ''}.`,
    area && `Lokasi proyek: ${area}.`,
    maps && `Titik lokasi: ${maps}`,
    catatan.trim() && `Catatan: ${catatan.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">Nama</span>
            <input
              className={field}
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Nama Anda"
              maxLength={60}
            />
          </label>
          <div className="block text-sm">
            <span id="jenis-label" className="mb-1.5 block font-medium">
              Jenis bangunan
            </span>
            <Select
              id="jenis"
              labelId="jenis-label"
              value={jenis}
              onChange={setJenis}
              options={projectTypes.map((p) => p.label)}
              placeholder="Pilih jenis"
            />
          </div>
        </div>

        <fieldset>
          <legend className="mb-2 text-sm font-medium">Kebutuhan</legend>
          <div className="flex flex-wrap gap-2">
            {SERVICES.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={layanan === s}
                onClick={() => setLayanan(layanan === s ? '' : s)}
                className="rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-amber aria-pressed:border-amber aria-pressed:bg-amber aria-pressed:text-accent-fg"
              >
                {s}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <span className="mb-1.5 block text-sm font-medium">Lokasi proyek</span>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Combobox
              value={area}
              onChange={setArea}
              options={AREAS}
              placeholder="Pilih area atau ketik, mis. Canggu"
              label="Lokasi proyek"
            />
            <button
              type="button"
              onClick={lokasiSaya}
              className="flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-amber px-4 py-3 text-sm font-semibold text-accent-fg hover:opacity-90"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              {geo === 'loading' ? 'Mencari…' : 'Lokasi saya sekarang'}
            </button>
          </div>
          <p className="mt-2 text-xs text-muted" aria-live="polite">
            {geo === 'ok' && (
              <>
                Titik lokasi ditambahkan.{' '}
                <button
                  type="button"
                  className="underline"
                  onClick={() => {
                    setMaps('');
                    setGeo('idle');
                  }}
                >
                  Hapus
                </button>
              </>
            )}
            {geo === 'error' &&
              'Lokasi tidak bisa diambil. Izinkan akses lokasi di browser, atau ketik lokasinya.'}
            {geo === 'idle' &&
              'Opsional: tambahkan titik lokasi dari perangkat Anda, atau cari & salin link dari Google Maps.'}
          </p>
          <MapsShortcut query={area} className="mt-2" />
        </div>

        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Catatan (opsional)</span>
          <textarea
            className={`${field} min-h-24 resize-y`}
            value={catatan}
            onChange={(e) => setCatatan(e.target.value)}
            placeholder="mis. luas tanah 8x15 m, rencana 2 lantai"
            maxLength={400}
          />
        </label>
        <p className="text-xs text-muted">
          Data tidak disimpan di website. Pesan dikirim dari WhatsApp Anda sendiri.
        </p>
      </div>

      {/* Pratinjau gaya WhatsApp */}
      <div className="flex flex-col overflow-hidden rounded-3xl border border-line shadow-lg">
        <div className="flex items-center gap-3 bg-[#075e54] px-4 py-3 text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f3e6c8] text-sm font-bold text-[#3a1c0b]">
            EC
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{site.name}</p>
            <p className="text-[11px] text-white/75">{site.whatsapp[0].label}</p>
          </div>
        </div>
        <div className="flex min-h-72 flex-1 flex-col justify-end bg-[#efeae2] p-4 dark:bg-[#0b141a]">
          <p className="mx-auto mb-auto rounded-md bg-white/80 px-2 py-0.5 text-[11px] text-neutral-600 dark:bg-[#182229] dark:text-neutral-300">
            Pratinjau pesan
          </p>
          <div className="ml-auto max-w-[90%] rounded-lg rounded-tr-none bg-[#d9fdd3] px-3 py-2 text-[13px] leading-relaxed text-neutral-900 shadow-sm dark:bg-[#005c4b] dark:text-white">
            <p className="break-words whitespace-pre-line">{pesan}</p>
            <p className="mt-1 text-right text-[10px] text-neutral-500 dark:text-white/60">
              baru saja ✓✓
            </p>
          </div>
        </div>
        <a
          href={buildWhatsAppLink(pesan)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-[#25D366] px-5 py-4 text-sm font-semibold text-white hover:bg-[#1ebe5b]"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Kirim lewat WhatsApp
          <span className="sr-only"> (tab baru)</span>
        </a>
      </div>
    </div>
  );
}
