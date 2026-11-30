import { pageMeta } from '@/lib/seo';
import { HomeView } from '@/views/HomeView';

export const metadata = pageMeta({
  absoluteTitle: 'Escape Construction | Kontraktor, Desain & RAB Bangunan di Bali',
  description:
    'Escape Construction melayani perencanaan, desain, RAB, pengawasan, dan pelaksanaan konstruksi di seluruh Bali: rumah, kost, kafe, kantor, renovasi, dan interior.',
  path: '/',
  image: '/video/site-inspection.webp',
});

export default function HomePage() {
  return <HomeView />;
}
