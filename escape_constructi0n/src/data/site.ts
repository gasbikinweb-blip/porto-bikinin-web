import type { L } from '@/i18n';
import { config, formatWaNumber } from '@/lib/config';

// Data identitas Escape Construction. Sumber: assets_baru/informasi.txt + caption Instagram/Threads.
export const site = {
  name: config.siteName,
  url: config.siteUrl,
  tagline: 'Building with Purpose. Creating with Integrity.',
  description:
    'Escape Construction: jasa perencanaan, desain, RAB, pengawasan, dan pelaksanaan konstruksi di Bali. Bangun rumah, kost, kafe, kantor, renovasi, hingga interior dengan biaya yang transparan.',
  city: 'Bali',
  cityL: { id: 'Bali', en: 'Bali' } satisfies L,
  email: 'escapeconstruction17@gmail.com',
  serviceArea: ['Denpasar', 'Badung', 'Gianyar', 'Tabanan', 'Nusa Dua', 'Seluruh Bali'],
  whatsapp: [{ number: config.waNumber, label: formatWaNumber(config.waNumber) }],
  social: {
    instagram: 'https://www.instagram.com/escape_constructi0n/',
    threads: 'https://www.threads.com/@escape_constructi0n',
  },
  hashtags: ['#EscapeConstruction', '#EdukasiKonstruksi', '#KontraktorBali'],
} as const;
