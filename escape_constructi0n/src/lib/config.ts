// Konfigurasi publik. Semua NEXT_PUBLIC_* ikut terbundel ke browser (BUKAN secret).

/** Bersihkan nomor WA menjadi format internasional tanpa "+" dan spasi. Mengembalikan null jika tidak valid. */
export function sanitizeWaNumber(raw: string | undefined): string | null {
  if (!raw) return null;
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) digits = '62' + digits.slice(1); // 0811... -> 62811...
  return /^62\d{8,13}$/.test(digits) ? digits : null;
}

const DEFAULT_WA = '6285812408649';

export const config = {
  siteName: process.env.NEXT_PUBLIC_SITE_NAME?.trim() || 'Escape Construction',
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://porto-escape-construction.vercel.app').replace(
    /\/+$/,
    '',
  ),
  waNumber: sanitizeWaNumber(process.env.NEXT_PUBLIC_WA_NUMBER) ?? DEFAULT_WA,
} as const;

/** Satu-satunya pembuat link WhatsApp. Dipakai semua tombol. */
export function buildWhatsAppLink(message: string, number?: string): string {
  const target = sanitizeWaNumber(number) ?? config.waNumber;
  const text = message.trim().slice(0, 1000);
  return `https://wa.me/${target}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

/** Tampilkan nomor dalam format yang mudah dibaca: +62 811-187-001 */
export function formatWaNumber(n: string): string {
  const local = n.replace(/^62/, '');
  const parts = [local.slice(0, 3), local.slice(3, 7), local.slice(7)].filter(Boolean);
  return `0${parts.join('-')}`;
}
