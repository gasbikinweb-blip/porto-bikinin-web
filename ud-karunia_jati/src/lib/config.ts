// Konfigurasi toko. Semua nilai NEXT_PUBLIC_* BERSIFAT PUBLIK (ikut ke browser), bukan secret.

// Sumber: Informasi.txt klien & caption Instagram @ud.karunia_jati
const DEFAULT_WA_NUMBER = '628562818981';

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
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'UD Karunia Jati',
  tagline: 'Produsen Kusen, Pintu & Jendela Jati Perhutani',
  description:
    'UD Karunia Jati: produsen kusen, pintu, jendela, dan mebel dari kayu jati asli perhutani. Bisa custom ukuran & desain, workshop di Boyolali, pengiriman ke seluruh Indonesia.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://porto-ud-karunia-jati.vercel.app',
  waNumber,
  // Tampilan nomor untuk dibaca manusia (sumber: Informasi.txt klien)
  waDisplay: '0856-2818-981',
  instagram: 'https://www.instagram.com/ud.karunia_jati/',
  instagramHandle: '@ud.karunia_jati',
  threads: 'https://www.threads.com/@ud.karunia_jati',
  email: 'ratmanjati230386@gmail.com',
  // Sumber: Informasi.txt & caption Instagram ("Workshop karangsono 4/4 Manggung Ngemplak Boyolali")
  address: 'Karangsono RT 04/RW 04, Manggung, Kec. Ngemplak, Kab. Boyolali, Jawa Tengah 57375',
  city: 'Boyolali',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=UD+Karunia+Jati+Ngemplak+Boyolali',
  // Embed Google Maps dari klien; butuh frame-src https://www.google.com di CSP
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3955.7166765217225!2d110.7726!3d-7.4965!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a1323b4cc4ff3%3A0x663856bdb9fc581!2sUD%20KARUNIA%20JATI!5e0!3m2!1sen!2sid!4v1796771858753!5m2!1sen!2sid',
  hours: [{ day: 'Pemesanan', time: 'Chat WhatsApp kapan saja' }],
} as const;
