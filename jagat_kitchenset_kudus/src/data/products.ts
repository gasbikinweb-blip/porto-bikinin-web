// DIBUAT OTOMATIS oleh scripts/jagat-assets/build.py — jangan diedit manual.
// Sumber: foto & caption Instagram @jagat_kitchenset_kudus. Foto di public/projects/<slug>/.
// specs.material = Pengerjaan, specs.dimensions = Lokasi, specs.colors = Jenis.

export type CategorySlug =
  'kitchen-set' | 'kamar-set' | 'kamar-anak' | 'wardrobe' | 'backdrop-tv' | 'lainnya';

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
    slug: 'lainnya',
    name: 'Meja & Interior Lain',
    description: 'Meja kerja, meja rias, dan interior toko.',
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
  lainnya:
    'Furnitur custom lainnya, mulai dari meja kerja, meja rias, hingga interior toko, dibuat sesuai ukuran ruang.',
};

function gallery(slug: string, name: string, n: number) {
  const list = Array.from({ length: n }, (_, i) => ({
    src: `/projects/${slug}/${String(i + 1).padStart(2, '0')}.webp`,
    alt: i === 0 ? `${name} buatan Jagat Kitchenset Kudus` : `${name}, foto ${i + 1}`,
  }));
  return [list[0]!, ...list.slice(1)] as const;
}

// [slug, nama, kategori, tahun, jumlah foto, unggulan] — urut dari karya terbaru
const raw: readonly [string, string, CategorySlug, number, number, boolean][] = [
  ['kamar-anak-dgfgqade3ql', 'Kamar Anak · Des 2026', 'kamar-anak', 2026, 9, true],
  ['kamar-anak-dgstcnbgvud', 'Kamar Anak · Nov 2026', 'kamar-anak', 2026, 5, true],
  ['wardrobe-dgntduaifnr', 'Wardrobe & Lemari · Nov 2026', 'wardrobe', 2026, 2, true],
  ['kamar-anak-dgnkrp7ijvq', 'Kamar Anak · Nov 2026 (2)', 'kamar-anak', 2026, 3, false],
  ['kamar-anak-dgh-ow5gtom', 'Kamar Anak · Nov 2026 (3)', 'kamar-anak', 2026, 7, false],
  ['kitchen-set-dgdb6gmauss', 'Kitchen Set · Nov 2026', 'kitchen-set', 2026, 2, true],
  ['wardrobe-df7ldllgvdb', 'Wardrobe & Lemari · Nov 2026 (2)', 'wardrobe', 2026, 6, true],
  ['kamar-anak-df1dqlngwna', 'Kamar Anak · Nov 2026 (4)', 'kamar-anak', 2026, 4, false],
  ['kamar-anak-df11yy0arcy', 'Kamar Anak · Nov 2026 (5)', 'kamar-anak', 2026, 7, false],
  ['kamar-set-dfo-od0gwxp', 'Kamar Set · Nov 2026', 'kamar-set', 2026, 6, true],
  ['backdrop-tv-dfoq--wgukh', 'Backdrop TV · Nov 2026', 'backdrop-tv', 2026, 3, true],
  ['kamar-anak-dfhq-vcauvl', 'Kamar Anak · Nov 2026 (6)', 'kamar-anak', 2026, 4, false],
  ['wardrobe-dfdgy6egvrm', 'Wardrobe & Lemari · Nov 2026 (3)', 'wardrobe', 2026, 5, false],
  ['wardrobe-dfmvrdsaaqa', 'Wardrobe & Lemari · Nov 2026 (4)', 'wardrobe', 2026, 2, false],
  ['kitchen-set-dfhirbqgb8i', 'Kitchen Set · Okt 2026', 'kitchen-set', 2026, 5, true],
  ['kitchen-set-de9q2aaasz7', 'Kitchen Set · Okt 2026 (2)', 'kitchen-set', 2026, 6, false],
  ['kamar-set-de4eoffgqmy', 'Kamar Set · Okt 2026', 'kamar-set', 2026, 6, true],
  ['kamar-anak-derrs3tgfq5', 'Kamar Anak · Okt 2026', 'kamar-anak', 2026, 5, false],
  ['kitchen-set-deeapxsaaje', 'Kitchen Set · Okt 2026 (3)', 'kitchen-set', 2026, 7, false],
  ['kamar-anak-dewirfugzzo', 'Kamar Anak · Okt 2026 (2)', 'kamar-anak', 2026, 5, false],
  ['wardrobe-degl499grua', 'Wardrobe & Lemari · Okt 2026', 'wardrobe', 2026, 4, false],
  ['wardrobe-ddyn5jiazku', 'Wardrobe & Lemari · Sep 2026', 'wardrobe', 2026, 6, false],
  ['kamar-set-ddokfregwdy', 'Kamar Set · Sep 2026 (3)', 'kamar-set', 2026, 5, false],
  ['kitchen-set-ddje5ctgfxj', 'Kitchen Set · Sep 2026', 'kitchen-set', 2026, 6, false],
  ['wardrobe-ddelkhqgqhl', 'Wardrobe & Lemari · Sep 2026 (2)', 'wardrobe', 2026, 5, false],
  ['kitchen-set-dc-yuopgw9j', 'Kitchen Set · Sep 2026 (2)', 'kitchen-set', 2026, 7, false],
  ['kamar-set-dc8p1slgbv8', 'Kamar Set · Sep 2026 (4)', 'kamar-set', 2026, 4, false],
  ['lainnya-dcti-rkgti1', 'Meja & Interior Lain · Agu 2026', 'lainnya', 2026, 4, true],
  ['kamar-anak-dci9fgiacy0', 'Kamar Anak · Agu 2026', 'kamar-anak', 2026, 6, false],
  ['kitchen-set-dcbclx1gse7', 'Kitchen Set · Agu 2026', 'kitchen-set', 2026, 5, false],
  ['kitchen-set-dcttklagyg6', 'Kitchen Set · Agu 2026 (2)', 'kitchen-set', 2026, 7, false],
  ['backdrop-tv-dcokbr7gtwd', 'Backdrop TV · Agu 2026', 'backdrop-tv', 2026, 3, true],
  ['backdrop-tv-dch9ka-awcw', 'Backdrop TV · Agu 2026 (2)', 'backdrop-tv', 2026, 2, false],
  ['kitchen-set-db-9om1asaq', 'Kitchen Set · Agu 2026 (3)', 'kitchen-set', 2026, 6, false],
  ['kitchen-set-db0br7haqzh', 'Kitchen Set · Agu 2026 (4)', 'kitchen-set', 2026, 5, false],
  ['backdrop-tv-dbsku4wgsof', 'Backdrop TV · Agu 2026 (3)', 'backdrop-tv', 2026, 2, false],
  ['kamar-anak-dbr7t2wgc0z', 'Kamar Anak · Agu 2026 (2)', 'kamar-anak', 2026, 5, false],
  ['kamar-set-dbifz-hidif', 'Kamar Set · Agu 2026', 'kamar-set', 2026, 6, false],
  ['kamar-set-dbyl5p0gsiv', 'Kamar Set · Jul 2026 (2)', 'kamar-set', 2026, 5, false],
  ['kamar-set-dbn7tsngxpc', 'Kamar Set · Jul 2026 (4)', 'kamar-set', 2026, 6, false],
  ['lainnya-dbitvcxac7f', 'Meja & Interior Lain · Jul 2026', 'lainnya', 2026, 4, true],
  ['kamar-anak-dba7sy8kljp', 'Kamar Anak · Jul 2026', 'kamar-anak', 2026, 3, false],
  ['backdrop-tv-da2zaqfgdhf', 'Backdrop TV · Jul 2026', 'backdrop-tv', 2026, 5, false],
  ['kamar-set-daxeeffayq-', 'Kamar Set · Jul 2026 (5)', 'kamar-set', 2026, 5, false],
  ['kitchen-set-dakfkzhaaro', 'Kitchen Set · Jul 2026', 'kitchen-set', 2026, 3, false],
  ['kitchen-set-dz-bngngdgx', 'Kitchen Set · Jun 2026', 'kitchen-set', 2026, 3, false],
  ['kitchen-set-dzxnd6vavcx', 'Kitchen Set · Jun 2026 (2)', 'kitchen-set', 2026, 3, false],
  ['kitchen-set-dzub7h0gbzj', 'Kitchen Set · Jun 2026 (3)', 'kitchen-set', 2026, 4, false],
  ['kamar-set-dzhogwxaskk', 'Kamar Set · Jun 2026', 'kamar-set', 2026, 6, false],
  ['kamar-set-dzccowmaalp', 'Kamar Set · Jun 2026 (2)', 'kamar-set', 2026, 3, false],
  ['kitchen-set-dzsyypnawi1', 'Kitchen Set · Jun 2026 (4)', 'kitchen-set', 2026, 4, false],
  ['kitchen-set-dznljjxgxeu', 'Kitchen Set · Jun 2026 (5)', 'kitchen-set', 2026, 4, false],
  ['kitchen-set-dzcyzt-adyv', 'Kitchen Set · Jun 2026 (6)', 'kitchen-set', 2026, 3, false],
  ['kitchen-set-dy65gkjgfls', 'Kitchen Set · Mei 2026', 'kitchen-set', 2026, 2, false],
  ['kitchen-set-dywm4x3gujh', 'Kitchen Set · Mei 2026 (2)', 'kitchen-set', 2026, 2, false],
  ['backdrop-tv-dyj1gjjgbst', 'Backdrop TV · Mei 2026', 'backdrop-tv', 2026, 4, false],
  ['kitchen-set-dyw4gt1gqif', 'Kitchen Set · Mei 2026 (3)', 'kitchen-set', 2026, 3, false],
  ['backdrop-tv-dycpakfackm', 'Backdrop TV · Mei 2026 (2)', 'backdrop-tv', 2026, 3, false],
  ['kitchen-set-dxes3fpas0u', 'Kitchen Set · Apr 2026', 'kitchen-set', 2026, 3, false],
  ['kitchen-set-dxt3klagd1g', 'Kitchen Set · Apr 2026 (2)', 'kitchen-set', 2026, 4, false],
  ['kitchen-set-dxibnuldlkc', 'Kitchen Set · Apr 2026 (3)', 'kitchen-set', 2026, 5, false],
  ['kamar-anak-dxb2bougwan', 'Kamar Anak · Apr 2026', 'kamar-anak', 2026, 4, false],
  ['kamar-set-dw87kfnaaqf', 'Kamar Set · Apr 2026', 'kamar-set', 2026, 4, false],
  ['kamar-set-dwtbck8ayjl', 'Kamar Set · Apr 2026 (2)', 'kamar-set', 2026, 4, false],
  ['kamar-set-dwg6jcdgyka', 'Kamar Set · Mar 2026', 'kamar-set', 2026, 4, false],
  ['kitchen-set-dwbipzbgrgu', 'Kitchen Set · Mar 2026', 'kitchen-set', 2026, 9, false],
  ['kitchen-set-dwtmuasgv77', 'Kitchen Set · Mar 2026 (2)', 'kitchen-set', 2026, 3, false],
  ['kitchen-set-dwntv9fgrej', 'Kitchen Set · Mar 2026 (3)', 'kitchen-set', 2026, 6, false],
  ['kitchen-set-dv8a8zaiz1t', 'Kitchen Set · Mar 2026 (4)', 'kitchen-set', 2026, 5, false],
  ['kitchen-set-dvluj8mgbdn', 'Kitchen Set · Mar 2026 (5)', 'kitchen-set', 2026, 5, false],
  ['kitchen-set-dvhqibyk1jr', 'Kitchen Set · Mar 2026 (6)', 'kitchen-set', 2026, 3, false],
  ['kitchen-set-dvkgexwj7ov', 'Kitchen Set · Feb 2026', 'kitchen-set', 2026, 5, false],
  ['kitchen-set-du-u8u1gqwh', 'Kitchen Set · Feb 2026 (2)', 'kitchen-set', 2026, 3, false],
  ['kitchen-set-duk3eetdos2', 'Kitchen Set · Feb 2026 (3)', 'kitchen-set', 2026, 5, false],
  ['kamar-set-duevmbtkheh', 'Kamar Set · Jan 2026', 'kamar-set', 2026, 6, false],
  ['kitchen-set-dsyye7bkkrg', 'Kitchen Set · Des 2025', 'kitchen-set', 2025, 3, false],
  ['kitchen-set-dsb57-kjyps', 'Kitchen Set · Des 2025 (3)', 'kitchen-set', 2025, 5, false],
  ['kitchen-set-drum6qeawn-', 'Kitchen Set · Des 2025 (4)', 'kitchen-set', 2025, 2, false],
  ['wardrobe-drmydnugeuk', 'Wardrobe & Lemari · Nov 2025', 'wardrobe', 2025, 3, false],
  ['kitchen-set-dq4lwi0afiz', 'Kitchen Set · Nov 2025 (2)', 'kitchen-set', 2025, 5, false],
  ['kitchen-set-dqoo4efj9l6', 'Kitchen Set · Nov 2025 (3)', 'kitchen-set', 2025, 6, false],
  ['kamar-anak-dqez8ycdwqf', 'Kamar Anak · Okt 2025', 'kamar-anak', 2025, 3, false],
  ['lainnya-dqg2pgfge5r', 'Meja & Interior Lain · Okt 2025', 'lainnya', 2025, 3, false],
  ['kitchen-set-dp3vj1qk6fc', 'Kitchen Set · Okt 2025 (2)', 'kitchen-set', 2025, 4, false],
  ['wardrobe-dpeizi3eqgr', 'Wardrobe & Lemari · Okt 2025', 'wardrobe', 2025, 2, false],
  ['kitchen-set-dpmfjefe1ja', 'Kitchen Set · Sep 2025', 'kitchen-set', 2025, 4, false],
  ['kitchen-set-do8bnhzk-ux', 'Kitchen Set · Sep 2025 (2)', 'kitchen-set', 2025, 3, false],
  ['kitchen-set-dovxqfad0on', 'Kitchen Set · Sep 2025 (3)', 'kitchen-set', 2025, 3, false],
  ['kitchen-set-don5wtzfszb', 'Kitchen Set · Sep 2025 (4)', 'kitchen-set', 2025, 3, false],
  ['kamar-anak-dogdnijj9-e', 'Kamar Anak · Sep 2025', 'kamar-anak', 2025, 3, false],
  ['backdrop-tv-doqk6rldjxw', 'Backdrop TV · Sep 2025', 'backdrop-tv', 2025, 2, false],
  ['lainnya-doi0u9wir7g', 'Meja & Interior Lain · Sep 2025', 'lainnya', 2025, 2, false],
  ['kamar-anak-dogo7dzfpxi', 'Kamar Anak · Sep 2025 (2)', 'kamar-anak', 2025, 6, false],
  ['kitchen-set-dn5zk14arhk', 'Kitchen Set · Agu 2025', 'kitchen-set', 2025, 5, false],
  ['kitchen-set-dns5jl-wijr', 'Kitchen Set · Agu 2025 (3)', 'kitchen-set', 2025, 5, false],
  ['kamar-anak-dniuj6cuob6', 'Kamar Anak · Agu 2025', 'kamar-anak', 2025, 3, false],
];

const products: readonly Product[] = raw.map(([slug, name, category, year, n, featured]) => ({
  slug,
  name,
  category,
  year,
  description: DESC[category],
  images: gallery(slug, name, n),
  specs: {
    material: 'Custom sesuai ukuran ruang',
    dimensions: 'Kudus & sekitarnya',
    colors: [categories.find((c) => c.slug === category)!.name],
  },
  featured,
}));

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
