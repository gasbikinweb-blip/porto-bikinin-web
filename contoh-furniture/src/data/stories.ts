// Sorotan produk (foto contoh dari Unsplash, tanpa video). Gambar di /stories/[slug].webp.

export type StoryTag = 'Nakas' | 'Bufet & Credenza' | 'Meja & Bufet TV' | 'Meja Tamu' | 'Meja Makan' | 'Lemari & Lainnya';

export const storyTags: readonly StoryTag[] = ['Nakas', 'Bufet & Credenza', 'Meja & Bufet TV', 'Meja Tamu', 'Meja Makan', 'Lemari & Lainnya'];

export type Story = {
  slug: string;
  /** Slug produk terkait (untuk tombol "Lihat produk") */
  product: string;
  tag: StoryTag;
  title: string;
  place?: string;
  /** true = ada /stories/[slug].mp4, poster di /stories/[slug].webp */
  video: boolean;
  /** true = video punya suara */
  sound: boolean;
  alt: string;
};

export const stories: readonly Story[] = [
  {
    slug: 'nakas-kubus-rak',
    product: 'nakas-kubus-rak',
    tag: 'Nakas',
    title: 'Nakas Kubus Rak Terbuka',
    video: false,
    sound: false,
    alt: 'Nakas Kubus Rak Terbuka (foto contoh)',
  },
  {
    slug: 'nakas-kaki-skandinavia',
    product: 'nakas-kaki-skandinavia',
    tag: 'Nakas',
    title: 'Nakas Kaki Skandinavia',
    video: false,
    sound: false,
    alt: 'Nakas Kaki Skandinavia (foto contoh)',
  },
  {
    slug: 'bufet-laci-klasik',
    product: 'bufet-laci-klasik',
    tag: 'Bufet & Credenza',
    title: 'Bufet Laci Klasik',
    video: false,
    sound: false,
    alt: 'Bufet Laci Klasik (foto contoh)',
  },
  {
    slug: 'bufet-tiga-laci-oak',
    product: 'bufet-tiga-laci-oak',
    tag: 'Bufet & Credenza',
    title: 'Bufet Tiga Laci Oak',
    video: false,
    sound: false,
    alt: 'Bufet Tiga Laci Oak (foto contoh)',
  },
  {
    slug: 'meja-tv-plywood',
    product: 'meja-tv-plywood',
    tag: 'Meja & Bufet TV',
    title: 'Meja TV Plywood Built-in',
    video: false,
    sound: false,
    alt: 'Meja TV Plywood Built-in (foto contoh)',
  },
  {
    slug: 'meja-tv-putih-laci',
    product: 'meja-tv-putih-laci',
    tag: 'Meja & Bufet TV',
    title: 'Meja TV Putih Laci',
    video: false,
    sound: false,
    alt: 'Meja TV Putih Laci (foto contoh)',
  },
  {
    slug: 'coffee-table-hairpin',
    product: 'coffee-table-hairpin',
    tag: 'Meja Tamu',
    title: 'Coffee Table Kaki Hairpin',
    video: false,
    sound: false,
    alt: 'Coffee Table Kaki Hairpin (foto contoh)',
  },
  {
    slug: 'meja-tamu-silinder',
    product: 'meja-tamu-silinder',
    tag: 'Meja Tamu',
    title: 'Meja Tamu Silinder Susun',
    video: false,
    sound: false,
    alt: 'Meja Tamu Silinder Susun (foto contoh)',
  },
  {
    slug: 'meja-makan-bundar-bangku',
    product: 'meja-makan-bundar-bangku',
    tag: 'Meja Makan',
    title: 'Meja Makan Bundar & Bangku',
    video: false,
    sound: false,
    alt: 'Meja Makan Bundar & Bangku (foto contoh)',
  },
  {
    slug: 'meja-makan-bundar-oak',
    product: 'meja-makan-bundar-oak',
    tag: 'Meja Makan',
    title: 'Meja Makan Bundar Oak',
    video: false,
    sound: false,
    alt: 'Meja Makan Bundar Oak (foto contoh)',
  },
  {
    slug: 'dresser-cermin-klasik',
    product: 'dresser-cermin-klasik',
    tag: 'Lemari & Lainnya',
    title: 'Dresser Cermin Klasik',
    video: false,
    sound: false,
    alt: 'Dresser Cermin Klasik (foto contoh)',
  },
  {
    slug: 'kabinet-tiga-laci',
    product: 'kabinet-tiga-laci',
    tag: 'Lemari & Lainnya',
    title: 'Kabinet Tiga Laci',
    video: false,
    sound: false,
    alt: 'Kabinet Tiga Laci (foto contoh)',
  },
];
