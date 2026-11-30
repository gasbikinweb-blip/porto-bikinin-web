// Konten halaman Escape Construction. Sumber: caption Instagram/Threads di assets_baru/.

// Sumber: profil resmi Escape Construction (teks dari klien)
export const services = [
  {
    img: '/video/lubang-pondasi.webp',
    title: 'Perencanaan Bangunan',
    detail:
      'Kami menerjemahkan kebutuhan Anda menjadi konsep bangunan yang tepat: kebutuhan ruang, zonasi, hingga perkiraan anggaran sejak awal.',
    includes: [
      'Analisis kebutuhan & lahan',
      'Konsep massa & tata ruang',
      'Perkiraan anggaran awal',
    ],
    text: 'Perencanaan teknis dan konsep bangunan sesuai kebutuhan klien.',
  },
  {
    img: '/images/interior/render-1.webp',
    title: 'Desain & Gambar Kerja',
    detail:
      'Desain arsitektur yang fungsional lengkap dengan gambar kerja yang siap dipakai tukang di lapangan, sehingga pekerjaan lebih presisi.',
    includes: [
      'Denah, tampak, potongan',
      'Detail teknis & struktur',
      'Visual 3D eksterior / interior',
    ],
    text: 'Desain arsitektur, detail teknis, dan gambar kerja konstruksi.',
  },
  {
    img: '/images/edukasi/pondasi-volume/02.webp',
    title: 'RAB & Estimasi Biaya',
    detail:
      'Rencana Anggaran Biaya disusun dari perhitungan volume nyata per item pekerjaan, jadi Anda tahu ke mana setiap rupiah dibelanjakan.',
    includes: ['Perhitungan volume pekerjaan', 'Analisis harga satuan', 'Rekap anggaran per tahap'],
    text: 'Perhitungan volume, analisis biaya, dan estimasi anggaran pembangunan.',
  },
  {
    img: '/video/dinding-kolom.webp',
    title: 'Pelaksanaan Konstruksi',
    detail:
      'Tim kami membangun dari pondasi, struktur, dinding, atap, hingga finishing dengan memperhatikan mutu, waktu, dan biaya.',
    includes: [
      'Rumah, kost, kafe, kantor',
      'Jadwal kerja yang jelas',
      'Laporan progres foto & video',
    ],
    text: 'Pekerjaan pembangunan dengan memperhatikan mutu, waktu, dan biaya.',
  },
  {
    img: '/video/site-inspection.webp',
    title: 'Pengawasan Proyek',
    detail:
      'Pengawasan rutin di lokasi untuk memastikan pekerjaan sesuai gambar, spesifikasi material, dan jadwal yang disepakati.',
    includes: ['Inspeksi lapangan berkala', 'Kontrol mutu material', 'Laporan temuan & solusi'],
    text: 'Pengendalian dan pengawasan pekerjaan untuk menjaga kesesuaian teknis.',
  },
  {
    img: '/video/panel-interior-2.webp',
    title: 'Renovasi Bangunan',
    detail:
      'Solusi untuk memperbaiki, memperluas, atau memperbarui bangunan lama, termasuk pekerjaan interior seperti kitchen set dan panel dinding.',
    includes: [
      'Renovasi ringan hingga struktur',
      'Penambahan lantai / ruang',
      'Finishing & interior',
    ],
    text: 'Solusi renovasi dan pengembangan bangunan sesuai kebutuhan.',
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
  Array.from(
    { length: n },
    (_, i) => `/images/edukasi/${dir}/${String(i + 1).padStart(2, '0')}.webp`,
  );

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
  {
    title: 'Konsultasi',
    text: 'Ceritakan kebutuhan, lokasi, dan anggaran Anda lewat WhatsApp.',
    detail:
      'Tahap awal untuk memahami rencana Anda: jenis bangunan, kebutuhan ruang, lokasi, dan kisaran anggaran. Konsultasi awal gratis lewat WhatsApp.',
    points: [
      'Diskusi kebutuhan & gaya bangunan',
      'Gambaran awal kisaran biaya',
      'Saran langkah yang paling efisien',
    ],
  },
  {
    title: 'Survei Lokasi',
    text: 'Kami meninjau lahan atau bangunan untuk memahami kondisinya.',
    detail:
      'Tim kami datang ke lokasi untuk mengukur lahan, melihat kondisi tanah, akses jalan, dan bangunan eksisting (untuk renovasi).',
    points: [
      'Pengukuran lahan / bangunan',
      'Cek kondisi tanah & lingkungan',
      'Dokumentasi untuk dasar desain',
    ],
  },
  {
    title: 'Desain & RAB',
    text: 'Desain dan Rencana Anggaran Biaya disusun rinci dan transparan.',
    detail:
      'Desain disusun sesuai kebutuhan dan hasil survei, lalu dihitung menjadi RAB yang rinci per item pekerjaan, termasuk volume dan harga material.',
    points: [
      'Denah, tampak, dan desain 3D',
      'RAB rinci per item pekerjaan',
      'Revisi sampai desain & biaya disepakati',
    ],
  },
  {
    title: 'Pelaksanaan',
    text: 'Pekerjaan dimulai dengan pengawasan rutin dan laporan progres.',
    detail:
      'Pembangunan dikerjakan bertahap dari pondasi, struktur, dinding, atap, hingga finishing, dengan pengawasan rutin di lapangan.',
    points: [
      'Jadwal kerja yang jelas',
      'Laporan progres foto & video',
      'Material sesuai spesifikasi RAB',
    ],
  },
  {
    title: 'Serah Terima',
    text: 'Bangunan diperiksa bersama sebelum diserahkan kepada Anda.',
    detail:
      'Sebelum serah terima, bangunan diperiksa bersama. Bagian yang belum sesuai diperbaiki dulu sampai Anda puas.',
    points: [
      'Pengecekan bersama (checklist)',
      'Perbaikan bila ada yang kurang',
      'Dokumentasi akhir proyek',
    ],
  },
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
    a: 'Ada dua cara. Pertama, klik layanan, proyek, desain interior, atau langkah kerja yang Anda minati: akan muncul detail beserta pilihan pertanyaan dan pratinjau pesan, lalu tekan "Kirim via WhatsApp". Kedua, isi formulir singkat di bagian Kontak atau kartu Konsultasi Gratis di halaman atas. Setelah itu kami jadwalkan diskusi dan survei lokasi.',
  },
] as const;

export const visi =
  'Menjadi perusahaan konstruksi yang profesional, terpercaya, dan berorientasi pada kualitas melalui perencanaan yang matang serta pelaksanaan pekerjaan yang bertanggung jawab.';

export const misi = [
  'Menghadirkan perencanaan dan solusi konstruksi yang tepat, efektif, dan efisien.',
  'Mengutamakan transparansi anggaran dan komunikasi yang terbuka dengan klien.',
  'Menjaga kualitas pekerjaan melalui penerapan standar teknis dan pengawasan yang baik.',
  'Membangun hubungan jangka panjang berdasarkan profesionalisme dan kepercayaan.',
  'Terus mengembangkan inovasi dan kompetensi dalam bidang konstruksi dan pembangunan.',
];
