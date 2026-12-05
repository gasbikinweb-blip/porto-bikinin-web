// Pengelompokan karya per ruang untuk section "Pilih Ruang".
// DIBUAT OTOMATIS oleh scripts/jagat-assets/build.py.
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
      'kitchen-set-dgdb6gmauss',
      'kitchen-set-dfhirbqgb8i',
      'kitchen-set-de9q2aaasz7',
      'kitchen-set-deeapxsaaje',
      'kitchen-set-ddje5ctgfxj',
    ],
  },
  {
    id: 'kamar',
    name: 'Kamar Tidur',
    tagline: 'Tenang untuk istirahat yang nyenyak',
    products: [
      'kamar-set-dfo-od0gwxp',
      'kamar-set-de4eoffgqmy',
      'kamar-set-ddokfregwdy',
      'kamar-set-dc8p1slgbv8',
      'kamar-set-dbifz-hidif',
    ],
  },
  {
    id: 'kamar-anak',
    name: 'Kamar Anak',
    tagline: 'Ceria, aman, dan banyak ruang simpan',
    products: [
      'kamar-anak-dgfgqade3ql',
      'kamar-anak-dgstcnbgvud',
      'kamar-anak-dgnkrp7ijvq',
      'kamar-anak-dgh-ow5gtom',
      'kamar-anak-df1dqlngwna',
    ],
  },
  {
    id: 'ruang-keluarga',
    name: 'Ruang Keluarga',
    tagline: 'Hangat untuk bersantai bersama',
    products: [
      'backdrop-tv-dfoq--wgukh',
      'backdrop-tv-dcokbr7gtwd',
      'backdrop-tv-dch9ka-awcw',
      'backdrop-tv-dbsku4wgsof',
      'backdrop-tv-da2zaqfgdhf',
    ],
  },
  {
    id: 'lemari',
    name: 'Lemari & Lainnya',
    tagline: 'Ruang simpan setinggi plafon',
    products: [
      'wardrobe-dgntduaifnr',
      'wardrobe-df7ldllgvdb',
      'wardrobe-dfdgy6egvrm',
      'wardrobe-dfmvrdsaaqa',
      'wardrobe-degl499grua',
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
