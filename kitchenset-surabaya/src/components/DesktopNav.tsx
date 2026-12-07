'use client';

import Link from 'next/link';
import { navLinks } from './nav-links';
import { useActiveNav } from './use-active-nav';

export function DesktopNav() {
  const active = useActiveNav();
  return (
    <nav aria-label="Navigasi utama" className="hidden lg:block">
      <ul className="flex items-center gap-1 rounded-full border border-line bg-background/70 p-1.5 text-sm whitespace-nowrap shadow-sm backdrop-blur-md">
        {navLinks.map((l) => {
          const on = l.href === active;
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={on ? 'page' : undefined}
                className={`block rounded-full px-4 py-2 font-medium transition-colors ${
                  on
                    ? 'bg-foreground text-background'
                    : 'text-foreground/80 hover:bg-foreground/10 hover:text-foreground'
                }`}
              >
                {l.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
