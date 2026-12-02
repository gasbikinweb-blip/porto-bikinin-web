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

// Postingan Instagram asal tiap aset (kode diambil dari nama folder di assets_baru/)
const IG_POSTS: [match: string, code: string][] = [
  ['/video/site-inspection', 'DfO5CoGRCwk'],
  ['/video/pengecoran-sloof', 'Dfhc6QjRDRw'],
  ['/video/pembesian', 'Df4anJpxge2'],
  ['/images/interior/0', 'Df1P9pBIJJg'],
  ['/images/edukasi/teknik-sipil/', 'DXyBe1MGdzt'],
  ['/images/edukasi/pondasi-batu-kali/', 'DXyzxHLGfoD'],
  ['/images/edukasi/pondasi-volume/', 'DXy0MKymR43'],
  ['/images/edukasi/kerusakan-gempa/', 'Dckju_mIFx1'],
  ['/images/edukasi/komponen-tangga/', 'Dcz4j0_IORJ'],
];

/** Link Instagram: ke postingan asal bila diketahui, selain itu ke profil */
export function igLink(src: string): { href: string; post: boolean } {
  const hit = IG_POSTS.find(([m]) => src.startsWith(m));
  return hit
    ? { href: `https://www.instagram.com/p/${hit[1]}/`, post: true }
    : { href: site.social.instagram, post: false };
}
