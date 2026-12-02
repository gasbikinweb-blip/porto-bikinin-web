import { pageMeta } from '@/lib/seo';
import { HomePageView } from '@/views/pages';

export const metadata = pageMeta({
  absoluteTitle: 'Escape Construction | Kontraktor, Desain & RAB Bangunan di Bali',
  description:
    'Escape Construction melayani perencanaan, desain, RAB, pengawasan, dan pelaksanaan konstruksi di seluruh Bali: rumah, kost, kafe, kantor, renovasi, dan interior.',
  path: '/',
  image: '/og/video-hero.jpg',
});

export default function Page() {
  return <HomePageView />;
}
