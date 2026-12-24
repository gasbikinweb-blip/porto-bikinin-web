import { pageMeta } from '@/lib/seo';
import { PekerjaanPageView } from '@/views/pages';

export const metadata = pageMeta({
  title: '100 Pekerjaan Bangunan & Interior',
  description:
    'Katalog 100 pekerjaan bangunan di Bali: perencanaan, pondasi, struktur, dinding, atap, instalasi, dan interior. Lengkap dengan satuan RAB dan penentu biayanya.',
  path: '/pekerjaan/',
  image: '/og/video-pasang-bata.jpg',
});

export default function Page() {
  return <PekerjaanPageView />;
}
