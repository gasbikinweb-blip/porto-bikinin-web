import { susunPekerjaan } from './pekerjaan';

export const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, 'dan')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export type Media = {
  kind: 'video' | 'image' | 'model';
  /** Kunci alamat: #<key> dan /lihat/<key>/ */
  key: string;
  grup?: string;
  /** Berkas foto/video, atau nama model 3D di src/lib/adegan.ts */
  src: string;
  /** Gambar kecil (thumbnail) yang tampil sebelum diklik */
  thumb: string;
  title: string;
  /** Keterangan singkat di bawah thumbnail */
  text: string;
  /** Penjelasan lengkap di dalam modal */
  desc: string[];
  tag: string;
  portrait?: boolean;
  /** Baris tabel spesifikasi di modal */
  spec?: [string, string][];
};

const v = (
  name: string,
  tag: string,
  title: string,
  text: string,
  desc: string[],
  portrait = false,
): Media => ({
  kind: 'video',
  key: `proyek-${slug(title)}`,
  src: `/video/${name}.mp4`,
  thumb: `/video/${name}.webp`,
  title,
  text,
  desc,
  tag,
  portrait,
  spec: [
    ['Tahap', tag],
    ['Lokasi', name === 'site-inspection' ? 'Nusa Dua, Bali' : 'Bali'],
    ['Dikerjakan', 'Tim lapangan Escape Construction'],
    [
      'Layanan',
      tag === 'Interior' ? 'Desain & pekerjaan interior' : 'Pelaksanaan & pengawasan konstruksi',
    ],
  ],
});

// Urutan mengikuti tahapan pembangunan: pondasi → struktur → dinding → interior
export const videos: Media[] = [
  v(
    'site-inspection',
    'Pengawasan',
    'Site Inspection di Nusa Dua',
    'Inspeksi proyek rumah tinggal di Nusa Dua, Bali.',
    [
      'Tim kami meninjau langsung proyek pembangunan rumah di Nusa Dua. Inspeksi dilakukan untuk mencocokkan pekerjaan di lapangan dengan gambar kerja dan spesifikasi.',
      'Dari inspeksi rutin seperti ini, kendala bisa ditemukan lebih awal sehingga tidak menambah biaya di tahap berikutnya.',
    ],
    true,
  ),
  v('galian-pondasi', 'Pondasi', 'Galian Pondasi', 'Penggalian tanah untuk jalur pondasi.', [
    'Pekerja menggali tanah mengikuti jalur pondasi yang sudah ditandai sesuai denah. Kedalaman dan lebar galian disesuaikan dengan perhitungan struktur.',
    'Tahap ini menentukan kekuatan bangunan, karena pondasi yang baik harus bertumpu pada tanah yang stabil.',
  ]),
  v(
    'lubang-pondasi',
    'Pondasi',
    'Lubang Pondasi Siap',
    'Galian pondasi siap untuk tahap berikutnya.',
    [
      'Galian pondasi telah mencapai kedalaman rencana dan dibersihkan dari tanah lepas.',
      'Selanjutnya dasar galian diberi lapisan pasir urug dan lantai kerja sebelum pemasangan pondasi dan besi tulangan.',
    ],
  ),
  v('tulangan', 'Struktur', 'Perakitan Tulangan', 'Tim merakit besi tulangan di lokasi proyek.', [
    'Besi tulangan dipotong, dibengkokkan, lalu dirakit menjadi kerangka kolom dan balok langsung di lokasi.',
    'Jarak sengkang dan diameter besi mengikuti perhitungan struktur, karena tulangan inilah yang membuat beton kuat menahan beban.',
  ]),
  v('sloof', 'Struktur', 'Pekerjaan Sloof', 'Pekerjaan sloof di sepanjang dinding batas.', [
    'Sloof adalah balok beton di atas pondasi yang mengikat seluruh pondasi menjadi satu kesatuan.',
    'Tim sedang menyiapkan bekisting dan tulangan sloof di sepanjang dinding batas sebelum pengecoran.',
  ]),
  v(
    'pengecoran-sloof',
    'Struktur',
    'Pengecoran Sloof',
    'Penyiraman beton sloof pada proyek berjalan.',
    [
      'Beton dituang ke dalam bekisting sloof yang tulangannya sudah terpasang.',
      'Setelah dicor, beton dirawat (curing) dengan disiram air agar mengeras sempurna dan tidak retak.',
    ],
    true,
  ),
  v(
    'dinding-kolom',
    'Dinding',
    'Dinding Bata & Kolom',
    'Pemasangan dinding bata di antara kolom beton.',
    [
      'Kolom beton sudah berdiri, lalu dinding bata dipasang di antaranya. Besi stek dari kolom diikat ke pasangan bata agar dinding menyatu dengan struktur.',
      'Pasangan bata dijaga tegak lurus dan rata menggunakan benang serta waterpass.',
    ],
  ),
  v('ring-balok', 'Struktur', 'Ring Balok', 'Pekerjaan ring balok di atas pasangan dinding.', [
    'Ring balok dibuat di bagian atas dinding untuk mengunci kolom dan dinding sekaligus menjadi dudukan rangka atap atau lantai berikutnya.',
  ]),
  v(
    'pembesian',
    'Struktur',
    'Pembesian Dak',
    'Pemasangan tulangan besi sebelum pengecoran pelat lantai.',
    [
      'Tulangan pelat lantai (dak) dipasang dua arah di atas bekisting. Tahu beton dipasang di bawahnya agar besi tidak menempel ke bekisting.',
      'Setelah diperiksa, pelat siap dicor menjadi lantai dua.',
    ],
    true,
  ),
  v(
    'pasang-bata',
    'Dinding',
    'Pasang Bata Lantai Atas',
    'Pemasangan bata untuk dinding lantai dua.',
    [
      'Pekerjaan dinding berlanjut ke lantai atas. Tim bekerja di atas perancah (scaffolding) dengan bahan bata yang disiapkan di dekat titik kerja.',
    ],
  ),
  v(
    'panel-interior',
    'Interior',
    'Panel Dinding Interior',
    'Pemasangan panel dinding pada ruang interior.',
    [
      'Masuk ke tahap interior: dinding dilapisi panel dekoratif yang rapi dan mudah dirawat, dengan plafon bernuansa kayu.',
    ],
  ),
  v(
    'panel-interior-2',
    'Interior',
    'Finishing Interior',
    'Hasil pemasangan panel dinding dan plafon.',
    [
      'Hasil akhir pemasangan panel dinding warna krem dengan list kayu di bagian bawah. Ruangan siap untuk pemasangan lantai dan furnitur.',
    ],
  ),
];

const img = (src: string, tag: string, title: string, text: string, desc: string[]): Media => ({
  kind: 'image',
  key: `interior-${slug(title)}`,
  src,
  thumb: src,
  title,
  text,
  desc,
  tag,
  spec:
    tag === 'Render 3D'
      ? [
          ['Jenis', 'Desain 3D (render)'],
          ['Termasuk', 'Konsep, pemilihan material, estimasi biaya'],
          ['Pengerjaan', 'Bisa dilanjutkan sampai produksi & pemasangan'],
        ]
      : [
          ['Jenis', 'Sampel material panel dinding'],
          ['Penggunaan', 'Backdrop TV, dinding kamar, ruang tamu'],
          ['Pilihan', 'Motif & warna bisa disesuaikan'],
        ],
});

export const interiorItems: Media[] = [
  img(
    '/images/interior/render-1.webp',
    'Render 3D',
    'Kitchen & Pantry',
    'Dapur terbuka dengan island dan kabinet tinggi.',
    [
      'Desain dapur terbuka dengan meja island di tengah, kabinet tinggi berwarna gelap, dan lampu gantung.',
      'Lantai dibuat sedikit lebih tinggi sebagai pemisah area dapur dan ruang keluarga tanpa sekat dinding.',
    ],
  ),
  img(
    '/images/interior/render-2.webp',
    'Render 3D',
    'Master Bedroom',
    'Kamar utama dengan TV cabinet dan wardrobe.',
    [
      'Kamar utama bernuansa hangat dengan panel kayu, wardrobe built-in, dan TV cabinet di depan tempat tidur.',
      'Plafon kayu dan lampu tersembunyi memberi kesan nyaman untuk beristirahat.',
    ],
  ),
  img(
    '/images/interior/render-3.webp',
    'Render 3D',
    'Master Bedroom, Sisi Lain',
    'Sudut tempat tidur dan nakas.',
    [
      'Sudut lain kamar utama: headboard berlapis kain, nakas di kedua sisi, dan karya seni sebagai titik fokus dinding.',
    ],
  ),
  img(
    '/images/interior/01.webp',
    'Render 3D',
    'Kitchen Set Minimalis',
    'Kitchen set kayu memanjang untuk ruang sempit.',
    [
      'Kitchen set satu sisi dengan kabinet atas sampai plafon, cocok untuk dapur memanjang di rumah atau kost.',
    ],
  ),
  img(
    '/images/interior/02.webp',
    'Render 3D',
    'Kamar Tidur',
    'Kamar tidur dengan panel dinding kayu.',
    [
      'Kamar tidur sederhana dengan panel kisi kayu di belakang tempat tidur dan pencahayaan hangat.',
    ],
  ),
  img(
    '/images/interior/03.webp',
    'Material',
    'Panel Kisi Kayu',
    'Pilihan panel kisi motif kayu dan marmer hitam.',
    [
      'Contoh panel dinding berkisi (fluted) motif kayu, kayu terang, dan marmer hitam. Cocok untuk backdrop TV atau dinding kepala tempat tidur.',
    ],
  ),
  img(
    '/images/interior/04.webp',
    'Material',
    'Panel Motif Batu',
    'Panel dinding motif batu dan marmer.',
    [
      'Panel dinding motif batu abu-abu dan marmer krem sebagai alternatif batu alam yang lebih ringan dan cepat dipasang.',
    ],
  ),
  img(
    '/images/interior/05.webp',
    'Material',
    'Panel Kayu Terang',
    'Panel motif kayu terang dan polos.',
    ['Panel motif kayu terang dan putih polos untuk kesan ruangan yang lapang dan bersih.'],
  ),
  img(
    '/images/interior/06.webp',
    'Material',
    'Marmer Putih Urat Emas',
    'Panel motif marmer putih dengan urat emas.',
    [
      'Panel marmer putih dengan urat emas untuk tampilan mewah pada dinding ruang tamu atau backdrop TV.',
    ],
  ),
  img(
    '/images/interior/07.webp',
    'Material',
    'Kombinasi Panel',
    'Kombinasi marmer, kayu, dan kisi dekoratif.',
    [
      'Contoh kombinasi panel marmer, kayu, dan kisi dekoratif dalam satu dinding. Kami bantu memilih paduan yang serasi.',
    ],
  ),
  img(
    '/images/interior/08.webp',
    'Material',
    'Lembaran Panel',
    'Pilihan lembaran panel dinding dan kisi kayu.',
    [
      'Lembaran panel dan kisi kayu sebelum dipasang. Material bisa dilihat langsung sebelum Anda memutuskan.',
    ],
  ),
];

export const pekerjaan = susunPekerjaan([...videos, ...interiorItems]);
