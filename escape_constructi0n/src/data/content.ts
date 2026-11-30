// Konten halaman Escape Construction. Sumber: caption Instagram/Threads di assets_baru/.

export const services = [
  {
    img: '/images/interior/render-1.webp',
    title: 'Perencanaan & Desain',
    text: 'Konsep bangunan, denah, dan desain yang disesuaikan dengan kebutuhan, lahan, serta anggaran Anda.',
  },
  {
    img: '/video/lubang-pondasi.webp',
    title: 'RAB & Estimasi Biaya',
    text: 'Rencana Anggaran Biaya yang rinci dan transparan, termasuk perhitungan volume pekerjaan seperti pondasi.',
  },
  {
    img: '/video/site-inspection.webp',
    title: 'Pengawasan Konstruksi',
    text: 'Inspeksi rutin di lokasi agar pekerjaan sesuai gambar, spesifikasi material, dan jadwal.',
  },
  {
    img: '/video/dinding-kolom.webp',
    title: 'Pelaksanaan Konstruksi',
    text: 'Bangun rumah, kost, kafe, hingga kantor, dari pondasi, struktur, sampai finishing.',
  },
  {
    img: '/video/pasang-bata.webp',
    title: 'Renovasi',
    text: 'Perbaikan dan pengembangan bangunan lama, dari renovasi ringan sampai perubahan struktur.',
  },
  {
    img: '/images/interior/render-2.webp',
    title: 'Desain & Pekerjaan Interior',
    text: 'Kitchen set, wardrobe, backdrop TV, kamar tidur, ruang tamu, lengkap dengan pilihan material.',
  },
] as const;

export const serviceNames = services.map((s) => s.title);

export const projectTypes = [
  { label: 'Rumah Tinggal', hint: 'Bangun baru' },
  { label: 'Kost', hint: 'Properti sewa' },
  { label: 'Kafe', hint: 'Usaha' },
  { label: 'Kantor', hint: 'Komersial' },
  { label: 'Renovasi', hint: 'Bangunan lama' },
  { label: 'Interior', hint: 'Kitchen set & lainnya' },
];

const slides = (dir: string, n: number) =>
  Array.from({ length: n }, (_, i) => `/images/edukasi/${dir}/${String(i + 1).padStart(2, '0')}.webp`);

// Slide terakhir (berisi wajah/terima kasih) sengaja tidak dipakai
export const edukasi = [
  {
    title: 'Apa Itu Teknik Sipil?',
    text: 'Mengenal bidang teknik sipil dan perannya dalam setiap bangunan.',
    ratio: 'aspect-video',
    slides: slides('teknik-sipil', 9),
  },
  {
    title: 'Pondasi Batu Kali',
    text: 'Fungsi, bahan, dan tahapan pengerjaan pondasi batu kali.',
    ratio: 'aspect-video',
    slides: slides('pondasi-batu-kali', 6),
  },
  {
    title: 'Menghitung Volume Pondasi',
    text: 'Cara menghitung volume pondasi batu kali untuk RAB.',
    ratio: 'aspect-[4/5]',
    slides: slides('pondasi-volume', 4),
  },
  {
    title: 'Klasifikasi Kerusakan Gempa',
    text: 'Membaca tingkat kerusakan bangunan setelah gempa.',
    ratio: 'aspect-[4/5]',
    slides: slides('kerusakan-gempa', 6),
  },
  {
    title: 'Komponen Tangga',
    text: 'Bagian-bagian tangga dan ukuran yang nyaman digunakan.',
    ratio: 'aspect-[4/5]',
    slides: slides('komponen-tangga', 6),
  },
] as const;

export const steps = [
  { title: 'Konsultasi', text: 'Ceritakan kebutuhan, lokasi, dan anggaran Anda lewat WhatsApp.' },
  { title: 'Survei Lokasi', text: 'Kami meninjau lahan atau bangunan untuk memahami kondisinya.' },
  { title: 'Desain & RAB', text: 'Desain dan Rencana Anggaran Biaya disusun rinci dan transparan.' },
  { title: 'Pelaksanaan', text: 'Pekerjaan dimulai dengan pengawasan rutin dan laporan progres.' },
  { title: 'Serah Terima', text: 'Bangunan diperiksa bersama sebelum diserahkan kepada Anda.' },
] as const;

// TODO: konfirmasi jawaban FAQ dengan Escape Construction sebelum rilis
export const faqs = [
  {
    q: 'Area mana saja yang dilayani?',
    a: 'Kami melayani proyek di seluruh Bali, termasuk Denpasar, Badung, Nusa Dua, Gianyar, dan Tabanan.',
  },
  {
    q: 'Apakah bisa jasa desain atau RAB saja?',
    a: 'Bisa. Anda dapat memilih layanan perencanaan, desain, atau RAB saja, maupun paket hingga pelaksanaan konstruksi.',
  },
  {
    q: 'Bangunan apa saja yang bisa dikerjakan?',
    a: 'Rumah tinggal, kost, kafe, kantor, renovasi bangunan, hingga pekerjaan interior seperti kitchen set dan wardrobe.',
  },
  {
    q: 'Bagaimana cara memulai konsultasi?',
    a: 'Hubungi kami lewat WhatsApp, ceritakan rencana dan lokasi proyek Anda. Kami akan menjadwalkan diskusi dan survei.',
  },
] as const;
