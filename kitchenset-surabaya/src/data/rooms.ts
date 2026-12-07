// Pengelompokan karya per ruang untuk section "Pilih Ruang".
// DIBUAT OTOMATIS oleh scripts/surabaya-assets/build.py.
import { getCategory, getProductBySlug } from './products';

type RoomConfig = {
  id: string;
  name: string;
  tagline: string;
  products: readonly string[];
};

const roomConfigs: readonly RoomConfig[] = [
  {
    id: 'dapur',
    name: 'Dapur',
    tagline: 'Rapi, lega, dan enak dipakai masak',
    products: [
      'kitchen-set-df6du6ge0ae',
      'kitchen-set-dfxj6zke3z3',
      'kitchen-set-dfojdxvkx-a',
      'kitchen-set-dfoj0uik-uz',
      'kitchen-set-dfogljxk-4y',
    ],
  },
  {
    id: 'kamar',
    name: 'Kamar Tidur',
    tagline: 'Tenang untuk istirahat yang nyenyak',
    products: ['kamar-set-dd5el9pk-lq', 'kamar-set-ddnno5keywq'],
  },
  {
    id: 'kamar-anak',
    name: 'Kamar Anak',
    tagline: 'Ceria, aman, dan banyak ruang simpan',
    products: ['kamar-anak-dgfau5ie5my', 'kamar-anak-dfzctnpk8p5', 'kamar-anak-dd-n418kwxo'],
  },
  {
    id: 'ruang-keluarga',
    name: 'Ruang Keluarga',
    tagline: 'Hangat untuk bersantai bersama',
    products: ['backdrop-tv-df1sq-9k-zq', 'backdrop-tv-dd0htv-z-tq', 'backdrop-tv-dd0aunke6qp'],
  },
  {
    id: 'lemari',
    name: 'Lemari & Kantor',
    tagline: 'Ruang simpan yang tertata rapi',
    products: [
      'kantor-detzwywe8qc',
      'wardrobe-dd3nggkz3np',
      'wardrobe-dd3nbvfe7qt',
      'wardrobe-dd18hpbk7jl',
      'wardrobe-ddnnh9te-2k',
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
