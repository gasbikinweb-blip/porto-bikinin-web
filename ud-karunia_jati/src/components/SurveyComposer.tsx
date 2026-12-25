'use client';

// Penyusun pesan pemesanan: semua isian hanya dirangkai menjadi teks WhatsApp,
// tidak ada data yang dikirim atau disimpan ke server.
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationCrosshairs } from '@fortawesome/free-solid-svg-icons';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { WhatsAppIcon } from './icons';

const barang = ['Pintu', 'Kusen', 'Jendela', 'Kusen + pintu + jendela', 'Mebel'];
const kolom =
  'min-h-12 w-full min-w-0 rounded-md border border-line bg-background px-3.5 text-base outline-none placeholder:text-muted focus:border-foreground';
const label = 'mb-1.5 block font-semibold';

export function SurveyComposer() {
  const [jenis, setJenis] = useState(barang[0]!);
  const [jumlah, setJumlah] = useState('');
  const [lebar, setLebar] = useState('');
  const [tinggi, setTinggi] = useState('');
  const [tembok, setTembok] = useState('');
  const [kota, setKota] = useState('');
  const [catatan, setCatatan] = useState('');
  const [titik, setTitik] = useState('');
  const [gps, setGps] = useState<'diam' | 'cari' | 'gagal'>('diam');

  const t = (s: string) => s.trim();
  const ukuran = [t(lebar) && `lebar ${t(lebar)} cm`, t(tinggi) && `tinggi ${t(tinggi)} cm`]
    .filter(Boolean)
    .join(', ');
  const pesan = [
    `Halo ${siteConfig.name}, saya mau pesan:`,
    `Barang: ${jenis}${t(jumlah) ? `, ${t(jumlah)} buah` : ''}`,
    ukuran && `Ukuran: ${ukuran}`,
    t(tembok) && `Tebal tembok: ${t(tembok)} cm`,
    t(kota) && `Dikirim ke: ${t(kota)}`,
    t(titik) && `Titik lokasi: ${t(titik)}`,
    t(catatan) && `Catatan: ${t(catatan)}`,
    'Boleh dibantu harganya?',
  ]
    .filter(Boolean)
    .join('\n');

  const lokasi = () => {
    if (!navigator.geolocation) return setGps('gagal');
    setGps('cari');
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setTitik(
          `https://maps.google.com/?q=${p.coords.latitude.toFixed(6)},${p.coords.longitude.toFixed(6)}`,
        );
        setGps('diam');
      },
      () => setGps('gagal'),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };
  const angka = (f: (s: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) =>
    f(e.target.value.replace(/[^\d.,]/g, '').slice(0, 6));

  return (
    <div className="mt-9 grid gap-9 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
      <div className="grid min-w-0 content-start gap-5">
        <fieldset className="min-w-0">
          <legend className={label}>Yang mau dipesan</legend>
          <div className="flex flex-wrap gap-2">
            {barang.map((b) => (
              <label
                key={b}
                className="relative inline-flex min-h-11 items-center rounded-md border border-line px-3.5 leading-tight font-semibold transition hover:border-foreground/60 has-checked:border-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:outline-3 has-focus-visible:outline-accent max-[219px]:px-2"
              >
                <input
                  type="radio"
                  name="barang"
                  checked={jenis === b}
                  onChange={() => setJenis(b)}
                  className="absolute inset-0 size-full cursor-pointer opacity-0"
                />
                {b}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="grid gap-4 min-[340px]:grid-cols-2 sm:grid-cols-4">
          {(
            [
              ['Jumlah', jumlah, setJumlah, '2'],
              ['Lebar (cm)', lebar, setLebar, '90'],
              ['Tinggi (cm)', tinggi, setTinggi, '210'],
              ['Tebal tembok (cm)', tembok, setTembok, '15'],
            ] as const
          ).map(([n, v, f, c]) => (
            <label key={n} className="flex min-w-0 flex-col justify-end">
              <span className={label}>{n}</span>
              <input
                className={kolom}
                inputMode="decimal"
                value={v}
                onChange={angka(f)}
                placeholder={`Contoh: ${c}`}
              />
            </label>
          ))}
        </div>
        <label className="min-w-0">
          <span className={label}>Kota dan kecamatan tujuan</span>
          <input
            className={kolom}
            value={kota}
            maxLength={120}
            onChange={(e) => setKota(e.target.value)}
            placeholder="Contoh: Ciputat, Tangerang Selatan"
          />
        </label>
        <div className="min-w-0">
          <label className="block min-w-0">
            <span className={label}>Titik lokasi</span>
            <input
              className={kolom}
              value={titik}
              maxLength={300}
              onChange={(e) => setTitik(e.target.value)}
              placeholder="Tempel link Google Maps"
            />
          </label>
          <button
            type="button"
            onClick={lokasi}
            disabled={gps === 'cari'}
            className="mt-2 inline-flex min-h-11 items-center gap-2 text-left font-semibold text-accent-strong underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
          >
            <FontAwesomeIcon icon={faLocationCrosshairs} className="size-4 shrink-0" />
            {gps === 'cari' ? 'Mencari lokasi' : 'Gunakan lokasi saya sekarang'}
          </button>
          {gps === 'gagal' && (
            <p role="alert" className="text-muted">
              Lokasi tidak bisa diambil. Izinkan akses lokasi, atau tempel link Google Maps.
            </p>
          )}
        </div>
        <label className="min-w-0">
          <span className={label}>Catatan</span>
          <textarea
            className={`${kolom} py-3`}
            rows={3}
            value={catatan}
            maxLength={600}
            onChange={(e) => setCatatan(e.target.value)}
            placeholder="Contoh: model ukir ombak, warna cokelat tua"
          />
        </label>
      </div>

      <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <p className={label}>Pesan yang akan dikirim</p>
        <div className="rounded-md bg-[#ece5db] p-3 text-[#1d1b18] sm:p-5">
          <p className="ml-auto w-fit max-w-full rounded-md bg-[#d9fdd3] px-3.5 py-3 leading-relaxed [overflow-wrap:anywhere] whitespace-pre-line shadow-sm">
            {pesan}
          </p>
        </div>
        <a
          href={buildWhatsAppLink(pesan)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex min-h-12 items-center justify-center gap-2.5 rounded-md bg-accent px-4 text-center font-semibold text-background transition hover:bg-accent-strong"
        >
          <WhatsAppIcon className="size-5 shrink-0" />
          Buka di WhatsApp
          <span className="sr-only"> (tab baru)</span>
        </a>
      </div>
    </div>
  );
}
