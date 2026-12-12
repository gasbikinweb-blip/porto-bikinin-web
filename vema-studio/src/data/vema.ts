// Konten website Vema Studio. Sumber: caption & foto Instagram @vema.studio (Des 2024 – Des 2026).
// Tidak ada harga, angka, atau testimoni karangan. Klaim baru WAJIB dikonfirmasi pemilik dulu.
import { highlights, posts, type PostImage } from './media.generated';

export const site = {
  name: 'Vema Studio',
  tagline: 'Arsitek & desain interior',
  city: 'Malang, Jawa Timur',
  // Lokasi yang tertulis di caption proyek
  areas: ['Malang', 'Karangploso', 'Sumberpucung', 'Mojokerto'],
  instagram: 'https://www.instagram.com/vema.studio/',
  threads: 'https://www.threads.com/@vema.studio',
  // "Follow juga Instagram kita yang lainnya" (caption)
  group: [
    { handle: '@vema.studio', role: 'Desain arsitektur & interior', url: 'https://www.instagram.com/vema.studio/' },
    { handle: '@vema.building', role: 'Bangun & renovasi', url: 'https://www.instagram.com/vema.building/' },
    { handle: '@vema_interior', role: 'Pengerjaan interior', url: 'https://www.instagram.com/vema_interior/' },
    { handle: '@vema.furniture', role: 'Furniture custom', url: 'https://www.instagram.com/vema.furniture/' },
    { handle: '@vema.foundation', role: 'Vema Foundation', url: 'https://www.instagram.com/vema.foundation/' },
  ],
} as const;

export const navLinks = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#karya', label: 'Karya' },
  { href: '#layanan', label: 'Layanan' },
  { href: '#sorotan', label: 'Video' },
  { href: '#proses', label: 'Proses' },
  { href: '#kontak', label: 'Kontak' },
] as const;

export type Category = 'arsitektur' | 'interior-rumah' | 'kitchen-set' | 'komersial' | 'pendidikan';

export const categories: { id: Category | 'semua'; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'arsitektur', label: 'Arsitektur' },
  { id: 'interior-rumah', label: 'Interior rumah' },
  { id: 'kitchen-set', label: 'Kitchen set' },
  { id: 'komersial', label: 'Komersial' },
  { id: 'pendidikan', label: 'Kampus & sekolah' },
];

export type Karya = {
  slug: string;
  title: string;
  category: Category;
  /** Ringkasan dari caption Instagram */
  text: string;
  location?: string;
  codes: readonly string[];
};

const list: Karya[] = [
  {
    slug: 'rumah-klasik-modern',
    title: 'Rumah Klasik Modern',
    category: 'arsitektur',
    text: 'Rumah klasik yang tampil megah lewat detail, simetri, dan material premium. Versi modernnya mempertahankan bentuk dasar klasik dengan ukiran yang dikurangi, lebih bersih dan cocok untuk anak muda.',
    codes: ['DX0iifXCTrn', 'DX0ijQpiWT6', 'DX0ihNvCVgD'],
  },
  {
    slug: 'rumah-modern-minimalis',
    title: 'Rumah Modern Minimalis',
    category: 'arsitektur',
    text: 'Tiga gaya fasad rumah modern minimalis: tropis, kontemporer, dan industrial.',
    codes: ['DdGRak7Ji0I', 'DdP_dtopQH5', 'DdYThNtJWJx'],
  },
  {
    slug: 'kantor-pd-muhammadiyah',
    title: 'Kantor Pimpinan Daerah Muhammadiyah',
    category: 'arsitektur',
    location: 'Kabupaten Malang',
    text: 'Desain gedung kantor dengan perpaduan ornamen modern dan Islami, tampak depan dan tampak samping versi malam dengan pencahayaan LED.',
    codes: ['Ddio7IhJIEh', 'DdpyqaEJgIK', 'Dd0BJuJpCDb'],
  },
  {
    slug: 'lapangan-multifungsi',
    title: 'Lapangan Multifungsi PPAI Darun Najah 2',
    category: 'pendidikan',
    location: 'Malang',
    text: 'Lapangan multifungsi untuk futsal, basket, dan voli/badminton dalam satu area. Hemat lahan, hemat biaya, berpagar penuh, dan tampil modern.',
    codes: ['Dd8Y6DtJCOW', 'Dd8Y37rpzBW', 'Dd8Y3B1pq22'],
  },
  {
    slug: 'smart-class',
    title: 'Smart Class',
    category: 'pendidikan',
    text: 'Ruang kelas modern minimalis futuristis dengan sentuhan warm Japandi. Dinding depan "theater focus" dengan TV interaktif di antara glassboard, palet kayu dan beige yang menenangkan, serta meja kursi beroda yang siap untuk diskusi kelompok.',
    codes: ['DeQUuply3VL', 'DeYFYm0p2XR', 'DefxrpnyORW'],
  },
  {
    slug: 'perpustakaan-darun-najah',
    title: 'Perpustakaan PPAI Darun Najah 2',
    category: 'pendidikan',
    location: 'Karangploso, Malang',
    text: 'Perpustakaan bergaya Japandi yang tenang, terang, dan fleksibel. Perpaduan warna netral, material kayu, dan pencahayaan hangat membuat betah membaca.',
    codes: ['DgjNor2zRcT', 'DgtdvsXzQm1'],
  },
  {
    slug: 'resepsionis-al-mawaa',
    title: "Ruang Resepsionis Al-Ma'waa",
    category: 'pendidikan',
    location: 'Sumberpucung, Malang',
    text: 'Desain dan dimensi meja resepsionis dengan garis lengkung kayu dan aksen lampu, lengkap dengan gambar ukuran.',
    codes: ['DfV2SUTyM_g', 'DfOOh-byveo', 'Dfg080xSWne'],
  },
  {
    slug: 'ruang-dekan-umm',
    title: 'Ruang Dekan UMM',
    category: 'pendidikan',
    location: 'Universitas Muhammadiyah Malang',
    text: 'Interior ruang dekan yang modern dan berwibawa. Kemewahan dihadirkan lewat ketenangan, proporsi, dan detail finishing.',
    codes: ['DaCAYBQJHz1', 'DaJ1OPPJ7FO', 'DaSKltKpuct'],
  },
  {
    slug: 'ruang-dirsaintek-umm',
    title: 'Ruang Dirsaintek UMM',
    category: 'pendidikan',
    location: 'Universitas Muhammadiyah Malang',
    text: 'Plot desain (penataan dan visual ruang sesuai layout) dengan konsep modern contemporary workplace dan pendekatan biofilik: efisien, tetap nyaman.',
    codes: ['DawUQbxyHs2', 'DawUL2QSv-Q', 'DawUInuyWIQ'],
  },
  {
    slug: 'minimarket-darun-najah',
    title: 'Minimarket PPAI Darun Najah 2',
    category: 'komersial',
    location: 'Malang',
    text: 'Minimarket bertema Modern Emerald Luxury: hijau emerald bertemu aksen emas. Elegan tanpa berlebihan, fungsional untuk belanja sehari-hari.',
    codes: ['DZmS85epvDZ', 'DZuACLFJgSj', 'DZ6WtFRJFs5'],
  },
  {
    slug: 'cafe-botani',
    title: 'Cafe Botani',
    category: 'komersial',
    text: 'Cafe minimalis dengan sentuhan abu-abu elegan. Interiornya memaksimalkan ruang agar terasa luas, fasadnya mengundang rasa ingin tahu.',
    codes: ['DE3jXe8TGle', 'DEowrHjJpLA', 'DEyeMR8PZA0'],
  },
  {
    slug: 'toko-pasar-kemasan',
    title: 'Toko Pasar Kemasan',
    category: 'komersial',
    text: 'Interior toko dengan warna netral putih dan kayu cokelat agar terlihat bersih, elegan, dan menyenangkan untuk berbelanja.',
    codes: ['DD5xiURT0xu', 'DD_Kdcfvk8V'],
  },
  {
    slug: 'ruang-kerja-kantor',
    title: 'Ruang Kerja & Ruang Tunggu',
    category: 'komersial',
    text: 'Interior ruang kerja dan ruang tunggu kantor yang minimalis, rapi, dan fungsional.',
    codes: ['DMZOX6ZSSRZ', 'DMtuZNVyufD', 'DM6xY1FSW0z'],
  },
  {
    slug: 'kitchen-set',
    title: 'Kitchen Set Custom',
    category: 'kitchen-set',
    text: 'Kitchen set elegan dan fungsional: kombinasi putih dan kayu, layout efisien dengan kitchen island, hingga dapur minimalis yang membuat rumah terlihat lebih mahal dengan budget masuk akal.',
    codes: ['DSELorFkoOa', 'DSloKeJkvW0', 'DU15l5PEn71', 'DYlgb-UCRX-', 'DQvUUm_EvWF'],
  },
  {
    slug: 'ruang-makan',
    title: 'Ruang Makan',
    category: 'interior-rumah',
    text: 'Desain ruang makan minimalis yang hangat untuk berkumpul bersama keluarga.',
    codes: ['DQfvpJAEud0', 'DRs_4j7Eilb'],
  },
  {
    slug: 'japandi',
    title: 'Interior Japandi',
    category: 'interior-rumah',
    text: 'Jepang mengajarkan kesederhanaan yang mindful, Skandinavia mengajarkan kehangatan yang fungsional. Meja kayu, kursi tenang, kabinet tinggi berwarna terang yang membuat ruang kecil terasa luas.',
    codes: ['DZWdZQlJKtU', 'DZbWxrhpiaz', 'DZgoi_xpIDQ', 'De8NraGyARW'],
  },
  {
    slug: 'sudut-rumah',
    title: 'Backdrop TV & Bawah Tangga',
    category: 'interior-rumah',
    text: 'Tidak ada ruang yang sia-sia kalau desainnya tepat. Ruang bawah tangga jadi fungsional, dinding kosong jadi backdrop TV minimalis yang membuat rumah naik kelas.',
    codes: ['DYdy-IVJAeE', 'DY3U2GbJkNE'],
  },
  {
    slug: 'kamar-tidur',
    title: 'Kamar Tidur',
    category: 'interior-rumah',
    text: 'Pilihan desain kamar tidur, dari yang minimalis sampai kamar anak bertema.',
    codes: ['De0bskDypNY'],
  },
];

export type KaryaFull = Karya & { images: (PostImage & { link: string; date: string })[]; date: string };

export const karya: KaryaFull[] = list.map((k) => {
  const ps = k.codes.map((c) => posts[c]).filter((p): p is NonNullable<typeof p> => !!p);
  const images = ps.flatMap((p) => p.images.map((im) => ({ ...im, link: p.link, date: p.date })));
  const date = ps.map((p) => p.date).sort().at(-1) ?? '';
  return { ...k, images, date };
});

/** Carousel edukasi dari Instagram */
export const inspirasi = [
  { slug: 'warna-rumah-minimalis', title: 'Warna yang cocok untuk interior rumah minimalis', post: posts.DcxHPHICbnD },
  { slug: 'tips-interior', title: 'Tips interior design: ruang lebih nyaman & estetik', post: posts.DdBNDjwCSpN },
].filter((x) => !!x.post);

export const testimoni = posts.De3KwHMSsY8;

// Galeri video per kategori (dari sorotan Instagram). Penjelasan bersifat umum dan menggambarkan isi videonya,
// tanpa angka, nama, atau klaim yang tidak bisa dibuktikan. TODO: minta pemilik mengecek.
const videoInfo: Record<string, { name: string; title: string; text: string; points: string[] }> = {
  'kamar-tidur': {
    name: 'Kamar tidur',
    title: 'Kamar tidur yang tenang dan rapi',
    text: 'Pilihan desain kamar tidur dari yang minimalis sampai kamar anak bertema. Penataan tempat tidur, lemari, meja, dan pencahayaan dibuat agar ruang terasa lega dan nyaman untuk istirahat.',
    points: ['Kamar utama & kamar anak', 'Lemari & meja menyatu dengan desain', 'Pilihan konsep "this or that" untuk dibandingkan'],
  },
  'kitchen-set': {
    name: 'Kitchen set',
    title: 'Kitchen set yang enak dipakai memasak',
    text: 'Desain dapur dan kitchen set dengan alur kerja yang efisien: area simpan, area masak, dan area cuci ditata supaya praktis dan tetap bersih dilihat.',
    points: ['Kabinet atas & bawah sesuai ukuran dapur', 'Kombinasi warna putih, kayu, hingga abu', 'Bisa dilanjutkan pengerjaannya bersama grup Vema'],
  },
  'ruang-makan': {
    name: 'Ruang makan',
    title: 'Ruang makan untuk berkumpul',
    text: 'Desain ruang makan yang hangat untuk keluarga, dari meja makan, pencahayaan gantung, sampai dekorasi dinding yang serasi dengan ruang di sekitarnya.',
    points: ['Penataan meja & kursi makan', 'Lampu gantung sebagai titik fokus', 'Menyatu dengan dapur atau ruang keluarga'],
  },
  'backdrop-tv': {
    name: 'Backdrop TV',
    title: 'Backdrop TV yang membuat ruang naik kelas',
    text: 'Dinding TV dirancang sebagai pusat perhatian ruang keluarga, lengkap dengan rak, kabinet, dan permainan material agar rapi sekaligus fungsional.',
    points: ['Rak & kabinet penyimpanan', 'Panel dinding dan pencahayaan', 'Dari desain sampai hasil jadi'],
  },
  'vila-mojokerto': {
    name: 'Vila Mojokerto',
    title: 'Interior vila di Mojokerto',
    text: 'Tur visual interior sebuah vila di Mojokerto dengan nuansa klasik yang elegan: panel dinding, tirai, dan perabot yang dipilih untuk suasana mewah namun tetap hangat.',
    points: ['Nuansa klasik elegan', 'Panel dinding & detail dekoratif', 'Visual 3D per ruang'],
  },
  apotek: {
    name: 'Apotek',
    title: 'Desain interior apotek',
    text: 'Interior apotek yang bersih dan mudah dikenali: rak obat tertata, meja layanan yang jelas, dan warna brand yang konsisten agar pelanggan nyaman.',
    points: ['Rak display tertata', 'Meja layanan & ruang konsultasi', 'Warna sesuai identitas usaha'],
  },
  'kamar-mandi': {
    name: 'Kamar mandi',
    title: 'Kamar mandi yang bersih dan praktis',
    text: 'Desain kamar mandi dengan pembagian area basah dan kering, kabinet wastafel, serta pilihan keramik yang membuat ruang kecil terasa lebih luas.',
    points: ['Area basah & kering', 'Kabinet wastafel', 'Pemilihan keramik & warna'],
  },
  'ruang-tamu': {
    name: 'Ruang tamu',
    title: 'Ruang tamu yang menyambut',
    text: 'Pilihan konsep ruang tamu untuk dibandingkan, dari penataan sofa, rak, sampai warna dinding yang membuat tamu betah.',
    points: ['Perbandingan dua konsep', 'Penataan sofa & rak'],
  },
  tangga: {
    name: 'Tangga',
    title: 'Ruang bawah tangga yang berguna',
    text: 'Ruang di bawah tangga dimanfaatkan menjadi rak dan area simpan, sehingga tidak ada sudut rumah yang terbuang.',
    points: ['Rak & lemari bawah tangga', 'Hemat ruang'],
  },
};

/** Sorotan (highlight story Instagram) per kategori, urutan tampil */
export const sorotan = ['kamar-tidur', 'kitchen-set', 'ruang-makan', 'backdrop-tv', 'vila-mojokerto', 'apotek', 'kamar-mandi', 'ruang-tamu', 'tangga']
  .filter((k) => highlights[k]?.items.length)
  .map((k) => ({ slug: k, ...videoInfo[k]!, items: highlights[k]!.items }));

export const services = [
  {
    id: 'arsitektur',
    name: 'Desain Arsitektur',
    text: 'Desain rumah tinggal, gedung kantor, dan fasad: klasik, modern minimalis tropis, kontemporer, sampai industrial.',
    points: ['Desain rumah & fasad', 'Gedung kantor & lembaga', 'Visual 3D tampak siang/malam'],
    karya: 'rumah-klasik-modern',
  },
  {
    id: 'interior',
    name: 'Desain Interior',
    text: 'Interior rumah, kantor, kampus, sekolah, cafe, dan toko. Gaya Japandi, minimalis, sampai modern luxury.',
    points: ['Plot desain & layout', 'Visual 3D interior', 'Gambar dimensi'],
    karya: 'ruang-dekan-umm',
  },
  {
    id: 'kitchen-set',
    name: 'Kitchen Set & Furniture',
    text: 'Kitchen set, backdrop TV, lemari, dan furniture custom yang dirancang sesuai ukuran dan kebutuhan ruang.',
    points: ['Kitchen set custom', 'Backdrop TV & kabinet', 'Furniture custom (@vema.furniture)'],
    karya: 'kitchen-set',
  },
  {
    id: 'bangun',
    name: 'Bangun & Renovasi',
    text: 'Desain diwujudkan menjadi bangunan nyata bersama tim @vema.building, dari rumah tinggal hingga renovasi.',
    points: ['Bangun rumah', 'Renovasi', 'Pengerjaan interior'],
    karya: 'rumah-modern-minimalis',
  },
] as const;

// Alur umum. TODO: konfirmasi detail tahapan & biaya desain ke pemilik
export const steps = [
  { title: 'Konsultasi', text: 'Ceritakan kebutuhan, gaya yang disukai, dan ukuran ruang lewat WhatsApp.', karya: 'kamar-tidur', img: 0 },
  { title: 'Plot desain', text: 'Penataan layout ruang agar alur dan fungsinya pas.', karya: 'ruang-dirsaintek-umm', img: 0 },
  { title: 'Visual 3D', text: 'Gambaran desain 3D dengan warna dan material, bisa direvisi.', karya: 'rumah-klasik-modern', img: 0 },
  { title: 'Gambar kerja', text: 'Gambar dimensi dan detail untuk pelaksanaan.', karya: 'resepsionis-al-mawaa', img: 1 },
  { title: 'Wujudkan', text: 'Dikerjakan bersama tim Vema Building, Vema Interior, dan Vema Furniture.', karya: 'kitchen-set', img: 0 },
] as const;

// Jawaban tidak memuat harga/durasi karangan; detail diarahkan ke konsultasi.
export const faqs = [
  {
    q: 'Vema Studio melayani apa saja?',
    a: 'Desain arsitektur (rumah, kantor, fasad), desain interior (rumah, kantor, kampus, sekolah, cafe, toko), serta kitchen set dan furniture custom. Pembangunan dan renovasi dikerjakan bersama @vema.building.',
  },
  {
    q: 'Di mana lokasi Vema Studio?',
    a: 'Kami berbasis di Malang, Jawa Timur. Proyek kami antara lain di Malang, Karangploso, Sumberpucung, dan Mojokerto. Untuk lokasi lain silakan tanyakan lewat WhatsApp.',
  },
  {
    q: 'Apakah bisa desain saja tanpa pembangunan?',
    a: 'Bisa. Silakan ceritakan kebutuhan Anda, tim kami akan menjelaskan pilihan layanannya.',
  },
  {
    q: 'Berapa biaya desainnya?',
    a: 'Biaya tergantung luas, jenis ruang, dan lingkup pekerjaan. Hubungi kami lewat WhatsApp untuk penawaran.',
  },
  {
    q: 'Apakah desainnya bisa direvisi?',
    a: 'Desain dibahas bersama sebelum dilanjutkan. Detail jumlah revisi disampaikan saat konsultasi.',
  },
] as const;
