// Pilihan pintu 3D di Beranda. Semua motif punya contoh nyata di katalog.
export type MotifId =
  'polos' | 'panel' | 'salur' | 'garis' | 'ombak' | 'matahari' | 'lajur' | 'anyam';
export type WarnaId = 'natural' | 'madu' | 'bata' | 'tua';
export type KusenId = '6x12' | '6x15' | '8x15';

export const motif: readonly { id: MotifId; nama: string; contoh: string }[] = [
  { id: 'ombak', nama: 'Ombak', contoh: 'ukir-ombak' },
  { id: 'matahari', nama: 'Matahari', contoh: 'ukir-matahari-setengah' },
  { id: 'lajur', nama: 'Lajur ukir', contoh: 'ukir-banji' },
  { id: 'anyam', nama: 'Anyam', contoh: 'ukir-anyam' },
  { id: 'panel', nama: 'Panel', contoh: 'panel-tengah-ramping' },
  { id: 'garis', nama: 'Garis', contoh: 'chevron-kupu-tarung' },
  { id: 'salur', nama: 'Salur', contoh: 'salur-lebar' },
  { id: 'polos', nama: 'Polos', contoh: 'solid-madu' },
];
export const warna: readonly { id: WarnaId; nama: string; hex: string }[] = [
  { id: 'natural', nama: 'Natural', hex: '#d3a878' },
  { id: 'madu', nama: 'Madu', hex: '#bd7836' },
  { id: 'bata', nama: 'Merah bata', hex: '#93431f' },
  { id: 'tua', nama: 'Cokelat tua', hex: '#5c3a24' },
];
/** Lebar muka x tebal ke dalam, dalam cm */
export const kusen: readonly { id: KusenId; muka: number; dalam: number }[] = [
  { id: '6x12', muka: 6, dalam: 12 },
  { id: '6x15', muka: 6, dalam: 15 },
  { id: '8x15', muka: 8, dalam: 15 },
];
export const batas = {
  1: { min: 70, max: 120, awal: 90 },
  2: { min: 120, max: 220, awal: 160 },
  tinggi: { min: 200, max: 270, awal: 220 },
} as const;

export type Pintu = {
  motif: MotifId;
  daun: 1 | 2;
  /** cm, seluruh daun */
  lebar: number;
  tinggi: number;
  warna: WarnaId;
  kusen: KusenId;
};
export const pintuAwal: Pintu = {
  motif: 'ombak',
  daun: 2,
  lebar: 160,
  tinggi: 220,
  warna: 'madu',
  kusen: '6x15',
};

export const tahapan = [
  { nama: 'Gelondong', ket: 'Kayu jati perhutani datang utuh.' },
  { nama: 'Papan', ket: 'Dibelah dan dirapikan jadi papan.' },
  { nama: 'Daun pintu', ket: 'Papan digabung, lalu diukir.' },
  { nama: 'Terpasang', ket: 'Masuk kusen, siap dibuka.' },
] as const;

export const cariMotif = (id: string) => motif.find((m) => m.id === id);
export const cariWarna = (id: string) => warna.find((m) => m.id === id);
export const cariKusen = (id: string) => kusen.find((m) => m.id === id);

/** Isi link pilihan: #pintu=ombak.2.160.220.madu.6x15 */
export const tulisPintu = (p: Pintu) =>
  `#pintu=${p.motif}.${p.daun}.${p.lebar}.${p.tinggi}.${p.warna}.${p.kusen}`;
export function bacaPintu(hash: string): Pintu | null {
  const [, m, d, l, t, w, k] =
    hash.match(/^#pintu=(\w+)\.([12])\.(\d{2,3})\.(\d{3})\.(\w+)\.(\dx\d\d)$/) ?? [];
  const a = cariMotif(m ?? '');
  const b = cariWarna(w ?? '');
  const c = cariKusen(k ?? '');
  if (!a || !b || !c) return null;
  const daun = d === '1' ? 1 : 2;
  const jepit = (n: number, r: { min: number; max: number }) => Math.min(r.max, Math.max(r.min, n));
  return {
    motif: a.id,
    daun,
    lebar: jepit(Number(l), batas[daun]),
    tinggi: jepit(Number(t), batas.tinggi),
    warna: b.id,
    kusen: c.id,
  };
}
