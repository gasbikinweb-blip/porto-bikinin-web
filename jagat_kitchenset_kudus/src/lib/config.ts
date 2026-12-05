// Konfigurasi situs. Semua nilai NEXT_PUBLIC_* BERSIFAT PUBLIK (ikut ke browser), bukan secret.

// Sumber: jagat_kitchenset_kudus/Informasi.txt & caption Instagram
const DEFAULT_WA_NUMBER = '6281393958199';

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
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'Jagat Kitchenset Kudus',
  tagline: 'Kitchen Set & Interior Custom Kudus',
  description:
    'Jagat Kitchenset Kudus: jasa kitchen set, kamar set, kamar anak, wardrobe, dan backdrop TV custom di Kudus. Dibuat sesuai ukuran ruang dan dipasang langsung di rumah Anda.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://porto-jagat-kitchenset-kudus.vercel.app',
  waNumber,
  // Tampilan nomor untuk dibaca manusia (sumber: caption Instagram, wa.me/6281393958199)
  waDisplay: '0813-9395-8199',
  instagram: 'https://www.instagram.com/jagat_kitchenset_kudus/',
  instagramHandle: '@jagat_kitchenset_kudus',
  threads: 'https://www.threads.com/@jagat_kitchenset_kudus',
  tiktok: 'https://www.tiktok.com/@jagatkitchensetkudus',
  // Belum ada alamat/titik Google Maps resmi dari klien: diarahkan ke pencarian Kudus
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jagat+Kitchenset+Kudus',
  address: 'Kudus, Jawa Tengah',
  hours: [{ day: 'Survei & konsultasi', time: 'Atur jadwal via WhatsApp' }],
} as const;
