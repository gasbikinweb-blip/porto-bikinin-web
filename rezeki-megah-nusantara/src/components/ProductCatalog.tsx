'use client';

// Portofolio 100 pekerjaan: pencarian, jenis bangunan, jenis ruang, dan simpanan.
// Semuanya diproses di browser pengunjung, tidak ada data yang dikirim.
import { useEffect, useState } from 'react';
import {
  getCategories,
  getCategory,
  jumlahProyek,
  pekerjaan,
  ruang,
  type CategorySlug,
  type RuangSlug,
} from '@/data/products';
import { useSimpanan } from '@/lib/simpan';
import { buildWhatsAppLink, listMessage } from '@/lib/whatsapp';
import { BookmarkIcon, SearchIcon, WhatsAppIcon } from './icons';
import { ProductCard } from './ProductCard';

type Bangunan = CategorySlug | 'semua' | 'simpan';
type Isi = RuangSlug | 'semua' | 'proyek';
const HALAMAN = 24;
const kategori = getCategories();

// Urutan "Semua": proyek utuh diselingi bagian ruang, supaya layar pertama beragam
const urut = (p: (typeof pekerjaan)[number]) => {
  const sama = pekerjaan.filter((x) => x.category === p.category && !x.induk === !p.induk);
  return (sama.indexOf(p) + 0.5) / sama.length;
};
const campur = pekerjaan
  .map((p) => ({ p, n: urut(p) }))
  .sort((a, b) => a.n - b.n)
  .map((x) => x.p);

const chip =
  'inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-line px-4 text-left text-sm leading-tight transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-background max-[219px]:px-2.5';

export function ProductCatalog() {
  const [bangunan, setBangunan] = useState<Bangunan>('semua');
  const [isi, setIsi] = useState<Isi>('semua');
  const [cari, setCari] = useState('');
  const [batas, setBatas] = useState(HALAMAN);
  const simpanan = useSimpanan();

  // Baca ?kategori= dari link di footer atau link lama, hanya nilai yang dikenal
  useEffect(() => {
    const k = new URLSearchParams(location.search).get('kategori');
    const c = kategori.find((x) => x.slug === k);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sinkronisasi sekali dari URL
    if (c) setBangunan(c.slug);
  }, []);

  const pilih = (b: Bangunan) => {
    setBangunan(b);
    setBatas(HALAMAN);
    const q = b === 'semua' || b === 'simpan' ? '' : `?kategori=${b}`;
    history.replaceState(history.state, '', location.pathname + q);
  };

  const cocokIsi = (p: (typeof pekerjaan)[number], i: Isi) =>
    i === 'semua' || (i === 'proyek' ? !p.induk : p.ruang === i);
  const kata = cari.toLowerCase().split(/\s+/).filter(Boolean);
  const dasar = campur.filter((p) => {
    if (
      bangunan === 'simpan'
        ? !simpanan.includes(p.slug)
        : bangunan !== 'semua' && p.category !== bangunan
    )
      return false;
    const teks =
      `${p.name} ${p.sub} ${p.description} ${p.specs.dimensions} ${p.specs.colors.join(' ')} ${getCategory(p.category).name}`.toLowerCase();
    return kata.every((k) => teks.includes(k));
  });
  const hasil = dasar.filter((p) => cocokIsi(p, isi));
  const tersimpan = pekerjaan.filter((p) => simpanan.includes(p.slug));

  const opsi: { id: Bangunan; nama: string; n: number }[] = [
    { id: 'semua', nama: 'Semua', n: pekerjaan.length },
    ...kategori.map((c) => ({
      id: c.slug,
      nama: c.name,
      n: pekerjaan.filter((p) => p.category === c.slug).length,
    })),
    { id: 'simpan', nama: 'Simpanan', n: tersimpan.length },
  ];
  const opsiIsi: { id: Isi; nama: string }[] = [
    { id: 'semua', nama: 'Semua bagian' },
    { id: 'proyek', nama: 'Proyek utuh' },
    ...ruang.map((r) => ({ id: r.slug, nama: r.name })),
  ];

  return (
    <div>
      <label className="relative block max-w-md">
        <span className="sr-only">Cari pekerjaan</span>
        <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted max-[219px]:hidden" />
        <input
          type="search"
          value={cari}
          maxLength={50}
          onChange={(e) => {
            setCari(e.target.value);
            setBatas(HALAMAN);
          }}
          placeholder="Cari: dapur, roster, Bireuen"
          className="min-h-12 w-full rounded-full border border-line bg-surface pr-4 pl-11 text-base outline-none placeholder:text-muted focus:border-accent max-[219px]:pl-4"
        />
      </label>
      <div role="group" aria-label="Jenis bangunan" className="mt-5 flex flex-wrap gap-2">
        {opsi.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={bangunan === o.id}
            onClick={() => pilih(o.id)}
            className={chip}
          >
            {o.id === 'simpan' && <BookmarkIcon className="size-3.5 shrink-0" />}
            {o.nama}
            <span className="opacity-75">{o.n}</span>
          </button>
        ))}
      </div>
      <div
        role="group"
        aria-label="Bagian bangunan"
        className="mt-4 flex flex-wrap gap-x-5 gap-y-1 border-t border-line pt-3 text-sm"
      >
        {opsiIsi.map((o) => {
          const n = dasar.filter((p) => cocokIsi(p, o.id)).length;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={isi === o.id}
              disabled={!n && isi !== o.id}
              onClick={() => {
                setIsi(o.id);
                setBatas(HALAMAN);
              }}
              className="min-h-11 border-b-2 border-transparent text-left text-muted transition-colors enabled:hover:text-foreground disabled:opacity-40 aria-pressed:border-accent aria-pressed:text-foreground"
            >
              {o.nama}
            </button>
          );
        })}
      </div>

      {bangunan === 'simpan' && tersimpan.length > 0 && (
        <a
          href={buildWhatsAppLink(listMessage(tersimpan))}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-accent px-6 text-sm font-semibold text-background transition-colors hover:bg-accent-strong"
        >
          <WhatsAppIcon className="size-5 shrink-0" />
          Tanyakan {tersimpan.length} simpanan ini
          <span className="sr-only"> lewat WhatsApp (tab baru)</span>
        </a>
      )}

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {hasil.length} pekerjaan
        {hasil.length === pekerjaan.length &&
          `: ${jumlahProyek} proyek dan ${pekerjaan.length - jumlahProyek} bagian ruangnya`}
      </p>
      {hasil.length > 0 ? (
        <ul className="mt-5 grid gap-x-4 gap-y-9 min-[340px]:grid-cols-2 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
          {hasil.slice(0, batas).map((p) => (
            <li key={p.slug} className="min-w-0">
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 max-w-prose">
          {bangunan === 'simpan' && !tersimpan.length
            ? 'Belum ada yang disimpan. Tekan tanda buku di kartu untuk menyimpannya.'
            : 'Tidak ada yang cocok. Coba kata lain, atau ceritakan kebutuhan Anda lewat WhatsApp.'}
        </p>
      )}
      {batas < hasil.length && (
        <button
          type="button"
          onClick={() => setBatas((n) => n + HALAMAN)}
          className="mx-auto mt-12 block min-h-12 max-w-full rounded-full border border-foreground/40 px-7 text-sm font-semibold transition-colors hover:border-accent hover:bg-accent hover:text-background max-[219px]:px-3"
        >
          Tampilkan {Math.min(HALAMAN, hasil.length - batas)} lagi
        </button>
      )}
    </div>
  );
}
