// Pengelompokan proyek per jenis bangunan untuk section "Pilih Jenis Bangunan" di beranda.
// Cukup isi slug produk dari src/data/products.ts; satu produk boleh muncul di beberapa ruangan.
import { getCategory, getProductBySlug } from './products';

type RoomConfig = {
  id: string;
  name: string;
  tagline: string;
  products: readonly string[];
};

const roomConfigs: readonly RoomConfig[] = [
  {
    id: 'rumah',
    name: 'Rumah Tinggal',
    tagline: 'Renovasi dan bangun rumah impian',
    products: ['bs-house', 'k-house', 't-house', 'rumah-modern-minimalis', 'girl-house', 'x-house'],
  },
  {
    id: 'usaha',
    name: 'Kafe & Usaha',
    tagline: 'Ruang usaha yang menarik pengunjung',
    products: [
      'warkop-aceh-utara',
      'coffee-shop-bireuen',
      'cafe-japandi',
      'optik-rey',
      'atariki-bireuen',
    ],
  },
  {
    id: 'kesehatan',
    name: 'Klinik & Lab',
    tagline: 'Bersih, terang, dan nyaman untuk pasien',
    products: ['bio-lab-banda-aceh', 'bio-fit-sigli', 'bio-care-langsa'],
  },
  {
    id: 'hunian-sewa',
    name: 'Kos & Guesthouse',
    tagline: 'Hunian sewa yang efisien dan diminati',
    products: ['kos-restu', 'kos-dua-lantai', 'guesthouse-lhongraya'],
  },
  {
    id: 'kamar',
    name: 'Kamar & Interior',
    tagline: 'Tenang untuk istirahat, rapi untuk aktivitas',
    products: [
      'sb-bedroom',
      'bedroom-minimalis',
      'eh-house-bedroom',
      'walk-in-closet',
      'kitchen-ablution',
    ],
  },
];

export type RoomItem = {
  slug: string;
  name: string;
  category: string;
  description: string;
  image: { src: string; alt: string };
  material: string;
  dimensions: string;
};

export type Room = {
  id: string;
  name: string;
  tagline: string;
  items: RoomItem[];
};

/** Data ringkas (serializable) untuk dikirim ke client component */
export function getRooms(): Room[] {
  return roomConfigs
    .map((room) => ({
      id: room.id,
      name: room.name,
      tagline: room.tagline,
      items: room.products.flatMap((slug) => {
        const p = getProductBySlug(slug);
        if (!p) return [];
        return [
          {
            slug: p.slug,
            name: p.name,
            category: getCategory(p.category).name,
            description: p.description,
            image: p.images[0],
            material: p.specs.material,
            dimensions: p.specs.dimensions,
          },
        ];
      }),
    }))
    .filter((room) => room.items.length > 0);
}
