import { getCategory, type Product } from '@/data/products';
import { siteConfig } from './config';

// Satu-satunya pembuat link WhatsApp; semua tombol WA memakai fungsi ini
export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${siteConfig.waNumber}?text=${encodeURIComponent(message)}`;
}

export const generalMessage = `Halo ${siteConfig.name}, saya ingin tanya-tanya soal kusen, pintu, atau jendela jati.`;

/** Link share: tampil sebagai kartu bergambar di WhatsApp, lalu membuka karyanya di katalog */
export const productUrl = (slug: string) => new URL(`/p/${slug}/`, siteConfig.url).href;

export const productMessage = (p: Product) =>
  [
    `Halo ${siteConfig.name}, saya tertarik dengan karya ini:`,
    `${p.name} (${getCategory(p.category).name})`,
    'Boleh info harga untuk ukuran saya?',
    '',
    productUrl(p.slug),
  ].join('\n');

export const listMessage = (list: readonly Product[]) =>
  [
    `Halo ${siteConfig.name}, saya menyimpan beberapa karya dari website:`,
    ...list.map((p, i) => `${i + 1}. ${p.name}\n${productUrl(p.slug)}`),
    '',
    'Boleh dibantu harganya?',
  ].join('\n');
