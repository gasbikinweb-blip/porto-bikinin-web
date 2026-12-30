// Konfigurasi situs. Semua nilai NEXT_PUBLIC_* BERSIFAT PUBLIK (ikut ke browser), bukan secret.

// Sumber: assets rezeki-megah-nusantara/Informasi.txt
const DEFAULT_WA_NUMBER = '628978902102';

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
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'Rezeki Megah Nusantara',
  tagline: 'Design & Build Aceh',
  description:
    'Rezeki Megah Nusantara (RMEN Construction): jasa desain arsitektur, interior, renovasi, dan bangun (design & build) di Aceh. Rumah, kafe, klinik, kos, hingga ruang usaha.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://porto-rezeki-megah-nusantara.vercel.app',
  waNumber,
  // Tampilan nomor untuk dibaca manusia
  waDisplay: '0897-8902-102',
  instagram: 'https://www.instagram.com/rmenconstruction/',
  instagramHandle: '@rmenconstruction',
  threads: 'https://www.threads.net/@rmenconstruction',
  mapsUrl: 'https://maps.app.goo.gl/ZugdyPWJ24dAEsBx9',
  // Peta memakai nomor tempat (cid) dari link di atas, jadi pinnya tepat di kantor
  mapsEmbed: 'https://www.google.com/maps?cid=8600395854104302590&hl=id&z=16&output=embed',
  // Sumber: link Google Maps dari klien (Informasi.txt)
  address: 'Jl. T. Panglima Polem No. 68, Peunayong, Kuta Alam, Banda Aceh 24415',
} as const;
