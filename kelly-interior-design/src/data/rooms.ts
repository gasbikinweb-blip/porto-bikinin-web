// Pengelompokan karya per ruang untuk section "Pilih Ruang".
// DIBUAT OTOMATIS oleh scripts/kelly-assets/build.py.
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
      'kitchen-set-df9xpb5h8oj',
      'kitchen-set-dezbcf7mbmp',
      'kitchen-set-derpl1umgyj',
      'kitchen-set-demf7g0gavg',
      'kitchen-set-derpif4k6ig',
    ],
  },
  {
    id: 'kamar',
    name: 'Kamar Tidur',
    tagline: 'Tenang untuk istirahat yang nyenyak',
    products: [
      'kamar-set-df-46rkmop8',
      'kamar-set-df4zryimkun',
      'kamar-set-dfrwshcgfx6',
      'kamar-set-dfhoa-hgfi9',
      'kamar-set-de4k-rwghli',
    ],
  },
  {
    id: 'kamar-anak',
    name: 'Kamar Anak',
    tagline: 'Ceria, aman, dan banyak ruang simpan',
    products: [
      'kamar-anak-dfyg6dnmai-',
      'kamar-anak-dfwltq9gbzu',
      'kamar-anak-dfo7lxsglhv',
      'kamar-anak-dfmzydhgpcn',
      'kamar-anak-de6lnrzmjf8',
    ],
  },
  {
    id: 'ruang-keluarga',
    name: 'Ruang Keluarga',
    tagline: 'Hangat untuk bersantai bersama',
    products: [
      'backdrop-tv-df66dydmdjh',
      'backdrop-tv-dewfsjgghc9',
      'backdrop-tv-deoygmjgdfc',
      'backdrop-tv-dd3pzgsexqa',
      'backdrop-tv-dcvq0jcgivk',
    ],
  },
  {
    id: 'lemari',
    name: 'Lemari & Dinding',
    tagline: 'Ruang simpan dan dinding yang tertata',
    products: [
      'wallpanel-dehm0aae7yr',
      'wardrobe-dd82nn1e-th',
      'lainnya-dyj2johj7yu',
      'wardrobe-duiuk4nd8y3',
      'lainnya-dufaww7dzfx',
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
