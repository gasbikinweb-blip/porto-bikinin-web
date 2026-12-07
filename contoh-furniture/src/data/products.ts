// Data produk DUMMY untuk website contoh (nama, harga, ukuran karangan).
// Foto: Unsplash (lisensi gratis), diunduh oleh scripts/contoh-assets/build.py ke public/projects/<slug>/.

export type CategorySlug = 'nakas' | 'bufet' | 'meja-tv' | 'meja-tamu' | 'meja-makan' | 'lemari';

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
  /** Tahun pengerjaan (dari tanggal posting Instagram) */
  year: number;
  description: string;
  /** Minimal satu gambar; gambar pertama dipakai sebagai sampul */
  images: readonly [ProductImage, ...ProductImage[]];
  specs: {
    material: string;
    dimensions: string;
    colors: readonly string[];
  };
  /** Harga dalam Rupiah. Kosongkan untuk "harga sesuai ukuran" */
  price?: number;
  featured: boolean;
}

export const categories: readonly Category[] = [
  { slug: 'nakas', name: 'Nakas', description: 'Meja samping tempat tidur dengan laci dan rak.' },
  { slug: 'bufet', name: 'Bufet & Credenza', description: 'Bufet, credenza, dan sideboard untuk ruang tamu & makan.' },
  { slug: 'meja-tv', name: 'Meja & Bufet TV', description: 'Meja TV dan bufet TV untuk ruang keluarga.' },
  { slug: 'meja-tamu', name: 'Meja Tamu', description: 'Coffee table, meja tamu, dan side table.' },
  { slug: 'meja-makan', name: 'Meja Makan', description: 'Meja makan bundar untuk ruang makan dan kafe.' },
  { slug: 'lemari', name: 'Lemari & Lainnya', description: 'Kabinet, dresser, rak sepatu, dan pelengkap rumah.' },
];

// Pembuat daftar gambar: /projects/<slug>/01.webp, 02.webp, ...
export function gallery(slug: string, alts: readonly [string, ...string[]]) {
  const [first, ...rest] = alts.map((alt, i) => ({
    src: `/projects/${slug}/${String(i + 1).padStart(2, '0')}.webp`,
    alt,
  }));
  return [first!, ...rest] as const;
}

export const products: readonly Product[] = [
  {
    slug: 'nakas-kubus-rak',
    name: 'Nakas Kubus Rak Terbuka',
    category: 'nakas',
    year: 2026,
    description: 'Nakas Kubus Rak Terbuka berbahan kayu solid, pas di samping tempat tidur untuk lampu, buku, dan barang kecil. Ukuran dan warna bisa custom.',
    images: gallery('nakas-kubus-rak', ['Nakas Kubus Rak Terbuka (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '40 x 35 x 45 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 650000,
    featured: true,
  },
  {
    slug: 'nakas-kaki-skandinavia',
    name: 'Nakas Kaki Skandinavia',
    category: 'nakas',
    year: 2026,
    description: 'Nakas Kaki Skandinavia berbahan kayu solid, pas di samping tempat tidur untuk lampu, buku, dan barang kecil. Ukuran dan warna bisa custom.',
    images: gallery('nakas-kaki-skandinavia', ['Nakas Kaki Skandinavia (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '45 x 35 x 55 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 790000,
    featured: false,
  },
  {
    slug: 'nakas-laci-klasik',
    name: 'Nakas Laci Klasik',
    category: 'nakas',
    year: 2026,
    description: 'Nakas Laci Klasik berbahan kayu solid, pas di samping tempat tidur untuk lampu, buku, dan barang kecil. Ukuran dan warna bisa custom.',
    images: gallery('nakas-laci-klasik', ['Nakas Laci Klasik (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '45 x 38 x 55 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 850000,
    featured: false,
  },
  {
    slug: 'nakas-vintage-dua-laci',
    name: 'Nakas Vintage Dua Laci',
    category: 'nakas',
    year: 2026,
    description: 'Nakas Vintage Dua Laci berbahan kayu solid, pas di samping tempat tidur untuk lampu, buku, dan barang kecil. Ukuran dan warna bisa custom.',
    images: gallery('nakas-vintage-dua-laci', ['Nakas Vintage Dua Laci (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '48 x 40 x 60 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 920000,
    featured: false,
  },
  {
    slug: 'nakas-rak-buku',
    name: 'Nakas dengan Rak Buku',
    category: 'nakas',
    year: 2026,
    description: 'Nakas dengan Rak Buku berbahan kayu solid, pas di samping tempat tidur untuk lampu, buku, dan barang kecil. Ukuran dan warna bisa custom.',
    images: gallery('nakas-rak-buku', ['Nakas dengan Rak Buku (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '45 x 35 x 60 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 880000,
    featured: false,
  },
  {
    slug: 'nakas-kayu-gelap',
    name: 'Nakas Kayu Gelap',
    category: 'nakas',
    year: 2026,
    description: 'Nakas Kayu Gelap berbahan kayu solid, pas di samping tempat tidur untuk lampu, buku, dan barang kecil. Ukuran dan warna bisa custom.',
    images: gallery('nakas-kayu-gelap', ['Nakas Kayu Gelap (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '50 x 40 x 55 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 950000,
    featured: false,
  },
  {
    slug: 'nakas-putih-natural',
    name: 'Nakas Natural Minimalis',
    category: 'nakas',
    year: 2026,
    description: 'Nakas Natural Minimalis berbahan kayu solid, pas di samping tempat tidur untuk lampu, buku, dan barang kecil. Ukuran dan warna bisa custom.',
    images: gallery('nakas-putih-natural', ['Nakas Natural Minimalis (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '42 x 35 x 50 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 720000,
    featured: true,
  },
  {
    slug: 'bufet-laci-klasik',
    name: 'Bufet Laci Klasik',
    category: 'bufet',
    year: 2026,
    description: 'Bufet Laci Klasik berbahan kayu solid, penyimpanan lega yang sekaligus mempercantik ruang tamu atau ruang makan. Ukuran dan warna bisa custom.',
    images: gallery('bufet-laci-klasik', ['Bufet Laci Klasik (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '120 x 45 x 85 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 3200000,
    featured: false,
  },
  {
    slug: 'bufet-tiga-laci-oak',
    name: 'Bufet Tiga Laci Oak',
    category: 'bufet',
    year: 2026,
    description: 'Bufet Tiga Laci Oak berbahan kayu solid, penyimpanan lega yang sekaligus mempercantik ruang tamu atau ruang makan. Ukuran dan warna bisa custom.',
    images: gallery('bufet-tiga-laci-oak', ['Bufet Tiga Laci Oak (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '100 x 40 x 75 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 2600000,
    featured: false,
  },
  {
    slug: 'credenza-kisi-gelap',
    name: 'Credenza Kisi Kayu Gelap',
    category: 'bufet',
    year: 2026,
    description: 'Credenza Kisi Kayu Gelap berbahan kayu solid, penyimpanan lega yang sekaligus mempercantik ruang tamu atau ruang makan. Ukuran dan warna bisa custom.',
    images: gallery('credenza-kisi-gelap', ['Credenza Kisi Kayu Gelap (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '140 x 45 x 80 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 3900000,
    featured: false,
  },
  {
    slug: 'sideboard-retro-jati',
    name: 'Sideboard Retro',
    category: 'bufet',
    year: 2026,
    description: 'Sideboard Retro berbahan kayu solid, penyimpanan lega yang sekaligus mempercantik ruang tamu atau ruang makan. Ukuran dan warna bisa custom.',
    images: gallery('sideboard-retro-jati', ['Sideboard Retro (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '150 x 45 x 80 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 3400000,
    featured: false,
  },
  {
    slug: 'credenza-pintu-geser',
    name: 'Credenza Pintu Natural',
    category: 'bufet',
    year: 2026,
    description: 'Credenza Pintu Natural berbahan kayu solid, penyimpanan lega yang sekaligus mempercantik ruang tamu atau ruang makan. Ukuran dan warna bisa custom.',
    images: gallery('credenza-pintu-geser', ['Credenza Pintu Natural (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '160 x 45 x 75 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 3600000,
    featured: false,
  },
  {
    slug: 'bufet-walnut-modern',
    name: 'Bufet Walnut Modern',
    category: 'bufet',
    year: 2026,
    description: 'Bufet Walnut Modern berbahan kayu solid, penyimpanan lega yang sekaligus mempercantik ruang tamu atau ruang makan. Ukuran dan warna bisa custom.',
    images: gallery('bufet-walnut-modern', ['Bufet Walnut Modern (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '140 x 45 x 80 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 3100000,
    featured: true,
  },
  {
    slug: 'meja-tv-plywood',
    name: 'Meja TV Plywood Built-in',
    category: 'meja-tv',
    year: 2026,
    description: 'Meja TV Plywood Built-in berbahan kayu solid, merapikan perangkat TV dan dekorasi di ruang keluarga. Ukuran dan warna bisa custom.',
    images: gallery('meja-tv-plywood', ['Meja TV Plywood Built-in (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '240 x 45 x 50 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 4200000,
    featured: false,
  },
  {
    slug: 'meja-tv-putih-laci',
    name: 'Meja TV Putih Laci',
    category: 'meja-tv',
    year: 2026,
    description: 'Meja TV Putih Laci berbahan kayu solid, merapikan perangkat TV dan dekorasi di ruang keluarga. Ukuran dan warna bisa custom.',
    images: gallery('meja-tv-putih-laci', ['Meja TV Putih Laci (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '150 x 40 x 60 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 2400000,
    featured: false,
  },
  {
    slug: 'bufet-tv-oak',
    name: 'Bufet TV Oak Natural',
    category: 'meja-tv',
    year: 2026,
    description: 'Bufet TV Oak Natural berbahan kayu solid, merapikan perangkat TV dan dekorasi di ruang keluarga. Ukuran dan warna bisa custom.',
    images: gallery('bufet-tv-oak', ['Bufet TV Oak Natural (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '180 x 45 x 55 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 2900000,
    featured: false,
  },
  {
    slug: 'meja-tv-kisi-retro',
    name: 'Meja TV Kisi Retro',
    category: 'meja-tv',
    year: 2026,
    description: 'Meja TV Kisi Retro berbahan kayu solid, merapikan perangkat TV dan dekorasi di ruang keluarga. Ukuran dan warna bisa custom.',
    images: gallery('meja-tv-kisi-retro', ['Meja TV Kisi Retro (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '160 x 40 x 55 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 2700000,
    featured: false,
  },
  {
    slug: 'meja-tv-gantung',
    name: 'Meja TV Gantung Fluted',
    category: 'meja-tv',
    year: 2026,
    description: 'Meja TV Gantung Fluted berbahan kayu solid, merapikan perangkat TV dan dekorasi di ruang keluarga. Ukuran dan warna bisa custom.',
    images: gallery('meja-tv-gantung', ['Meja TV Gantung Fluted (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '180 x 35 x 40 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 2500000,
    featured: false,
  },
  {
    slug: 'meja-tv-rendah-walnut',
    name: 'Meja TV Rendah Walnut',
    category: 'meja-tv',
    year: 2026,
    description: 'Meja TV Rendah Walnut berbahan kayu solid, merapikan perangkat TV dan dekorasi di ruang keluarga. Ukuran dan warna bisa custom.',
    images: gallery('meja-tv-rendah-walnut', ['Meja TV Rendah Walnut (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '200 x 40 x 45 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 3300000,
    featured: true,
  },
  {
    slug: 'panel-tv-walnut',
    name: 'Panel & Meja TV Walnut',
    category: 'meja-tv',
    year: 2026,
    description: 'Panel & Meja TV Walnut berbahan kayu solid, merapikan perangkat TV dan dekorasi di ruang keluarga. Ukuran dan warna bisa custom.',
    images: gallery('panel-tv-walnut', ['Panel & Meja TV Walnut (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: 'Custom sesuai dinding', colors: ['Natural', 'Bisa custom warna'] },
    price: 6500000,
    featured: false,
  },
  {
    slug: 'coffee-table-hairpin',
    name: 'Coffee Table Kaki Hairpin',
    category: 'meja-tamu',
    year: 2026,
    description: 'Coffee Table Kaki Hairpin berbahan kayu solid, jadi pusat ruang tamu yang hangat dan nyaman. Ukuran dan warna bisa custom.',
    images: gallery('coffee-table-hairpin', ['Coffee Table Kaki Hairpin (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '100 x 50 x 40 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 1500000,
    featured: false,
  },
  {
    slug: 'meja-tamu-silinder',
    name: 'Meja Tamu Silinder Susun',
    category: 'meja-tamu',
    year: 2026,
    description: 'Meja Tamu Silinder Susun berbahan kayu solid, jadi pusat ruang tamu yang hangat dan nyaman. Ukuran dan warna bisa custom.',
    images: gallery('meja-tamu-silinder', ['Meja Tamu Silinder Susun (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: 'Diameter 60 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 1700000,
    featured: false,
  },
  {
    slug: 'coffee-table-kaca',
    name: 'Coffee Table Laci Kaca',
    category: 'meja-tamu',
    year: 2026,
    description: 'Coffee Table Laci Kaca berbahan kayu solid, jadi pusat ruang tamu yang hangat dan nyaman. Ukuran dan warna bisa custom.',
    images: gallery('coffee-table-kaca', ['Coffee Table Laci Kaca (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '110 x 55 x 45 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 1900000,
    featured: false,
  },
  {
    slug: 'meja-tamu-rustic',
    name: 'Meja Tamu Rustic',
    category: 'meja-tamu',
    year: 2026,
    description: 'Meja Tamu Rustic berbahan kayu solid, jadi pusat ruang tamu yang hangat dan nyaman. Ukuran dan warna bisa custom.',
    images: gallery('meja-tamu-rustic', ['Meja Tamu Rustic (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '100 x 60 x 40 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 1300000,
    featured: false,
  },
  {
    slug: 'coffee-table-dua-tingkat',
    name: 'Coffee Table Dua Tingkat',
    category: 'meja-tamu',
    year: 2026,
    description: 'Coffee Table Dua Tingkat berbahan kayu solid, jadi pusat ruang tamu yang hangat dan nyaman. Ukuran dan warna bisa custom.',
    images: gallery('coffee-table-dua-tingkat', ['Coffee Table Dua Tingkat (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '110 x 55 x 35 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 1600000,
    featured: true,
  },
  {
    slug: 'meja-tamu-jati-tua',
    name: 'Meja Tamu Kayu Tua',
    category: 'meja-tamu',
    year: 2026,
    description: 'Meja Tamu Kayu Tua berbahan kayu solid, jadi pusat ruang tamu yang hangat dan nyaman. Ukuran dan warna bisa custom.',
    images: gallery('meja-tamu-jati-tua', ['Meja Tamu Kayu Tua (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '90 x 60 x 45 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 1400000,
    featured: false,
  },
  {
    slug: 'meja-makan-bundar-bangku',
    name: 'Meja Makan Bundar & Bangku',
    category: 'meja-makan',
    year: 2026,
    description: 'Meja Makan Bundar & Bangku berbahan kayu solid, menemani makan bersama keluarga setiap hari. Ukuran dan warna bisa custom.',
    images: gallery('meja-makan-bundar-bangku', ['Meja Makan Bundar & Bangku (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: 'Diameter 90 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 3500000,
    featured: false,
  },
  {
    slug: 'meja-makan-bundar-oak',
    name: 'Meja Makan Bundar Oak',
    category: 'meja-makan',
    year: 2026,
    description: 'Meja Makan Bundar Oak berbahan kayu solid, menemani makan bersama keluarga setiap hari. Ukuran dan warna bisa custom.',
    images: gallery('meja-makan-bundar-oak', ['Meja Makan Bundar Oak (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: 'Diameter 100 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 2800000,
    featured: false,
  },
  {
    slug: 'meja-makan-skandinavia',
    name: 'Meja Makan Skandinavia',
    category: 'meja-makan',
    year: 2026,
    description: 'Meja Makan Skandinavia berbahan kayu solid, menemani makan bersama keluarga setiap hari. Ukuran dan warna bisa custom.',
    images: gallery('meja-makan-skandinavia', ['Meja Makan Skandinavia (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: 'Diameter 90 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 2600000,
    featured: false,
  },
  {
    slug: 'meja-makan-pedestal',
    name: 'Meja Makan Kaki Pedestal',
    category: 'meja-makan',
    year: 2026,
    description: 'Meja Makan Kaki Pedestal berbahan kayu solid, menemani makan bersama keluarga setiap hari. Ukuran dan warna bisa custom.',
    images: gallery('meja-makan-pedestal', ['Meja Makan Kaki Pedestal (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: 'Diameter 140 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 5200000,
    featured: false,
  },
  {
    slug: 'meja-makan-walnut',
    name: 'Meja Makan Walnut Bundar',
    category: 'meja-makan',
    year: 2026,
    description: 'Meja Makan Walnut Bundar berbahan kayu solid, menemani makan bersama keluarga setiap hari. Ukuran dan warna bisa custom.',
    images: gallery('meja-makan-walnut', ['Meja Makan Walnut Bundar (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: 'Diameter 100 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 3200000,
    featured: true,
  },
  {
    slug: 'meja-makan-oval-fluted',
    name: 'Meja Makan Oval Fluted',
    category: 'meja-makan',
    year: 2026,
    description: 'Meja Makan Oval Fluted berbahan kayu solid, menemani makan bersama keluarga setiap hari. Ukuran dan warna bisa custom.',
    images: gallery('meja-makan-oval-fluted', ['Meja Makan Oval Fluted (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '180 x 100 x 75 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 4800000,
    featured: false,
  },
  {
    slug: 'dresser-cermin-klasik',
    name: 'Dresser Cermin Klasik',
    category: 'lemari',
    year: 2026,
    description: 'Dresser Cermin Klasik berbahan kayu solid, menambah ruang simpan tanpa membuat ruangan terasa penuh. Ukuran dan warna bisa custom.',
    images: gallery('dresser-cermin-klasik', ['Dresser Cermin Klasik (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '100 x 45 x 160 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 4100000,
    featured: false,
  },
  {
    slug: 'kabinet-tiga-laci',
    name: 'Kabinet Tiga Laci',
    category: 'lemari',
    year: 2026,
    description: 'Kabinet Tiga Laci berbahan kayu solid, menambah ruang simpan tanpa membuat ruangan terasa penuh. Ukuran dan warna bisa custom.',
    images: gallery('kabinet-tiga-laci', ['Kabinet Tiga Laci (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '60 x 40 x 80 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 1800000,
    featured: false,
  },
  {
    slug: 'dresser-mahoni',
    name: 'Dresser Mahoni Ramping',
    category: 'lemari',
    year: 2026,
    description: 'Dresser Mahoni Ramping berbahan kayu solid, menambah ruang simpan tanpa membuat ruangan terasa penuh. Ukuran dan warna bisa custom.',
    images: gallery('dresser-mahoni', ['Dresser Mahoni Ramping (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '70 x 40 x 100 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 2900000,
    featured: false,
  },
  {
    slug: 'kabinet-laci-teras',
    name: 'Kabinet Laci Natural',
    category: 'lemari',
    year: 2026,
    description: 'Kabinet Laci Natural berbahan kayu solid, menambah ruang simpan tanpa membuat ruangan terasa penuh. Ukuran dan warna bisa custom.',
    images: gallery('kabinet-laci-teras', ['Kabinet Laci Natural (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '80 x 40 x 85 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 2100000,
    featured: false,
  },
  {
    slug: 'lemari-laci-tinggi',
    name: 'Lemari Laci Tinggi',
    category: 'lemari',
    year: 2026,
    description: 'Lemari Laci Tinggi berbahan kayu solid, menambah ruang simpan tanpa membuat ruangan terasa penuh. Ukuran dan warna bisa custom.',
    images: gallery('lemari-laci-tinggi', ['Lemari Laci Tinggi (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '80 x 45 x 130 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 3300000,
    featured: true,
  },
  {
    slug: 'kabinet-rak-gantung',
    name: 'Kabinet & Rak Gantung',
    category: 'lemari',
    year: 2026,
    description: 'Kabinet & Rak Gantung berbahan kayu solid, menambah ruang simpan tanpa membuat ruangan terasa penuh. Ukuran dan warna bisa custom.',
    images: gallery('kabinet-rak-gantung', ['Kabinet & Rak Gantung (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '100 x 40 x 85 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 2400000,
    featured: false,
  },
];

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
