// Video mana milik proyek mana, berdasarkan awalan nama file di public/stories/.
import { stories, type Story } from './stories';

const awalan: readonly (readonly [string, string])[] = [
  ['bs-house-', 'bs-house'],
  ['kos-restu-', 'kos-restu'],
  ['a-dan-k-house-', 'kolam-a-k-house'],
  ['a-house-', 'a-house'],
  ['msa-house-', 'rumah-modern-minimalis'],
  ['atariki-japan-mika', 'atariki-japan-langsa'],
  ['progres-atariki-langsa', 'atariki-japan-langsa'],
  ['atariki-', 'atariki-bireuen'],
  ['desain-menjadi-nyata', 'atariki-bireuen'],
  ['bio-care-', 'bio-care-langsa'],
  ['bio-lab-', 'bio-lab-banda-aceh'],
  ['coffee-shop-', 'warkop-aceh-utara'],
  ['pegadaian-', 'pegadaian'],
  ['soba-', 'soba'],
  ['x-house', 'x-house'],
  ['tm-japandi-house', 'tm-japandi-house'],
  ['dream-kitchen', 'dream-kitchen'],
  ['k-master-bedroom', 'k-master-bedroom'],
  ['working-room', 'working-room'],
  ['ruang-kerja-hitam', 'ruang-kerja-hitam'],
  ['btjarch-', 'btjarch-coffee-talk'],
  ['rmen-trip-', 'rmen-trip'],
];

const milik = (s: Story) => awalan.find(([a]) => s.slug.startsWith(a))?.[1];

export const videoProyek = (slug: string): readonly Story[] =>
  stories.filter((s) => milik(s) === slug);
