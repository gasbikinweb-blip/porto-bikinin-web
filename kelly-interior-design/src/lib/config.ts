// Konfigurasi situs. Semua nilai NEXT_PUBLIC_* BERSIFAT PUBLIK (ikut ke browser), bukan secret.

// Sumber: kelly-interior-design/Informasi.txt & caption Instagram @jasa_kitchen_set_minimalis
const DEFAULT_WA_NUMBER = '6281310520003';

/**
 * Bersihkan nomor WA ke format internasional tanpa "+" dan spasi (contoh: 628123456789).
 * Awalan "0" diubah menjadi "62". Mengembalikan null kalau formatnya tidak valid.
 */
export function normalizeWaNumber(raw: string): string | null {
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) digits = `62${digits.slice(1)}`;
  return /^[1-9]\d{9,14}$/.test(digits) ? digits : null;
}

const waNumber = normalizeWaNumber(process.env.NEXT_PUBLIC_WA_NUMBER ?? DEFAULT_WA_NUMBER);
// Gagalkan build kalau nomor salah, supaya tidak ada tombol WA yang rusak di production
if (!waNumber) {
  throw new Error('NEXT_PUBLIC_WA_NUMBER tidak valid. Gunakan format 628xxxxxxxxxx.');
}

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'Kelly Interior Design',
  tagline: 'Kitchen Set & Interior Custom Bekasi',
  description:
    'Kelly Interior Design: jasa kitchen set, kamar set, kamar anak, wardrobe, backdrop TV, dan wall panel custom di Bekasi dan sekitarnya. Dikerjakan di workshop sendiri dan dipasang langsung di rumah Anda.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://porto-kelly-interior-design.vercel.app',
  waNumber,
  // Tampilan nomor untuk dibaca manusia (sumber: caption Instagram, a.n. Heri)
  waDisplay: '0813-1052-0003',
  instagram: 'https://www.instagram.com/jasa_kitchen_set_minimalis/',
  instagramHandle: '@jasa_kitchen_set_minimalis',
  threads: 'https://www.threads.net/@jasa_kitchen_set_minimalis',
  tiktok: 'https://www.tiktok.com/@kelly_interior_design',
  // Alamat workshop dari caption Instagram; belum ada titik Google Maps resmi, jadi diarahkan ke pencarian alamat
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Jl.+Cibuntu+No.+11+Cibuntu+Tambun+Selatan+Bekasi',
  address: 'Workshop: Jl. Cibuntu No. 11, Tambun Selatan, Bekasi',
  hours: [{ day: 'Konsultasi & ukur', time: 'Atur jadwal via WhatsApp' }],
} as const;
