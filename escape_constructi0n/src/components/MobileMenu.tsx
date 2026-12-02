'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { navItems, useActiveSection } from './nav';
import { useLang } from '@/i18n/client';

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useLang();
  const active = useActiveSection();
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Tutup menu saat pindah halaman (reset state saat render, tanpa effect)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="menu-mobile"
        onClick={() => setOpen((v) => !v)}
        className={`relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border hairline ${open ? 'text-white' : ''}`}
      >
        <span className="sr-only">{open ? t.closeMenu : t.openMenu}</span>
        <span
          className={`block h-px w-4 bg-current transition-transform ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
        />
        <span
          className={`block h-px w-4 bg-current transition-transform ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
        />
      </button>
      {/* Dirender di <body>: header memakai backdrop-blur, yang membuat elemen fixed di dalamnya
          hanya setinggi header. Lewat portal, menu menutupi seluruh layar. */}
      {open &&
        createPortal(
          <nav
            id="menu-mobile"
            aria-label={t.mainMenu}
            className="fixed inset-0 z-50 overflow-y-auto bg-ink px-8 pt-28 pb-10 text-white"
          >
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                buttonRef.current?.focus();
              }}
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/30"
            >
              <span className="sr-only">{t.closeMenu}</span>
              <svg
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M3 3l10 10M13 3L3 13" strokeLinecap="round" />
              </svg>
            </button>
            <ul className="space-y-5">
              {navItems().map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.href ? 'page' : undefined}
                    className="font-serif text-4xl font-light aria-[current=page]:text-[#e0a872] aria-[current=page]:italic"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>,
          document.body,
        )}
    </div>
  );
}
