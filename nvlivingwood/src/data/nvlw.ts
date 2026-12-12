// Konten website NV Living Wood. Sumber: caption & foto Instagram @nvlivingwood (Feb – Nov 2026)
// dan informasi dari pemilik. Tidak ada harga, angka, atau testimoni karangan.
import { highlights, posts, type Media } from './media.generated';

export const site = {
  name: 'NV Living Wood',
  tagline: 'Custom furniture kayu jati',
  city: 'Jepara, Jawa Tengah',
  showroom: 'Jl. Setrekan, Troso RT 07/RW 10, Pecangaan, Jepara',
  email: 'nvlivingwood@gmail.com',
  instagram: 'https://www.instagram.com/nvlivingwood/',
  threads: 'https://www.threads.net/@nvlivingwood',
  maps: 'https://www.google.com/maps/search/?api=1&query=Troso%2C%20Pecangaan%2C%20Jepara',
} as const;

export const navLinks = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#koleksi', label: 'Koleksi' },
  { href: '#workshop', label: 'Workshop' },
  { href: '#testimoni', label: 'Testimoni' },
  { href: '#sorotan', label: 'Sorotan' },
  { href: '#proses', label: 'Cara pesan' },
  { href: '#kontak', label: 'Kontak' },
] as const;

export type Category = 'kursi' | 'sofa' | 'set' | 'kabinet' | 'lainnya';

export const categories: { id: Category | 'semua'; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'kursi', label: 'Kursi' },
  { id: 'sofa', label: 'Sofa' },
  { id: 'set', label: 'Set meja & kursi' },
  { id: 'kabinet', label: 'Buffet' },
  { id: 'lainnya', label: 'Lainnya' },
];

type Spec = { label: string; value: string };

export type Product = {
  slug: string;
  name: string;
  category: Category;
  /** Cerita produk dari caption Instagram */
  text: string;
  specs: Spec[];
  codes: string[];
};

const teak = { label: 'Material', value: 'Kayu jati (teak wood)' };

const list: Product[] = [
  {
    slug: 'hiroshima-chair',
    name: 'Hiroshima Chair',
    category: 'kursi',
    text: 'Kursi makan jati berlengan dengan sandaran melengkung yang lembut. Tersedia dengan beberapa pilihan kain jok.',
    specs: [teak, { label: 'Finishing', value: 'Natural' }, { label: 'Kain', value: 'Daphnie Chestnut, Rivoli, Tomford' }, { label: 'Dimensi', value: 'P 55 × L 55 × T 80 cm' }],
    codes: ['Df1G3s6kstl', 'Df1Gji-SAXs', 'Df1GqqfSyH6', 'DbGEn_cEsBW', 'DbGENIHSZOr', 'DbGEZUsS61g', 'Da1q3KdEq5x', 'Da1qlnlS1l0', 'Da1qtTmS0ce', 'DYTzxL8ksGs', 'DYTzffDSJkk', 'DYTzmJIyvKM'],
  },
  {
    slug: 'neva-chair-coffee-table',
    name: 'Neva Chair × Coffee Table',
    category: 'set',
    text: 'Set kursi santai Neva dengan coffee table jati, cocok untuk sudut ruang tamu atau teras.',
    specs: [teak, { label: 'Finishing', value: 'Natural' }],
    codes: ['DftrJJxkmmb', 'DfqiqHZy3OF', 'Dfqi09JS7iq'],
  },
  {
    slug: 'solo-chair-dining-set',
    name: 'Solo Chair × Dining Table × Bench',
    category: 'set',
    text: 'Set ruang makan: kursi Solo, meja makan, dan bangku panjang dari kayu jati.',
    specs: [teak, { label: 'Finishing', value: 'Natural' }],
    codes: ['DfoOyxGkvTA', 'DfoOMHDSWH9', 'DfoOeVZy0AJ'],
  },
  {
    slug: 'sofa-311-coffee-table',
    name: 'Sofa 3.1.1 × Coffee Table',
    category: 'sofa',
    text: 'Satu set sofa 3 dudukan dan 2 single dengan coffee table, rangka jati dan kain Muuto.',
    specs: [teak, { label: 'Finishing', value: 'Natural' }, { label: 'Kain', value: 'Muuto' }],
    codes: ['Dfd6xdVmW9v', 'Dfd6SzRA3qx', 'Dfd6fq5g3VL'],
  },
  {
    slug: 'sofa-kerang',
    name: 'Sofa Kerang',
    category: 'sofa',
    text: 'Sofa dengan sandaran berbentuk kerang yang lembut, rangka jati natural.',
    specs: [teak, { label: 'Finishing', value: 'Natural' }, { label: 'Kain', value: 'Tomford' }],
    codes: ['DdLN_ERkrfz', 'DdLNwLvS112', 'DdLN0_mSRn6'],
  },
  {
    slug: 'lenong-chair-coffee-table',
    name: 'Lenong Chair × Coffee Table',
    category: 'set',
    text: 'Kursi Lenong berbahan jati dan rotan dengan coffee table, ringan dipandang dan hangat di ruangan.',
    specs: [{ label: 'Material', value: 'Kayu jati & rotan' }, { label: 'Finishing', value: 'Natural' }],
    codes: ['DcuwKOzkiRl', 'Dcuvo9zSXs_', 'Dcuv7SKSv7J'],
  },
  {
    slug: 'set-boa-121',
    name: 'Set BOA 1:2:1 × Coffee Table',
    category: 'sofa',
    text: 'Set sofa BOA dengan komposisi 1 – 2 – 1 dudukan dan coffee table, rangka jati dan kain Muuto.',
    specs: [teak, { label: 'Finishing', value: 'Natural' }, { label: 'Kain', value: 'Muuto' }],
    codes: ['DcdFvU2FK5u', 'DcdFXdIgxKy', 'DcdFjKSAeVr'],
  },
  {
    slug: 'sofa-l',
    name: 'Sofa L',
    category: 'sofa',
    text: 'Sofa sudut bentuk L berangka jati dengan finishing dark brown dan kain Kimmy.',
    specs: [teak, { label: 'Finishing', value: 'Dark brown' }, { label: 'Kain', value: 'Kimmy' }, { label: 'Dimensi', value: 'P 360 & 250 × L 95 cm' }],
    codes: ['DX5_IYbkrio', 'DX5-5T8kvir', 'DX5-8hYy1xR'],
  },
  {
    slug: 'buffet-rattan',
    name: 'Buffet Rattan',
    category: 'kabinet',
    text: 'Buffet panjang dengan pintu anyaman rotan, rangka jati finishing dark brown.',
    specs: [teak, { label: 'Finishing', value: 'Dark brown' }, { label: 'Dimensi', value: 'P 200 × T 80 × L 45 cm' }],
    codes: ['DXvdyK8ktEr', 'DXvdVUlEkaU', 'DXvdbI7yTJH'],
  },
  {
    slug: 'stecking-chair',
    name: 'Stecking Chair',
    category: 'kursi',
    text: 'Kursi jati berdesain ramping dengan finishing dark brown.',
    specs: [teak, { label: 'Finishing', value: 'Dark brown' }],
    codes: ['DV0esP4EulN', 'DV0e231kvhy'],
  },
  {
    slug: 'lenox-chair',
    name: 'Lenox Chair',
    category: 'kursi',
    text: 'Kursi jati natural dengan jok kain Oscar.',
    specs: [teak, { label: 'Finishing', value: 'Natural' }, { label: 'Kain', value: 'Oscar' }],
    codes: ['DVpraiiEpHB', 'DVprE7rEmaX', 'DVprSBFEgEJ'],
  },
  {
    slug: 'elbow-chair',
    name: 'Elbow Chair',
    category: 'kursi',
    text: 'Terinspirasi CH20 Elbow Chair karya Hans J. Wegner (1956): minimalis, ergonomis, dan menjadi pusat perhatian di ruangan.',
    specs: [teak, { label: 'Finishing', value: 'Coco brown' }, { label: 'Kain', value: 'Oscar' }],
    codes: ['DVffOMvkkWe', 'DVfeARnEmPT', 'DVfezHekj9C'],
  },
  {
    slug: 'lounge-chair',
    name: 'Lounge Chair',
    category: 'kursi',
    text: 'Kursi santai rendah dan ergonomis (sering disebut kursi malas), rangka jati walnut tua dengan kulit sintetis.',
    specs: [{ label: 'Material', value: 'Kayu jati & kulit sintetis' }, { label: 'Finishing', value: 'Walnut tua' }],
    codes: ['DVKtiCCEptT', 'DVKsiwZEv08', 'DVKtFYwknc6'],
  },
  {
    slug: 'wishbone-chair',
    name: 'Wishbone Chair',
    category: 'kursi',
    text: 'Kursi Y yang terinspirasi desain Hans Wegner (1949): sandaran kayu melengkung berbentuk Y dan dudukan anyaman rotan sintetis.',
    specs: [{ label: 'Material', value: 'Kayu jati & rotan sintetis' }, { label: 'Finishing', value: 'Natural' }],
    codes: ['DVInLmREi0E', 'DVIlvZYEh-q', 'DVImJvRkv3O'],
  },
  {
    slug: 'kennedy-chair',
    name: 'Kennedy Chair',
    category: 'kursi',
    text: 'Reproduksi kursi klasik Hans Wegner yang terkenal dari debat televisi Kennedy – Nixon tahun 1960. Menghadirkan keanggunan instan ke ruangan mana pun.',
    specs: [{ label: 'Material', value: 'Kayu jati & rotan sintetis twisted' }, { label: 'Finishing', value: 'Natural' }],
    codes: ['DVFlDCUEq2x', 'DVFjdX-knaB', 'DVFkZFREgZc'],
  },
  {
    slug: 'jeanneret-chair',
    name: 'Jeanneret (Chandigarh) Chair',
    category: 'kursi',
    text: 'Kursi ikonik mid-century rancangan Pierre Jeanneret (1950-an) untuk kota Chandigarh, India: kaki berbentuk V yang khas, anyaman rotan, minimalis dan jujur pada material.',
    specs: [{ label: 'Material', value: 'Kayu jati & rotan' }, { label: 'Finishing', value: 'Black' }],
    codes: ['DVDDV4CkrgS', 'DVDB-4KEhcA', 'DVDCob4ktcS'],
  },
  {
    slug: 'chair-bar-stool',
    name: 'Chair Bar Stool',
    category: 'kursi',
    text: 'Kursi bar jati dengan jok kain Scandinavian ultra soft.',
    specs: [teak, { label: 'Kain', value: 'Scandinavian ultra soft' }],
    codes: ['DVAiWtsEli8', 'DVAhmwLkkby', 'DVAiJGGElwQ'],
  },
];

// Post yang belum masuk produk mana pun tetap ditampilkan (supaya semua aset terpakai)
const used = new Set(list.flatMap((p) => p.codes));
const rest = Object.keys(posts).filter((c) => !used.has(c));
if (rest.length) {
  list.push({
    slug: 'koleksi-lainnya',
    name: 'Koleksi Lainnya',
    category: 'lainnya',
    text: 'Karya lain dari workshop NV Living Wood di Jepara.',
    specs: [teak],
    codes: rest,
  });
}

export type ProductFull = Product & { media: (Media & { link: string })[]; link: string; date: string };

export const products: ProductFull[] = list.map((p) => {
  const ps = p.codes.map((c) => posts[c]).filter((x): x is NonNullable<typeof x> => !!x);
  // Foto dulu, video di belakang
  const all = ps.flatMap((x) => x.media.map((m) => ({ ...m, link: x.link })));
  const media = [...all.filter((m) => m.type === 'image'), ...all.filter((m) => m.type === 'video')];
  const date = ps.map((x) => x.date).sort().at(-1) ?? '';
  return { ...p, media, link: ps[0]?.link ?? site.instagram, date };
});

// Penjelasan tiap sorotan. Kalimat umum yang menggambarkan isi foto/video, tanpa angka, nama,
// atau klaim yang tidak bisa dibuktikan. TODO: minta pemilik mengecek & melengkapi.
type Story = { slug: string; name: string; title: string; text: string; points: string[] };
const stories: Story[] = [
  {
    slug: 'workshop',
    name: 'Workshop',
    title: 'Workshop kami di Troso, Jepara',
    text: 'Di sinilah setiap furniture NV Living Wood dibuat. Tim pengrajin kami mengerjakan kayu jati dari bentuk kasar sampai menjadi kursi, sofa, dan meja yang siap dipakai.',
    points: ['Dikerjakan langsung oleh tim pengrajin kami', 'Kayu jati diolah di workshop sendiri', 'Pesanan custom dikerjakan sesuai ukuran yang disepakati'],
  },
  {
    slug: 'prosess',
    name: 'Proses produksi',
    title: 'Dari kayu jati sampai siap dikirim',
    text: 'Setiap produk melewati beberapa tahap: pembentukan komponen, perakitan rangka, penghalusan, finishing, lalu pemasangan jok atau anyaman rotan sesuai model.',
    points: ['Pembentukan & perakitan rangka', 'Penghalusan permukaan sebelum finishing', 'Pemasangan jok kain atau anyaman rotan'],
  },
  {
    slug: 'test-produk',
    name: 'Test produk',
    title: 'Dicoba dulu sebelum dikirim',
    text: 'Sebelum dikemas, produk dicek dan dicoba langsung oleh tim kami untuk memastikan kokoh, nyaman diduduki, dan rapi finishingnya.',
    points: ['Cek kekokohan rangka', 'Cek kenyamanan duduk', 'Cek kerapian finishing & jok'],
  },
  {
    slug: 'shipping',
    name: 'Pengiriman',
    title: 'Dikemas rapi, dikirim ke tujuan',
    text: 'Furniture dikemas dengan pelindung agar aman di perjalanan, lalu dimuat untuk dikirim ke alamat pelanggan.',
    points: ['Dikemas dengan pelindung', 'Pemuatan barang didokumentasikan', 'Detail ekspedisi dibahas saat pemesanan'],
  },
  {
    slug: 'project-home',
    name: 'Project home',
    title: 'Furniture kami di rumah pelanggan',
    text: 'Contoh furniture NV Living Wood setelah terpasang di rumah, menyatu dengan ruang dan dekorasi pemiliknya.',
    points: ['Hasil nyata setelah terpasang', 'Bisa jadi inspirasi penataan ruang'],
  },
  {
    slug: 'office',
    name: 'Office',
    title: 'Kantor & showroom',
    text: 'Tempat kami menerima tamu dan menampilkan sebagian koleksi. Silakan kabari lewat WhatsApp sebelum berkunjung.',
    points: [`Showroom: ${site.showroom}`, 'Kabari dulu sebelum datang'],
  },
  {
    slug: 'visit',
    name: 'Kunjungan',
    title: 'Kunjungan ke workshop',
    text: 'Pelanggan dan rekan bisnis yang datang untuk melihat langsung proses pembuatan dan kualitas kayu jati kami.',
    points: ['Melihat proses pembuatan secara langsung', 'Diskusi model & ukuran di tempat'],
  },
  {
    slug: 'activity',
    name: 'Aktivitas',
    title: 'Keseharian tim NV Living Wood',
    text: 'Potret kegiatan sehari-hari tim kami, dari workshop sampai persiapan pesanan.',
    points: ['Dokumentasi kegiatan tim'],
  },
  {
    slug: 'ifex-26',
    name: 'IFEX 2026',
    title: 'Di pameran IFEX 2026',
    text: 'Dokumentasi kami di IFEX 2026, pameran furniture dan kerajinan internasional di Indonesia.',
    points: ['Pameran furniture internasional', 'Bertemu pelaku industri furniture'],
  },
  {
    slug: 'malaysia',
    name: 'Malaysia',
    title: 'Bersama pelanggan dari Malaysia',
    text: 'Dokumentasi pesanan dan kerja sama NV Living Wood dengan pelanggan dari Malaysia.',
    points: ['Melayani pesanan luar negeri'],
  },
  {
    slug: 'afrika-selatan',
    name: 'Afrika Selatan',
    title: 'Bersama pelanggan dari Afrika Selatan',
    text: 'Dokumentasi pesanan dan kerja sama NV Living Wood dengan pelanggan dari Afrika Selatan.',
    points: ['Melayani pesanan luar negeri'],
  },
  {
    slug: 'license',
    name: 'Legalitas',
    title: 'Legalitas usaha',
    text: 'Dokumen legalitas usaha NV Living Wood.',
    points: ['Usaha terdaftar'],
  },
  {
    slug: 'kayu',
    name: 'Kayu jati',
    title: 'Bahan utama: kayu jati',
    text: 'Kayu jati dipilih karena kuat, tahan lama, dan seratnya indah. Inilah bahan dasar hampir semua produk kami.',
    points: ['Kuat & tahan lama', 'Serat kayu yang khas'],
  },
];

const withItems = (st: Story) => ({ ...st, items: highlights[st.slug]?.items ?? [] });

/** Galeri workshop: gabungan sorotan Workshop & Proses */
export const workshop = ['workshop', 'prosess', 'test-produk'].map((k) => stories.find((x) => x.slug === k)!).map(withItems);

/** Sorotan lainnya (tanpa workshop, proses, test produk & testimoni yang punya section sendiri) */
export const sorotan = stories
  .filter((st) => !['workshop', 'prosess', 'test-produk'].includes(st.slug))
  .map(withItems)
  .filter((st) => st.items.length);

/** Testimoni: tangkapan layar chat & bukti transfer dari sorotan Instagram (dipublikasikan sendiri oleh NV Living Wood) */
export const testimoni = highlights.testimoni?.items ?? [];

export const steps = [
  { title: 'Pilih model', text: 'Pilih model dari koleksi atau kirim foto referensi desain Anda.' },
  { title: 'Konsultasi', text: 'Diskusikan ukuran, finishing, dan kain jok lewat WhatsApp.' },
  { title: 'Produksi', text: 'Dikerjakan pengrajin kayu jati di workshop kami di Jepara.' },
  { title: 'Cek kualitas', text: 'Produk dicoba dan dicek sebelum dikemas.' },
  { title: 'Kirim', text: 'Dikemas rapi lalu dikirim ke alamat Anda.' },
] as const;

export const faqs = [
  {
    q: 'Apakah bisa custom ukuran, warna, dan kain?',
    a: 'Bisa. NV Living Wood adalah custom furniture: ukuran, finishing, dan kain jok bisa disesuaikan. Hubungi kami lewat WhatsApp untuk diskusi.',
  },
  {
    q: 'Kayu apa yang dipakai?',
    a: 'Koleksi kami menggunakan kayu jati (teak wood), sebagian dikombinasikan dengan rotan atau rotan sintetis sesuai model.',
  },
  {
    q: 'Di mana showroom NV Living Wood?',
    a: `Showroom kami di ${site.showroom}. Silakan kabari lewat WhatsApp sebelum berkunjung.`,
  },
  {
    q: 'Berapa harga dan lama pengerjaannya?',
    a: 'Harga dan waktu pengerjaan tergantung model, ukuran, dan jumlah pesanan. Kirim model yang Anda inginkan lewat WhatsApp untuk penawaran.',
  },
  {
    q: 'Apakah bisa kirim ke luar kota atau luar negeri?',
    a: 'Kami melayani pengiriman. Detail ekspedisi dan biaya kirim dibahas saat pemesanan lewat WhatsApp.',
  },
] as const;
