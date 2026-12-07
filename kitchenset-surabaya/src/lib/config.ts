// Konfigurasi situs. Semua nilai NEXT_PUBLIC_* BERSIFAT PUBLIK (ikut ke browser), bukan secret.

// Sumber: assets kitchenset-surabayaaa/Informasi.txt & bio/caption Instagram @kitchenset.surabayaaa
const DEFAULT_WA_NUMBER = '6282345223352';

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
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'Kitchenset Surabaya',
  tagline: 'Kitchen Set PVC & Interior Custom Surabaya',
  description:
    'Kitchenset Surabaya: spesialis sipil & interior custom sejak 2011. Kitchen set PVC anti rayap, kamar set, kamar anak, wardrobe, backdrop TV, dan interior kantor untuk Surabaya, Sidoarjo, Gresik, dan Malang.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://porto-kitchenset-surabaya.vercel.app',
  waNumber,
  // Tampilan nomor untuk dibaca manusia (sumber: Informasi.txt klien)
  waDisplay: '0823-4522-3352',
  instagram: 'https://www.instagram.com/kitchenset.surabayaaa/',
  instagramHandle: '@kitchenset.surabayaaa',
  threads: 'https://www.threads.com/@kitchenset.surabayaaa',
  // Cabang Malang (dari bio Instagram klien)
  malangInstagram: 'https://www.instagram.com/tukangmebel_malang/',
  malangHandle: '@tukangmebel_malang',
  // Belum ada titik Google Maps resmi dari klien: diarahkan ke pencarian workshop Tandes
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kitchenset+Surabaya+Tandes',
  address: 'Workshop: Tandes (Surabaya), Waru (Sidoarjo), Pakis Aji (Malang)',
  hours: [{ day: 'Konsultasi & survei', time: 'Atur jadwal via WhatsApp' }],
} as const;
