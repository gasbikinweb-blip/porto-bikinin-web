import { pageMeta } from '@/lib/seo';
import { KontakPageView } from '@/views/pages';

export const metadata = pageMeta({
  title: 'Kontak & Konsultasi Gratis',
  description:
    'Hubungi Escape Construction lewat WhatsApp 0858-1240-8649 atau email. Konsultasi gratis untuk bangun rumah, kost, kafe, kantor, dan renovasi di seluruh Bali.',
  path: '/kontak/',
  image: '/og/video-hero.jpg',
});

export default function Page() {
  return <KontakPageView />;
}
