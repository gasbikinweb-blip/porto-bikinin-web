// DIBUAT OTOMATIS oleh scripts/kelly-assets/build.py — jangan diedit manual.
// Sumber: foto & caption Instagram @jasa_kitchen_set_minimalis. Foto di public/projects/<slug>/.
// specs.material = Pengerjaan, specs.dimensions = Lokasi, specs.colors = Jenis.

export type CategorySlug =
  'kitchen-set' | 'kamar-set' | 'kamar-anak' | 'wardrobe' | 'backdrop-tv' | 'wallpanel' | 'lainnya';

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
    slug: 'wallpanel',
    name: 'Wall Panel & Partisi',
    description: 'Wall panel, partisi, dan kaca cermin dekoratif.',
  },
  {
    slug: 'lainnya',
    name: 'Meja & Interior Lain',
    description: 'Meja kerja, altar, kabinet bawah tangga, dan interior kantor.',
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
  wallpanel:
    'Wall panel, partisi ruang, dan kombinasi kaca cermin yang membuat dinding kosong jadi titik fokus ruangan.',
  lainnya:
    'Furnitur custom lainnya, mulai dari meja kerja, altar, kabinet bawah tangga, hingga interior kantor, dibuat sesuai ukuran ruang.',
};

function gallery(slug: string, name: string, n: number) {
  const list = Array.from({ length: n }, (_, i) => ({
    src: `/projects/${slug}/${String(i + 1).padStart(2, '0')}.webp`,
    alt: i === 0 ? `${name} buatan Kelly Interior Design` : `${name}, foto ${i + 1}`,
  }));
  return [list[0]!, ...list.slice(1)] as const;
}

// [slug, nama, kategori, tahun, jumlah foto, unggulan, lokasi] — urut dari karya terbaru
const raw: readonly [string, string, CategorySlug, number, number, boolean, string][] = [
  ['kamar-set-df-46rkmop8', 'Kamar Set · Nov 2026 (2)', 'kamar-set', 2026, 5, true, 'Bekasi'],
  ['kitchen-set-df9xpb5h8oj', 'Kitchen Set · Nov 2026 (2)', 'kitchen-set', 2026, 4, true, 'Bekasi'],
  [
    'backdrop-tv-df66dydmdjh',
    'Backdrop TV · Nov 2026 (2)',
    'backdrop-tv',
    2026,
    3,
    true,
    'Karawang Barat',
  ],
  [
    'kamar-set-df4zryimkun',
    'Kamar Set · Nov 2026 (4)',
    'kamar-set',
    2026,
    5,
    true,
    'Karawang Barat',
  ],
  [
    'kamar-anak-dfyg6dnmai-',
    'Kamar Anak · Nov 2026 (2)',
    'kamar-anak',
    2026,
    5,
    true,
    'Karawang Barat',
  ],
  [
    'kamar-anak-dfwltq9gbzu',
    'Kamar Anak · Nov 2026 (4)',
    'kamar-anak',
    2026,
    6,
    true,
    'Karawang Barat',
  ],
  ['kamar-set-dfrwshcgfx6', 'Kamar Set · Nov 2026 (6)', 'kamar-set', 2026, 3, false, 'Bekasi'],
  ['kamar-anak-dfo7lxsglhv', 'Kamar Anak · Nov 2026 (6)', 'kamar-anak', 2026, 3, false, 'Bekasi'],
  ['kamar-anak-dfmzydhgpcn', 'Kamar Anak · Nov 2026 (8)', 'kamar-anak', 2026, 3, false, 'Bekasi'],
  ['kamar-set-dfhoa-hgfi9', 'Kamar Set · Nov 2026 (8)', 'kamar-set', 2026, 3, false, 'Bekasi'],
  [
    'kamar-anak-de6lnrzmjf8',
    'Kamar Anak · Okt 2026 (2)',
    'kamar-anak',
    2026,
    3,
    false,
    'Bekasi Barat',
  ],
  [
    'kamar-set-de4k-rwghli',
    'Kamar Set · Okt 2026 (2)',
    'kamar-set',
    2026,
    3,
    false,
    'Bekasi Barat',
  ],
  [
    'kamar-set-de1hufkmmjy',
    'Kamar Set · Okt 2026 (4)',
    'kamar-set',
    2026,
    5,
    false,
    'Bekasi Utara',
  ],
  [
    'kitchen-set-dezbcf7mbmp',
    'Kitchen Set · Okt 2026 (2)',
    'kitchen-set',
    2026,
    4,
    true,
    'Bekasi Utara',
  ],
  ['backdrop-tv-dewfsjgghc9', 'Backdrop TV · Okt 2026', 'backdrop-tv', 2026, 2, true, 'Bekasi'],
  [
    'kitchen-set-derpl1umgyj',
    'Kitchen Set · Okt 2026 (4)',
    'kitchen-set',
    2026,
    4,
    false,
    'Bekasi Utara',
  ],
  [
    'backdrop-tv-deoygmjgdfc',
    'Backdrop TV · Okt 2026 (4)',
    'backdrop-tv',
    2026,
    2,
    false,
    'Bekasi Utara',
  ],
  [
    'kitchen-set-demf7g0gavg',
    'Kitchen Set · Okt 2026 (6)',
    'kitchen-set',
    2026,
    3,
    false,
    'Bekasi',
  ],
  ['kamar-set-degujp0mehi', 'Kamar Set · Okt 2026 (6)', 'kamar-set', 2026, 3, false, 'Bekasi'],
  ['kamar-anak-debx7ajk6k6', 'Kamar Anak · Okt 2026 (4)', 'kamar-anak', 2026, 2, false, 'Bekasi'],
  [
    'kitchen-set-derpif4k6ig',
    'Kitchen Set · Okt 2026 (8)',
    'kitchen-set',
    2026,
    5,
    false,
    'Bekasi',
  ],
  [
    'wallpanel-dehm0aae7yr',
    'Wall Panel & Partisi · Okt 2026 (2)',
    'wallpanel',
    2026,
    2,
    true,
    'Bekasi',
  ],
  ['kamar-anak-deeijywk4nr', 'Kamar Anak · Okt 2026 (6)', 'kamar-anak', 2026, 2, false, 'Bekasi'],
  [
    'kitchen-set-decdcycey4k',
    'Kitchen Set · Okt 2026 (10)',
    'kitchen-set',
    2026,
    2,
    false,
    'Bekasi',
  ],
  ['wardrobe-dd82nn1e-th', 'Wardrobe & Lemari · Okt 2026 (2)', 'wardrobe', 2026, 3, true, 'Bekasi'],
  [
    'backdrop-tv-dd3pzgsexqa',
    'Backdrop TV · Sep 2026 (2)',
    'backdrop-tv',
    2026,
    3,
    false,
    'Bekasi',
  ],
  [
    'kitchen-set-ddjfmdakxfi',
    'Kitchen Set · Sep 2026 (2)',
    'kitchen-set',
    2026,
    3,
    false,
    'Bekasi',
  ],
  ['kitchen-set-ddq8jgmew6d', 'Kitchen Set · Sep 2026 (4)', 'kitchen-set', 2026, 5, false, 'Bogor'],
  [
    'backdrop-tv-dcvq0jcgivk',
    'Backdrop TV · Sep 2026 (4)',
    'backdrop-tv',
    2026,
    3,
    false,
    'Bekasi',
  ],
  ['kitchen-set-dasck0xmjiv', 'Kitchen Set · Jul 2026', 'kitchen-set', 2026, 3, false, 'Cikarang'],
  ['kitchen-set-dakysdzgle8', 'Kitchen Set · Jul 2026 (2)', 'kitchen-set', 2026, 4, false, 'Bogor'],
  ['backdrop-tv-dafjxgwmpim', 'Backdrop TV · Jul 2026', 'backdrop-tv', 2026, 3, false, 'Bekasi'],
  ['kitchen-set-dzxvbphpxty', 'Kitchen Set · Jun 2026 (2)', 'kitchen-set', 2026, 1, false, 'Bogor'],
  ['kitchen-set-dzhwfcmvmw8', 'Kitchen Set · Jun 2026 (3)', 'kitchen-set', 2026, 1, false, 'Bogor'],
  ['kitchen-set-dyzhcoxmmz1', 'Kitchen Set · Mei 2026', 'kitchen-set', 2026, 3, false, 'Bogor'],
  ['lainnya-dyj2johj7yu', 'Meja & Interior Lain · Mei 2026', 'lainnya', 2026, 2, true, 'Bekasi'],
  [
    'backdrop-tv-dyesd2md-96',
    'Backdrop TV · Mei 2026',
    'backdrop-tv',
    2026,
    3,
    false,
    'Harapan Indah Bekasi',
  ],
  [
    'backdrop-tv-dycnfu9d2cd',
    'Backdrop TV · Mei 2026 (2)',
    'backdrop-tv',
    2026,
    6,
    false,
    'Bekasi',
  ],
  [
    'kitchen-set-dvdchevd8kf',
    'Kitchen Set · Mar 2026 (2)',
    'kitchen-set',
    2026,
    4,
    false,
    'Harapan Indah Bekasi',
  ],
  [
    'backdrop-tv-dva119kdxdu',
    'Backdrop TV · Mar 2026 (2)',
    'backdrop-tv',
    2026,
    2,
    false,
    'Bekasi',
  ],
  ['wardrobe-duiuk4nd8y3', 'Wardrobe & Lemari · Feb 2026 (2)', 'wardrobe', 2026, 3, true, 'Bekasi'],
  [
    'kitchen-set-dufv4qham91',
    'Kitchen Set · Feb 2026 (2)',
    'kitchen-set',
    2026,
    3,
    false,
    'Bekasi',
  ],
  [
    'lainnya-dufaww7dzfx',
    'Meja & Interior Lain · Jan 2026 (2)',
    'lainnya',
    2026,
    4,
    true,
    'Kota Bekasi',
  ],
  ['kamar-set-dt71pflj6a7', 'Kamar Set · Jan 2026 (2)', 'kamar-set', 2026, 2, false, 'Bekasi'],
  [
    'wardrobe-dtpvgfkd75j',
    'Wardrobe & Lemari · Jan 2026 (2)',
    'wardrobe',
    2026,
    4,
    false,
    'Tangerang',
  ],
  [
    'kitchen-set-dtnb31ljwaj',
    'Kitchen Set · Jan 2026 (2)',
    'kitchen-set',
    2026,
    4,
    false,
    'Tangerang',
  ],
  [
    'lainnya-dtfcsp7j1yc',
    'Meja & Interior Lain · Jan 2026 (5)',
    'lainnya',
    2026,
    2,
    false,
    'Lippo Cikarang',
  ],
  [
    'lainnya-dtfblh4j5tr',
    'Meja & Interior Lain · Jan 2026 (6)',
    'lainnya',
    2026,
    2,
    false,
    'Lippo Cikarang',
  ],
  [
    'kitchen-set-dtai-bij-iy',
    'Kitchen Set · Jan 2026 (4)',
    'kitchen-set',
    2026,
    4,
    false,
    'Lippo Cikarang',
  ],
  [
    'kitchen-set-dr4jgmgd-5f',
    'Kitchen Set · Des 2025 (3)',
    'kitchen-set',
    2025,
    4,
    false,
    'Kota Bekasi',
  ],
  [
    'backdrop-tv-drrgj6jd9a1',
    'Backdrop TV · Nov 2025 (2)',
    'backdrop-tv',
    2025,
    4,
    false,
    'Kota Bekasi',
  ],
  ['backdrop-tv-dp5-v07d3p-', 'Backdrop TV · Okt 2025', 'backdrop-tv', 2025, 3, false, 'Bekasi'],
  ['wardrobe-dpvsy29j1-e', 'Wardrobe & Lemari · Okt 2025', 'wardrobe', 2025, 3, false, 'Cikarang'],
  [
    'wallpanel-dplzvsgj7p2',
    'Wall Panel & Partisi · Sep 2025',
    'wallpanel',
    2025,
    3,
    true,
    'Bekasi',
  ],
  [
    'kitchen-set-dov7nv8d6-x',
    'Kitchen Set · Sep 2025 (4)',
    'kitchen-set',
    2025,
    6,
    false,
    'Bekasi',
  ],
  ['kitchen-set-dn-j1hnd56c', 'Kitchen Set · Agu 2025', 'kitchen-set', 2025, 3, false, 'Bekasi'],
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
