import { pageMeta } from '@/lib/seo';
import { TentangPageView } from '@/views/pages';

export const metadata = pageMeta({
  title: 'Tentang Kami',
  description:
    'Profil Escape Construction: jasa konstruksi, perencanaan bangunan, dan desain arsitektur di Bali. Visi, misi, filosofi Plan Right, Build with Confidence, dan cara kerja kami.',
  path: '/tentang/',
  image: '/og/video-sloof.jpg',
});

export default function Page() {
  return <TentangPageView />;
}
