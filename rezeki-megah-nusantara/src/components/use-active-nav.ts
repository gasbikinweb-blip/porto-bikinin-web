'use client';

// Link navbar yang aktif, mengikuti halaman yang dibuka
import { usePathname } from 'next/navigation';
import { navLinks } from './nav-links';

export function useActiveNav(): string {
  const pathname = usePathname();
  if (pathname === '/') return '/';
  return navLinks.find((l) => l.href !== '/' && pathname.startsWith(l.href))?.href ?? pathname;
}
