// Rancangan rumah di Beranda: pilihan, hitungan volume kasar, dan link yang bisa dibagikan. Tanpa three.js.
export type Atap = 'pelana' | 'limasan' | 'dak';
export type Rumah = { p: number; l: number; lantai: 1 | 2; atap: Atap };

export const awal: Rumah = { p: 9, l: 8, lantai: 2, atap: 'limasan' };
export const batas = { p: [6, 15], l: [6, 15] } as const;
export const pilihanAtap: { id: Atap; label: string }[] = [
  { id: 'limasan', label: 'Limasan' },
  { id: 'pelana', label: 'Pelana' },
  { id: 'dak', label: 'Dak beton' },
];

export const tahapan = [
  { id: 'pondasi', label: 'Pondasi', judul: 'Tanah & pondasi' },
  { id: 'struktur', label: 'Struktur', judul: 'Struktur beton' },
  { id: 'dinding', label: 'Dinding', judul: 'Pasangan dinding' },
  { id: 'atap', label: 'Atap', judul: 'Rangka & penutup atap' },
  { id: 'finishing', label: 'Finishing', judul: 'Cat, kusen & halaman' },
] as const;

/** Ukuran yang dipakai gambar 3D dan hitungan, dalam meter */
export const T = {
  lantai: 3.2, // tinggi tiap lantai
  kolom: 0.25,
  pondasi: { atas: 0.3, bawah: 0.6, tinggi: 0.7 },
  tritisan: 0.8,
  kemiringan: 0.58, // kira-kira 30 derajat
} as const;
/** Jumlah petak antar kolom, kira-kira tiap 3,5 m */
export const petak = (n: number) => Math.max(2, Math.round(n / 3.5));

/** Hitungan kasar dari bentuk yang digambar; bukan RAB */
export function hitung({ p, l, lantai, atap }: Rumah) {
  const [nx, nz] = [petak(p), petak(l)];
  const jalur = p * (nz + 1) + l * (nx + 1);
  const { atas, bawah, tinggi } = T.pondasi;
  const pondasi = jalur * ((atas + bawah) / 2) * tinggi;
  const kolom = (nx + 1) * (nz + 1) * T.kolom ** 2 * T.lantai * lantai;
  const balok = jalur * 0.2 * 0.3 * (lantai + 1);
  const pelat = p * l * 0.12 * (lantai - 1 + (atap === 'dak' ? 1 : 0));
  // Bukaan pintu dan jendela dianggap 20% dari dinding luar
  const dinding = 2 * (p + l) * T.lantai * lantai * 0.8;
  const tapak = (p + 2 * T.tritisan) * (l + 2 * T.tritisan);
  return {
    luas: p * l * lantai,
    pondasi,
    beton: kolom + balok + pelat,
    dinding,
    atap: atap === 'dak' ? p * l : tapak * Math.hypot(1, T.kemiringan),
  };
}

const angka = (n: number) => Math.round(n).toLocaleString('id-ID');
export const barisHitungan = (r: Rumah) => {
  const h = hitung(r);
  return [
    ['Luas lantai', `${angka(h.luas)} m²`],
    ['Pondasi batu', `${angka(h.pondasi)} m³`],
    ['Beton', `${angka(h.beton)} m³`],
    ['Dinding luar', `${angka(h.dinding)} m²`],
    [r.atap === 'dak' ? 'Dak atap' : 'Bidang atap', `${angka(h.atap)} m²`],
  ] as const;
};

/** #rumah=9-8-2-limasan */
export const keKode = (r: Rumah) => [r.p, r.l, r.lantai, r.atap].join('-');
export function dariKode(kode: string): Rumah | null {
  const m = /^(\d{1,2})-(\d{1,2})-([12])-(limasan|pelana|dak)$/.exec(kode);
  if (!m) return null;
  const jepit = (n: number) => Math.min(batas.p[1], Math.max(batas.p[0], n));
  return {
    p: jepit(Number(m[1])),
    l: jepit(Number(m[2])),
    lantai: m[3] === '1' ? 1 : 2,
    atap: m[4] as Atap,
  };
}
