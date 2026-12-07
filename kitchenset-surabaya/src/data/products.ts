// DIBUAT OTOMATIS oleh scripts/surabaya-assets/build.py — jangan diedit manual.
// Sumber: foto & caption Instagram @kitchenset.surabayaaa. Foto di public/projects/<slug>/.
// specs.material = Pengerjaan, specs.dimensions = Lokasi, specs.colors = Jenis.

export type CategorySlug =
  'kitchen-set' | 'kamar-set' | 'kamar-anak' | 'wardrobe' | 'backdrop-tv' | 'kantor';

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  slug: string;
  name: string;
  category: CategorySlug;
  year: number;
  description: string;
  images: readonly [ProductImage, ...ProductImage[]];
  specs: { material: string; dimensions: string; colors: readonly string[] };
  /** Tidak dipakai: harga sesuai ukuran */
  price?: number;
  featured: boolean;
}

export const categories: readonly Category[] = [
  {
    slug: 'kitchen-set',
    name: 'Kitchen Set',
    description: 'Kitchen set custom sesuai ukuran dan bentuk dapur.',
  },
  {
    slug: 'kamar-set',
    name: 'Kamar Set',
    description: 'Dipan, headboard, lemari, dan nakas yang serasi.',
  },
  {
    slug: 'kamar-anak',
    name: 'Kamar Anak',
    description: 'Kamar set anak dengan tema dan warna favorit.',
  },
  {
    slug: 'wardrobe',
    name: 'Wardrobe & Lemari',
    description: 'Lemari pakaian dan lemari display setinggi plafon.',
  },
  {
    slug: 'backdrop-tv',
    name: 'Backdrop TV',
    description: 'Backdrop TV dan rak display ruang keluarga.',
  },
  {
    slug: 'kantor',
    name: 'Interior Kantor',
    description: 'Meja resepsionis, lemari, dan panel dinding kantor.',
  },
];

const DESC: Record<CategorySlug, string> = {
  'kitchen-set':
    'Kitchen set custom yang dibuat sesuai ukuran dapur: kabinet atas dan bawah rapi, banyak ruang simpan, dan dipasang langsung di rumah pelanggan.',
  'kamar-set':
    'Kamar set custom dengan dipan, headboard, dan lemari yang dibuat serasi agar kamar terasa rapi dan nyaman untuk beristirahat.',
  'kamar-anak':
    'Kamar set anak dengan desain ceria, ruang simpan mainan dan pakaian, serta ukuran yang pas dengan kamar.',
  wardrobe:
    'Wardrobe dan lemari custom setinggi plafon dengan pembagian rak, gantungan, dan laci sesuai kebutuhan.',
  'backdrop-tv':
    'Backdrop TV custom yang merapikan kabel dan perangkat, dilengkapi rak display dan pencahayaan agar ruang keluarga terasa hidup.',
  kantor:
    'Interior kantor custom: meja resepsionis, lemari arsip, dan panel dinding yang rapi dan sesuai identitas perusahaan.',
};

function gallery(slug: string, name: string, n: number) {
  const list = Array.from({ length: n }, (_, i) => ({
    src: `/projects/${slug}/${String(i + 1).padStart(2, '0')}.webp`,
    alt: i === 0 ? `${name} buatan Kitchenset Surabaya` : `${name}, foto ${i + 1}`,
  }));
  return [list[0]!, ...list.slice(1)] as const;
}

// [slug, nama, kategori, tahun, jumlah foto, unggulan, lokasi] — urut dari karya terbaru
const raw: readonly [string, string, CategorySlug, number, number, boolean, string][] = [
  [
    'kamar-anak-dgfau5ie5my',
    'Kamar Anak · Nov 2026 (3)',
    'kamar-anak',
    2026,
    5,
    true,
    'Surabaya & sekitarnya',
  ],
  [
    'kitchen-set-df6du6ge0ae',
    'Kitchen Set · Nov 2026 (3)',
    'kitchen-set',
    2026,
    8,
    true,
    'Surabaya & sekitarnya',
  ],
  [
    'backdrop-tv-df1sq-9k-zq',
    'Backdrop TV · Nov 2026 (3)',
    'backdrop-tv',
    2026,
    4,
    true,
    'Surabaya & sekitarnya',
  ],
  [
    'kamar-anak-dfzctnpk8p5',
    'Kamar Anak · Nov 2026 (5)',
    'kamar-anak',
    2026,
    5,
    true,
    'Surabaya & sekitarnya',
  ],
  [
    'kitchen-set-dfxj6zke3z3',
    'Kitchen Set · Nov 2026 (6)',
    'kitchen-set',
    2026,
    6,
    true,
    'Surabaya & sekitarnya',
  ],
  [
    'kitchen-set-dfojdxvkx-a',
    'Kitchen Set · Nov 2026 (8)',
    'kitchen-set',
    2026,
    1,
    false,
    'Surabaya & sekitarnya',
  ],
  [
    'kitchen-set-dfoj0uik-uz',
    'Kitchen Set · Nov 2026 (11)',
    'kitchen-set',
    2026,
    7,
    false,
    'Surabaya & sekitarnya',
  ],
  [
    'kitchen-set-dfogljxk-4y',
    'Kitchen Set · Nov 2026 (12)',
    'kitchen-set',
    2026,
    5,
    false,
    'Surabaya & sekitarnya',
  ],
  [
    'kitchen-set-dfb7fmvkx7x',
    'Kitchen Set · Okt 2026 (2)',
    'kitchen-set',
    2026,
    5,
    false,
    'Surabaya & sekitarnya',
  ],
  [
    'kantor-detzwywe8qc',
    'Interior Kantor · Okt 2026 (3)',
    'kantor',
    2026,
    8,
    true,
    'Surabaya & sekitarnya',
  ],
  [
    'kamar-anak-dd-n418kwxo',
    'Kamar Anak · Okt 2026 (3)',
    'kamar-anak',
    2026,
    9,
    false,
    'Surabaya & sekitarnya',
  ],
  [
    'kamar-set-dd5el9pk-lq',
    'Kamar Set · Sep 2026 (3)',
    'kamar-set',
    2026,
    5,
    true,
    'Surabaya & sekitarnya',
  ],
  [
    'wardrobe-dd3nggkz3np',
    'Wardrobe & Lemari · Sep 2026',
    'wardrobe',
    2026,
    1,
    true,
    'Surabaya & sekitarnya',
  ],
  [
    'wardrobe-dd3nbvfe7qt',
    'Wardrobe & Lemari · Sep 2026 (3)',
    'wardrobe',
    2026,
    2,
    true,
    'Surabaya & sekitarnya',
  ],
  [
    'wardrobe-dd18hpbk7jl',
    'Wardrobe & Lemari · Sep 2026 (4)',
    'wardrobe',
    2026,
    3,
    false,
    'Surabaya & sekitarnya',
  ],
  [
    'kitchen-set-dd17yxle-o4',
    'Kitchen Set · Sep 2026',
    'kitchen-set',
    2026,
    2,
    false,
    'Surabaya & sekitarnya',
  ],
  [
    'kitchen-set-dd17gg8e6cv',
    'Kitchen Set · Sep 2026 (2)',
    'kitchen-set',
    2026,
    2,
    false,
    'Surabaya & sekitarnya',
  ],
  [
    'backdrop-tv-dd0htv-z-tq',
    'Backdrop TV · Sep 2026',
    'backdrop-tv',
    2026,
    1,
    true,
    'Surabaya & sekitarnya',
  ],
  [
    'backdrop-tv-dd0aunke6qp',
    'Backdrop TV · Sep 2026 (3)',
    'backdrop-tv',
    2026,
    5,
    false,
    'Surabaya & sekitarnya',
  ],
  [
    'kitchen-set-ddq5svqk3cv',
    'Kitchen Set · Sep 2026 (5)',
    'kitchen-set',
    2026,
    4,
    false,
    'Surabaya & sekitarnya',
  ],
  [
    'kitchen-set-ddvoiykk16i',
    'Kitchen Set · Sep 2026 (8)',
    'kitchen-set',
    2026,
    7,
    false,
    'Surabaya & sekitarnya',
  ],
  [
    'wardrobe-ddnnh9te-2k',
    'Wardrobe & Lemari · Sep 2026 (5)',
    'wardrobe',
    2026,
    4,
    false,
    'Surabaya & sekitarnya',
  ],
  [
    'kitchen-set-ddnnykekwah',
    'Kitchen Set · Sep 2026 (9)',
    'kitchen-set',
    2026,
    2,
    false,
    'Surabaya & sekitarnya',
  ],
  [
    'kamar-set-ddnno5keywq',
    'Kamar Set · Sep 2026 (4)',
    'kamar-set',
    2026,
    2,
    true,
    'Surabaya & sekitarnya',
  ],
];

const products: readonly Product[] = raw.map(
  ([slug, name, category, year, n, featured, where]) => ({
    slug,
    name,
    category,
    year,
    description: DESC[category],
    images: gallery(slug, name, n),
    specs: {
      material: 'Custom sesuai ukuran ruang',
      dimensions: where,
      colors: [categories.find((c) => c.slug === category)!.name],
    },
    featured,
  }),
);

export function getAllProducts(): readonly Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): readonly Product[] {
  return products.filter((p) => p.featured);
}

/** Kategori yang memiliki minimal satu karya */
export function getCategories(): readonly Category[] {
  return categories.filter((c) => products.some((p) => p.category === c.slug));
}

export function getCategory(slug: CategorySlug): Category {
  return categories.find((c) => c.slug === slug)!;
}
