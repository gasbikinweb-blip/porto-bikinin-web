// Halaman "bagikan" per item: /lihat/<key>/
// Tiap halaman punya gambar preview sendiri (og:image) supaya saat link dikirim lewat WhatsApp
// muncul kartu bergambar. Halaman itu lalu langsung membuka website utama di modal item tersebut.
import { edukasi, services, steps } from './content';
import { interiorItems, videos } from './media';
import { site } from './site';

export const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, 'dan')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** /video/sloof.webp -> /og/video-sloof.jpg (dibuat oleh scripts/escape-assets/build-og.py) */
export const ogImage = (src: string) =>
  `/og/${src
    .replace(/^\//, '')
    .replace(/\//g, '-')
    .replace(/\.webp$/, '.jpg')}`;

export type ShareItem = { key: string; title: string; description: string; image: string };

export const keys = {
  proyek: (title: string) => `proyek-${slug(title)}`,
  interior: (title: string) => `interior-${slug(title)}`,
  layanan: (title: string) => `layanan-${slug(title)}`,
  edukasi: (title: string) => `edukasi-${slug(title)}`,
  langkah: (title: string) => `langkah-${slug(title)}`,
};

/** Link yang dikirim di pesan WhatsApp */
export const shareUrl = (key: string) => `${site.url}/lihat/${key}/`;

export const shareItems: ShareItem[] = [
  ...videos.map((m) => ({
    key: keys.proyek(m.title),
    title: m.title,
    description: m.text,
    image: ogImage(m.thumb),
  })),
  ...interiorItems.map((m) => ({
    key: keys.interior(m.title),
    title: m.title,
    description: m.text,
    image: ogImage(m.thumb),
  })),
  ...services.map((s) => ({
    key: keys.layanan(s.title),
    title: s.title,
    description: s.text,
    image: ogImage(s.img),
  })),
  ...edukasi.map((e) => ({
    key: keys.edukasi(e.title),
    title: e.title,
    description: e.text,
    image: ogImage(e.slides[0]!),
  })),
  ...steps.map((s, i) => ({
    key: keys.langkah(s.title),
    title: `Langkah ${i + 1}: ${s.title}`,
    description: s.text,
    image: ogImage('/video/hero.webp'),
  })),
];
