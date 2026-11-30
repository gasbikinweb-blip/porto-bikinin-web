// Website satu halaman: menu berupa tautan ke bagian (anchor) di beranda
const items = [
  { href: '/#tentang', label: 'Tentang' },
  { href: '/#layanan', label: 'Layanan' },
  { href: '/#proyek', label: 'Proyek' },
  { href: '/#interior', label: 'Interior' },
  { href: '/#edukasi', label: 'Edukasi' },
  { href: '/#cara-kerja', label: 'Cara Kerja' },
  { href: '/#kontak', label: 'Kontak' },
] as const;

export function navItems() {
  return items.map((i) => ({ base: i.href, href: i.href, label: i.label }));
}
