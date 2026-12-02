import { pageMeta } from '@/lib/seo';
import { ProyekPageView } from '@/views/pages';

export const metadata = pageMeta({
  title: 'Proyek, Interior & Galeri',
  description:
    'Dokumentasi proyek Escape Construction di Bali: galian pondasi, struktur, dinding, hingga finishing interior, render desain 3D, material, dan edukasi konstruksi.',
  path: '/proyek/',
  image: '/og/video-pasang-bata.jpg',
});

export default function Page() {
  return <ProyekPageView />;
}
