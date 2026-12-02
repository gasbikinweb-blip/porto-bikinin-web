import { pageMeta } from '@/lib/seo';
import { LayananPageView } from '@/views/pages';

export const metadata = pageMeta({
  title: 'Layanan Konstruksi, Desain & RAB',
  description:
    'Layanan Escape Construction di Bali: perencanaan bangunan, desain & gambar kerja, RAB & estimasi biaya, pelaksanaan konstruksi, pengawasan proyek, dan renovasi.',
  path: '/layanan/',
  image: '/og/video-dinding-kolom.jpg',
});

export default function Page() {
  return <LayananPageView />;
}
