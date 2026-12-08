// Pengelompokan produk per ruangan untuk section "Pilih Ruang" di beranda.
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
    id: 'pintu-utama',
    name: 'Pintu Utama',
    tagline: 'Pintu kupu tarung dan panel yang menyambut tamu',
    products: [
      'pintu-dahkblnmt7g',
      'pintu-dmopu8-to3-',
      'pintu-dpfhrlqkehe',
      'pintu-dqsohlpkn-t',
      'pintu-dfipy15h7oo',
    ],
  },
  {
    id: 'pintu-ukir',
    name: 'Pintu Ukir & Motif',
    tagline: 'Detail ukir dan motif yang berkarakter',
    products: [
      'pintu-dz4tcarghrh',
      'pintu-dfowzy7mstl',
      'pintu-dqjxbhydctp',
      'pintu-dr-gemtgrvb',
      'pintu-ducfzzdgntw',
    ],
  },
  {
    id: 'pintu-minimalis',
    name: 'Pintu Minimalis',
    tagline: 'Tampilan modern untuk kamar dan rumah masa kini',
    products: [
      'pintu-duhfm2yizmy',
      'pintu-dopc4laazq3',
      'pintu-dxoce8qceik',
      'pintu-dfywkvfbmcr',
      'pintu-dtharvldfdz',
    ],
  },
  {
    id: 'kusen-jendela',
    name: 'Kusen & Jendela',
    tagline: 'Kusen presisi dan jendela kaca dari jati perhutani',
    products: [
      'kusen-daugowruqtd',
      'kusen-dbkucbmdlun',
      'kusen-dzmfq5dmx9f',
      'jendela-dt1rw8miyha',
      'jendela-dyoheibggih',
    ],
  },
  {
    id: 'bahan',
    name: 'Bahan & Workshop',
    tagline: 'Dari kayu gelondong sampai papan siap olah',
    products: [
      'bahan-dpkodigcezp',
      'bahan-domr7goasbc',
      'bahan-dapcgcemvez',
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
