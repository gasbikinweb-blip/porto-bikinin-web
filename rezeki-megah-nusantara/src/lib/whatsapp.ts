import type { Product } from '@/data/products';
import { siteConfig } from './config';

// Satu-satunya pembuat link WhatsApp; semua tombol WA memakai fungsi ini
export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${siteConfig.waNumber}?text=${encodeURIComponent(message)}`;
}

export const generalMessage = `Halo ${siteConfig.name}, saya ingin konsultasi untuk desain/pembangunan.`;

/** Halaman share tiap pekerjaan: di WhatsApp tampil sebagai kartu bergambar, lalu membuka pop-up-nya */
export const productUrl = (slug: string) => new URL(`/p/${slug}/`, siteConfig.url).href;

/** Pesan berisi keterangan proyek + link kartu bergambar */
export function productMessage(p: Pick<Product, 'slug' | 'name' | 'sub'>): string {
  return [
    `Halo ${siteConfig.name}, saya tertarik dengan proyek seperti ini:`,
    `${p.name} (${p.sub})`,
    '',
    'Boleh info perkiraan biaya dan jadwal survei? Terima kasih.',
    '',
    productUrl(p.slug),
  ].join('\n');
}

/** Pesan untuk beberapa proyek yang disimpan (link dibatasi supaya pesan tidak terlalu panjang) */
export function listMessage(items: readonly Pick<Product, 'slug' | 'name' | 'sub'>[]): string {
  const awal = items.slice(0, 12);
  return [
    `Halo ${siteConfig.name}, saya suka beberapa pekerjaan ini:`,
    ...awal.map((p, i) => `${i + 1}. ${p.name} (${p.sub})\n${productUrl(p.slug)}`),
    ...(items.length > awal.length ? [`dan ${items.length - awal.length} lainnya.`] : []),
    '',
    'Boleh dibantu untuk proyek saya?',
  ].join('\n');
}
