// Konfigurasi situs. Semua nilai NEXT_PUBLIC_* BERSIFAT PUBLIK (ikut ke browser), bukan secret.

// Nomor dari informasi pemilik & caption Instagram: 0852 2608 8179 / 0819 1537 5889
const DEFAULT_WA_NUMBER = '6285226088179';

/** Bersihkan nomor WA ke format internasional tanpa "+" dan spasi. Awalan "0" diubah menjadi "62". */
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
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'NV Living Wood',
  description:
    'NV Living Wood, custom furniture kayu jati dari Troso, Jepara: kursi, sofa, set meja makan, coffee table, dan buffet. Pesan via WhatsApp.',
  // TODO: ganti dengan domain asli
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://porto-nvlivingwood.vercel.app',
  waNumber,
  waDisplay: '0852 2608 8179',
  waNumber2: '6281915375889',
  waDisplay2: '0819 1537 5889',
} as const;
