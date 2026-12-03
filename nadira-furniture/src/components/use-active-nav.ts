'use client';

// Link navbar yang aktif mengikuti halaman yang sedang dibuka
import { usePathname } from 'next/navigation';
import { navLinks } from './nav-links';

export function useActiveNav(): string {
  const path = (usePathname() || '/').replace(/\/$/, '') || '/';
  if (path === '/') return '/';
  const match = navLinks.find(
    (l) => l.href !== '/' && (path === l.href || path.startsWith(`${l.href}/`)),
  );
  return match?.href ?? path;
}
