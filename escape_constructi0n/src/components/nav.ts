'use client';

import { usePathname } from 'next/navigation';

// Paket Pro: 5 halaman
const items = [
  { href: '/', label: 'Beranda' },
  { href: '/tentang/', label: 'Tentang' },
  { href: '/layanan/', label: 'Layanan' },
  { href: '/proyek/', label: 'Proyek' },
  { href: '/kontak/', label: 'Kontak' },
] as const;

export function navItems() {
  return items.map((i) => ({ base: i.href, href: i.href, label: i.label }));
}

/** href menu yang sedang aktif, dari alamat halaman */
export function useActiveSection() {
  const path = usePathname() || '/';
  const norm = path.endsWith('/') ? path : `${path}/`;
  return items.find((i) => (i.href === '/' ? norm === '/' : norm.startsWith(i.href)))?.href ?? '';
}
