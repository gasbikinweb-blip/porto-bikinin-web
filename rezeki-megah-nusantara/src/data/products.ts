// Data portofolio Rezeki Megah Nusantara (@rmenconstruction). Tambah proyek cukup dengan menambah objek.
// Sumber: foto & caption Instagram @rmenconstruction (2024 - 2026). Foto di public/projects/<slug>/.
// Catatan: struktur "Product" dipakai ulang dari template katalog; specs.material = Status pekerjaan,
// specs.dimensions = Lokasi, specs.colors = Lingkup pekerjaan.

export type CategorySlug =
  | 'rumah'
  | 'komersial'
  | 'kafe-resto'
  | 'kos-guesthouse'
  | 'interior-kamar'
  | 'dapur-ruang'
  | 'insight'
  | 'kegiatan';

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
  /** Tahun proyek (dari caption / tanggal posting Instagram) */
  year: number;
  description: string;
  /** Minimal satu gambar; gambar pertama dipakai sebagai sampul */
  images: readonly [ProductImage, ...ProductImage[]];
  specs: {
    /** Status pekerjaan, mis. "Design & Build" */
    material: string;
    /** Lokasi proyek */
    dimensions: string;
    /** Lingkup pekerjaan */
    colors: readonly string[];
  };
  /** Tidak dipakai (harga sesuai survei & RAB) */
  price?: number;
  featured: boolean;
}

export const categories: readonly Category[] = [
  {
    slug: 'rumah',
    name: 'Rumah Tinggal',
    description: 'Bangun baru dan renovasi eksterior & interior rumah.',
  },
  {
    slug: 'komersial',
    name: 'Klinik & Komersial',
    description: 'Laboratorium klinik, optik, dan ruang usaha.',
  },
  {
    slug: 'kafe-resto',
    name: 'Kafe & Restoran',
    description: 'Coffee shop, warkop, dan restoran.',
  },
  {
    slug: 'kos-guesthouse',
    name: 'Kos & Guesthouse',
    description: 'Hunian sewa yang nyaman dan fungsional.',
  },
  {
    slug: 'interior-kamar',
    name: 'Interior Kamar',
    description: 'Kamar tidur, master bedroom, dan walk-in closet.',
  },
  {
    slug: 'dapur-ruang',
    name: 'Dapur & Ruang',
    description: 'Dapur, area wudhu, dan ruang lainnya.',
  },
  {
    slug: 'insight',
    name: 'Insight & Proses',
    description: 'Catatan proses kerja dan edukasi seputar renovasi & konstruksi.',
  },
  {
    slug: 'kegiatan',
    name: 'Tim & Kegiatan',
    description: 'Kegiatan tim, komunitas arsitek, dan studi arsitektur.',
  },
];

const DB = 'Design & Build';
const DS = 'Design';

/** Daftar gambar /projects/<slug>/01.webp ... sebanyak n */
export function gallery(slug: string, name: string, n: number) {
  const list = Array.from({ length: n }, (_, i) => ({
    src: `/projects/${slug}/${String(i + 1).padStart(2, '0')}.webp`,
    alt: i === 0 ? `${name} oleh Rezeki Megah Nusantara` : `${name}, foto ${i + 1}`,
  }));
  return [list[0]!, ...list.slice(1)] as const;
}

type P = Omit<Product, 'images' | 'specs'> & {
  n: number;
  status: string;
  location: string;
  scope: readonly string[];
};

const raw: readonly P[] = [
  {
    slug: 'bs-house',
    name: 'BS House',
    category: 'rumah',
    year: 2026,
    n: 8,
    status: DB,
    location: 'Banda Aceh',
    scope: ['Eksterior', 'Interior'],
    description:
      'Rumah tinggal dengan fasad modern, aksen kayu hangat, dan pencahayaan tersembunyi. Dikerjakan dari desain eksterior, interior, sampai pembangunan.',
    featured: true,
  },
  {
    slug: 'optik-rey',
    name: 'Optik Rey',
    category: 'komersial',
    year: 2026,
    n: 5,
    status: DB,
    location: 'Banda Aceh',
    scope: ['Interior'],
    description:
      'Interior toko optik yang rapi dan terang, dengan rak display kacamata, meja pemeriksaan, dan area tunggu yang nyaman.',
    featured: true,
  },
  {
    slug: 'kitchen-ablution',
    name: 'Kitchen & Ablution Area',
    category: 'dapur-ruang',
    year: 2026,
    n: 5,
    status: DS,
    location: 'Banda Aceh',
    scope: ['Interior'],
    description:
      'Desain dapur bersih bernuansa putih yang menyatu dengan area wudhu, rapi dan mudah dirawat.',
    featured: false,
  },
  {
    slug: 'sb-bedroom',
    name: 'SB Bedroom',
    category: 'interior-kamar',
    year: 2026,
    n: 5,
    status: DS,
    location: 'Banda Aceh',
    scope: ['Interior'],
    description:
      'Kamar tidur dengan panel dinding, meja rias, dan pencahayaan hangat untuk suasana istirahat yang tenang.',
    featured: false,
  },
  {
    slug: 'bedroom-minimalis',
    name: 'Bedroom Minimalis',
    category: 'interior-kamar',
    year: 2026,
    n: 5,
    status: DS,
    location: 'Banda Aceh',
    scope: ['Interior'],
    description:
      'Kamar tidur minimalis dengan headboard kayu, area kerja, dan kamar mandi dalam yang serasi.',
    featured: false,
  },
  {
    slug: 'eh-house-bedroom',
    name: 'EH House Bedroom',
    category: 'interior-kamar',
    year: 2026,
    n: 3,
    status: DS,
    location: 'Bireuen',
    scope: ['Interior'],
    description:
      'Desain kamar tidur EH House dengan tempat tidur, lemari, dan lampu tidur yang hangat.',
    featured: false,
  },
  {
    slug: 'kos-restu',
    name: 'Kos Restu',
    category: 'kos-guesthouse',
    year: 2026,
    n: 10,
    status: DB,
    location: 'Banda Aceh',
    scope: ['Interior kamar'],
    description:
      'Interior kamar kos yang efisien: tempat tidur, lemari, meja kerja, dan kamar mandi dalam, dikerjakan dari desain sampai pembangunan.',
    featured: true,
  },
  {
    slug: 'cafe-japandi',
    name: 'Kafe Japandi',
    category: 'kafe-resto',
    year: 2026,
    n: 3,
    status: DS,
    location: 'Aceh',
    scope: ['Interior'],
    description:
      'Kafe bergaya Japandi: garis arsitektur bersih, tekstur kayu alami, warna earthy lembut, dan cahaya alami yang melimpah.',
    featured: false,
  },
  {
    slug: 'warkop-aceh-utara',
    name: 'WarKop & Coffee Shop',
    category: 'kafe-resto',
    year: 2026,
    n: 7,
    status: DB,
    location: 'Aceh Utara',
    scope: ['Eksterior', 'Interior'],
    description:
      'Warung kopi dan coffee shop dengan atap ekspos kayu, area duduk luas, dan bar yang terbuka untuk pengunjung.',
    featured: true,
  },
  {
    slug: 'kos-dua-lantai',
    name: 'Kos Modern Dua Lantai',
    category: 'kos-guesthouse',
    year: 2026,
    n: 3,
    status: DS,
    location: 'Aceh',
    scope: ['Eksterior'],
    description:
      'Rumah kos dua lantai dengan garis arsitektur bersih, pencahayaan alami, dan tata ruang yang efisien.',
    featured: false,
  },
  {
    slug: 'rumah-modern-minimalis',
    name: 'Rumah Modern Minimalis',
    category: 'rumah',
    year: 2026,
    n: 4,
    status: DS,
    location: 'Aceh',
    scope: ['Interior'],
    description:
      'Garis bersih, aksen kayu hangat, dan cahaya alami berpadu menjadi ruang modern minimalis yang elegan.',
    featured: false,
  },
  {
    slug: 'bio-lab-banda-aceh',
    name: 'Bio-Lab Diagnostic Center',
    category: 'komersial',
    year: 2025,
    n: 4,
    status: DB,
    location: 'Banda Aceh',
    scope: ['Interior'],
    description:
      'Renovasi interior pusat diagnostik: ruang tunggu, ruang pemeriksaan, dan area kerja yang bersih serta tertata.',
    featured: true,
  },
  {
    slug: 'coffee-shop-bireuen',
    name: 'Coffee Shop Bireuen',
    category: 'kafe-resto',
    year: 2025,
    n: 6,
    status: DB,
    location: 'Bireuen',
    scope: ['Eksterior', 'Interior'],
    description:
      'Coffee shop dengan kolam, atap modern, dan area duduk semi-terbuka yang menyatu dengan taman.',
    featured: true,
  },
  {
    slug: 'girl-house',
    name: 'Girl House',
    category: 'rumah',
    year: 2025,
    n: 4,
    status: DS,
    location: 'Banda Aceh',
    scope: ['Eksterior', 'Interior'],
    description: 'Desain renovasi rumah dengan fasad putih modern dan balkon yang ringan.',
    featured: false,
  },
  {
    slug: 'guesthouse-lhongraya',
    name: 'Guesthouse Lhongraya',
    category: 'kos-guesthouse',
    year: 2025,
    n: 3,
    status: DS,
    location: 'Lhongraya, Banda Aceh',
    scope: ['Eksterior'],
    description:
      'Guesthouse konsep kontemporer dua lantai dengan total 8 kamar tidur, dirancang inovatif dan estetis.',
    featured: false,
  },
  {
    slug: 'walk-in-closet',
    name: 'Walk-in Closet Klasik Modern',
    category: 'interior-kamar',
    year: 2024,
    n: 3,
    status: DS,
    location: 'Aceh',
    scope: ['Interior'],
    description:
      'Walk-in closet bergaya klasik modern yang terkesan mewah, teratur, dan menenangkan.',
    featured: false,
  },
  {
    slug: 'k-house',
    name: 'K - House',
    category: 'rumah',
    year: 2024,
    n: 10,
    status: DB,
    location: 'Nagan Raya',
    scope: ['Interior'],
    description:
      'Renovasi interior rumah: ruang tamu, ruang keluarga, ruang makan, dan kamar tidur bernuansa putih elegan dengan plafon bertingkat.',
    featured: true,
  },
  {
    slug: 'bio-fit-sigli',
    name: 'Bio-Fit Laboratorium Klinik',
    category: 'komersial',
    year: 2024,
    n: 7,
    status: DB,
    location: 'Sigli',
    scope: ['Eksterior', 'Interior'],
    description:
      'Renovasi eksterior dan interior laboratorium klinik: fasad bermerek yang menonjol dan ruang layanan yang bersih.',
    featured: false,
  },
  {
    slug: 'bio-care-langsa',
    name: 'Bio-Care Laboratorium Klinik',
    category: 'komersial',
    year: 2024,
    n: 6,
    status: DB,
    location: 'Langsa',
    scope: ['Eksterior', 'Interior'],
    description:
      'Renovasi eksterior dan interior laboratorium klinik dengan fasad modern dan ruang pelayanan yang terang.',
    featured: false,
  },
  {
    slug: 't-house',
    name: 'T - House',
    category: 'rumah',
    year: 2024,
    n: 6,
    status: DB,
    location: 'Lambaro Skep',
    scope: ['Eksterior', 'Interior'],
    description:
      'Renovasi eksterior dan interior rumah tinggal dengan dapur modern, ruang keluarga, dan detail panel yang rapi.',
    featured: false,
  },
  {
    slug: 'soba',
    name: 'SOBA',
    category: 'komersial',
    year: 2026,
    n: 2,
    status: DB,
    location: 'Aceh',
    scope: ['Eksterior', 'Struktur'],
    description:
      'Proyek pembangunan dengan dinding beton ekspos dan kanopi rangka baja yang ringan dan modern. Foto diambil saat progres di lapangan.',
    featured: false,
  },
  {
    slug: 'insight-checklist-eksekusi',
    name: 'Checklist Eksekusi Proyek',
    category: 'insight',
    year: 2026,
    n: 6,
    status: 'Insight',
    location: 'Aceh',
    scope: ['Pengukuran ulang', 'Koordinasi tim', 'Kontrol kualitas'],
    description:
      'Proyek yang berhasil dibangun dari ketelitian, koordinasi, dan konsistensi: cek ulang ukuran di lapangan, menyamakan semua tim, menyesuaikan kondisi lokasi, dan dokumentasi yang rapi.',
    featured: false,
  },
  {
    slug: 'insight-rumah-baru-bocor',
    name: 'Rumah Baru, Kok Bocor?',
    category: 'insight',
    year: 2026,
    n: 5,
    status: 'Insight',
    location: 'Aceh',
    scope: ['Detail atap', 'Aliran air', 'Waterproofing'],
    description:
      'Bocor di rumah baru bukan karena hujan terlalu deras, tapi detail yang terlewat: detail atap, aliran air, dan waterproofing. Desain yang baik membuat rumah indah, detail yang baik membuatnya awet.',
    featured: false,
  },
  {
    slug: 'insight-kualitas-tidak-terburu',
    name: 'Kualitas Tidak Pernah Terburu-buru',
    category: 'insight',
    year: 2026,
    n: 6,
    status: 'Insight',
    location: 'Aceh',
    scope: ['Pengalaman', 'Pengambilan keputusan'],
    description:
      'Dalam konstruksi, cara pandang berkembang dengan pengalaman. Kualitas yang bertahan lama tidak pernah dikerjakan terburu-buru, tetapi dipertimbangkan dengan matang.',
    featured: false,
  },
  {
    slug: 'insight-proses-yang-jelas',
    name: 'Setiap Ruang Dimulai dari Proses',
    category: 'insight',
    year: 2025,
    n: 8,
    status: 'Insight',
    location: 'Aceh',
    scope: ['Memahami kebutuhan', 'Perencanaan', 'Eksekusi terkontrol'],
    description:
      'Setiap ruang tidak langsung sempurna: dimulai dari debu, keputusan, dan proses yang jelas. Memahami kebutuhan, merencanakan dengan teliti, lalu mengeksekusi dengan terkontrol.',
    featured: false,
  },
  {
    slug: 'insight-di-balik-renovasi',
    name: 'Di Balik Setiap Renovasi',
    category: 'insight',
    year: 2025,
    n: 6,
    status: 'Insight',
    location: 'Aceh',
    scope: ['Struktur', 'Alur ruang', 'Kenyamanan', 'Detail'],
    description:
      'Renovasi lebih dari yang terlihat: struktur, alur ruang, kenyamanan, dan detail dipikirkan jauh sebelum tampilan akhir muncul.',
    featured: false,
  },
  {
    slug: 'btjarch-coffee-talk',
    name: 'BTJARCH Coffee & Talk',
    category: 'kegiatan',
    year: 2026,
    n: 2,
    status: 'Kegiatan',
    location: 'Banda Aceh',
    scope: ['Komunitas arsitek', 'Diskusi'],
    description:
      'Perayaan 5 tahun BTJARCH Community: wadah para arsitek untuk saling terhubung, bertukar wawasan, dan membahas masa depan arsitektur yang lebih adaptif dan berkelanjutan.',
    featured: false,
  },
  {
    slug: 'rmen-trip',
    name: 'RMEN Trip: Studi Arsitektur',
    category: 'kegiatan',
    year: 2026,
    n: 11,
    status: 'Kegiatan',
    location: 'Indonesia',
    scope: ['Studi arsitektur', 'Inspirasi desain'],
    description:
      'Perjalanan tim mengamati karya arsitektur: tangga spiral, fasad bertekstur, dan struktur gedung modern sebagai inspirasi untuk proyek-proyek berikutnya.',
    featured: false,
  },
  {
    slug: 'atariki-japan-langsa',
    name: 'Atariki Japan Mika',
    category: 'kafe-resto',
    year: 2024,
    n: 1,
    status: DB,
    location: 'Langsa',
    scope: ['Eksterior', 'Interior'],
    description:
      'Restoran Jepang yang memadukan modernitas dan tradisi Jepang, dirancang elegan dan teliti di setiap sudutnya.',
    featured: false,
  },
];

// Urut dari proyek terbaru
const products: readonly Product[] = raw.map(({ n, status, location, scope, ...p }) => ({
  ...p,
  images: gallery(p.slug, p.name, n),
  specs: { material: status, dimensions: location, colors: scope },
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

/** Kategori yang memiliki minimal satu produk */
export function getCategories(): readonly Category[] {
  return categories.filter((c) => products.some((p) => p.category === c.slug));
}

export function getCategory(slug: CategorySlug): Category {
  return categories.find((c) => c.slug === slug)!;
}
