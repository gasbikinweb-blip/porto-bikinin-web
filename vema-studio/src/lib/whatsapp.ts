import { siteConfig } from './config';

// Satu-satunya pembuat link WhatsApp; semua tombol WA memakai fungsi ini
export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${siteConfig.waNumber}?text=${encodeURIComponent(message)}`;
}

export const generalMessage = `Halo ${siteConfig.name}, saya ingin konsultasi desain. Boleh dibantu?`;

/** Link langsung ke modal karya di halaman utama */
export const karyaUrl = (slug: string) => new URL(`/#karya-${slug}`, siteConfig.url).href;
