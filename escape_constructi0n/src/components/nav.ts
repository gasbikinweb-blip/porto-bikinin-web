'use client';

import { useEffect, useState } from 'react';

// Website satu halaman: menu berupa tautan ke bagian (anchor) di beranda
const items = [
  { href: '/#layanan', label: 'Layanan' },
  { href: '/#tentang', label: 'Tentang' },
  { href: '/#proyek', label: 'Proyek' },
  { href: '/#interior', label: 'Interior' },
  { href: '/#edukasi', label: 'Edukasi' },
  { href: '/#cara-kerja', label: 'Cara Kerja' },
  { href: '/#kontak', label: 'Kontak' },
] as const;

export function navItems() {
  return items.map((i) => ({ base: i.href, href: i.href, label: i.label }));
}

/** id bagian yang sedang dilihat (untuk menu aktif). Kosong saat di hero. */
export function useActiveSection() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const ids = items.map((i) => i.href.slice(2));
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let cur = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) cur = id;
      }
      // Di dasar halaman, bagian terakhir (Kontak) dianggap aktif
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4)
        cur = ids.at(-1) ?? cur;
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return active;
}
