'use client';

import { useState } from 'react';

/** Link Google Maps: mencari teks yang diketik, atau membuka Maps kosong */
export function mapsSearchUrl(q: string) {
  const t = q.trim();
  if (/^https?:\/\//i.test(t)) return t;
  return t
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${t}, Bali`)}`
    : 'https://www.google.com/maps/@-8.5,115.2,10z';
}

const PIN = (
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
);

/** Link pintasan "Cari di Google Maps" (tab baru) */
export function MapsShortcut({ query, className = '' }: { query: string; className?: string }) {
  return (
    <a
      href={mapsSearchUrl(query)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[11px] font-semibold transition-colors hover:border-amber hover:text-amber ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14" strokeLinejoin="round" />
      </svg>
      {query.trim() && !/^https?:/i.test(query.trim()) ? 'Cari di Google Maps' : 'Buka Google Maps'}
      <span className="sr-only"> (tab baru)</span>
    </a>
  );
}

/**
 * Isian lokasi + tombol "Lokasi saya" (GPS perangkat → link Google Maps)
 * + pintasan untuk mencari/membuka Google Maps lalu menyalin link-nya.
 */
export function LocationField({
  value,
  onChange,
  inputClass,
  placeholder = 'Lokasi atau tempel link Google Maps',
}: {
  value: string;
  onChange: (v: string) => void;
  inputClass: string;
  placeholder?: string;
}) {
  const [geo, setGeo] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');

  function lokasiSaya() {
    if (!('geolocation' in navigator)) return setGeo('error');
    setGeo('loading');
    navigator.geolocation.getCurrentPosition(
      (p) => {
        onChange(
          `https://maps.google.com/?q=${p.coords.latitude.toFixed(6)},${p.coords.longitude.toFixed(6)}`,
        );
        setGeo('ok');
      },
      () => setGeo('error'),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  return (
    <div>
      <input
        className={inputClass}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setGeo('idle');
        }}
        placeholder={placeholder}
        maxLength={300}
        aria-label="Lokasi proyek atau link Google Maps"
      />
      <div className="mt-2 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={lokasiSaya}
          className="inline-flex items-center gap-1.5 rounded-full bg-amber px-3 py-1.5 text-[11px] font-semibold text-accent-fg hover:opacity-90"
        >
          {PIN}
          {geo === 'loading' ? 'Mencari…' : 'Lokasi saya'}
        </button>
        <MapsShortcut query={value} />
      </div>
      <p className="mt-1.5 text-[11px] leading-snug text-muted" aria-live="polite">
        {geo === 'error'
          ? 'Lokasi tidak bisa diambil. Izinkan akses lokasi, atau salin link dari Google Maps.'
          : geo === 'ok'
            ? 'Titik lokasi Anda ditambahkan.'
            : 'Di Google Maps: pilih lokasi → Bagikan → Salin link, lalu tempel di sini.'}
      </p>
    </div>
  );
}
