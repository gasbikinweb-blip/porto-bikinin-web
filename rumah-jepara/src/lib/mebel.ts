// Pilihan mebel untuk peraga 3D di halaman Pesan. Bentuknya garis besar dari produk dan video pengerjaan mereka.
export type ModelId =
  'rotan' | 'anyam' | 'santai' | 'meja' | 'buffet' | 'lemari' | 'ranjang' | 'sofa';
type Pilihan = { id: string; nama: string; hex: string; foto?: string };
type Model = {
  id: ModelId;
  nama: string;
  /** Slug di katalog, kalau produknya sudah ada fotonya */
  produk?: string;
  /** Bagian yang bisa diganti selain kayu */
  bagian?: string;
  alas: readonly Pilihan[];
  /** Nama empat tahap penggeser */
  tahap: readonly [string, string, string, string];
};

export const kayu: readonly Pilihan[] = [
  { id: 'natural', nama: 'Natural jati', hex: '#c88843', foto: 'natural' },
  { id: 'walnut', nama: 'Walnut impra', hex: '#77492a', foto: 'walnut' },
];
const krem = { id: 'krem', nama: 'Krem', hex: '#dccbb0' };
const kain: readonly Pilihan[] = [
  { id: 'cokelat', nama: 'Cokelat', hex: '#5d4034' },
  { id: 'abu', nama: 'Abu-abu', hex: '#8b8f8e' },
  { id: 'biru', nama: 'Biru', hex: '#41597a' },
  { id: 'hijau', nama: 'Hijau tua', hex: '#3d5a47' },
];
const taliKrem = { id: 'krem', nama: 'Krem', hex: '#c9b594', foto: 'tali-krem' };
const taliHitam = { id: 'hitam', nama: 'Hitam', hex: '#26262b', foto: 'tali-hitam' };
const daun: readonly Pilihan[] = [
  { id: 'jati', nama: 'Jati', hex: '#c88843', foto: 'natural' },
  { id: 'marmer', nama: 'Marmer', hex: '#e6e3dd' },
];

const tahapKursi = ['Terurai', 'Rangka', 'Sandaran', 'Jadi'] as const;
const tahapLemari = ['Terurai', 'Badan', 'Rak', 'Jadi'] as const;

/** Pilihan alas pertama = warna di foto produknya */
export const model: readonly Model[] = [
  {
    id: 'rotan',
    nama: 'Kursi Rotan Bantal Krem',
    produk: 'kursi-rotan-bantal-krem',
    bagian: 'Bantalan',
    alas: [krem, ...kain],
    tahap: tahapKursi,
  },
  {
    id: 'anyam',
    nama: 'Woven Armchair',
    produk: 'woven-armchair',
    bagian: 'Anyaman',
    alas: [taliHitam, taliKrem],
    tahap: tahapKursi,
  },
  {
    id: 'santai',
    nama: 'Rope Lounge Chair',
    produk: 'rope-lounge-chair',
    bagian: 'Anyaman',
    alas: [taliKrem, taliHitam],
    tahap: tahapKursi,
  },
  {
    id: 'meja',
    nama: 'Meja makan jati',
    bagian: 'Daun meja',
    alas: daun,
    tahap: ['Terurai', 'Kaki', 'Rangka', 'Jadi'],
  },
  {
    id: 'buffet',
    nama: 'Rattan Buffet Cabinet',
    produk: 'rattan-buffet-cabinet',
    alas: [],
    tahap: tahapLemari,
  },
  { id: 'lemari', nama: 'Lemari jati lengkung', alas: [], tahap: tahapLemari },
  {
    id: 'ranjang',
    nama: 'Hygge Teak Bed',
    produk: 'hygge-teak-bed',
    alas: [],
    tahap: ['Terurai', 'Rangka', 'Bilah', 'Jadi'],
  },
  {
    id: 'sofa',
    nama: 'Sofa L-Shape Jati',
    produk: 'sofa-l-shape-jati',
    bagian: 'Kain',
    alas: kain,
    tahap: ['Terurai', 'Rangka', 'Dudukan', 'Jadi'],
  },
];
export const cariModel = (id: ModelId) => model.find((m) => m.id === id)!;

/** Jenis barang yang dipilih pengunjung; kursi punya tiga model */
export const jenis: readonly { nama: string; model: readonly ModelId[] }[] = [
  { nama: 'Kursi', model: ['rotan', 'anyam', 'santai'] },
  { nama: 'Meja', model: ['meja'] },
  { nama: 'Lemari', model: ['lemari'] },
  { nama: 'Buffet', model: ['buffet'] },
  { nama: 'Tempat tidur', model: ['ranjang'] },
  { nama: 'Sofa', model: ['sofa'] },
];

export type Mebel = { model: ModelId; kayu: string; alas: string };
export const mebelAwal = (id: ModelId, warnaKayu = 'natural'): Mebel => ({
  model: id,
  kayu: warnaKayu,
  alas: cariModel(id).alas[0]?.id ?? '',
});

const AWALAN = '#rakit=';
export const tulisMebel = (k: Mebel) =>
  AWALAN + [k.model, k.kayu, k.alas].filter(Boolean).join('.');
export function bacaMebel(hash: string): Mebel | null {
  if (!hash.startsWith(AWALAN)) return null;
  const [m, w, a = ''] = hash.slice(AWALAN.length).split('.');
  const x = model.find((q) => q.id === m);
  if (!x || !kayu.some((q) => q.id === w)) return null;
  if (x.alas.length ? !x.alas.some((q) => q.id === a) : a) return null;
  return { model: x.id, kayu: w!, alas: a };
}
