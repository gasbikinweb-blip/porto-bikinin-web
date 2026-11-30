'use client';

import { useEffect } from 'react';
import { Container } from '@/components/ui';

/** Pengunjung yang membuka link langsung diarahkan ke beranda, modal item terbuka otomatis */
export function Redirect({ to, title }: { to: string; title: string }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);
  return (
    <Container className="flex min-h-[50svh] flex-col items-center justify-center py-20 text-center">
      <p className="text-sm text-muted">Membuka {title}…</p>
      <a
        href={to}
        className="mt-4 rounded-full bg-amber px-5 py-2.5 text-sm font-semibold text-accent-fg"
      >
        Lihat sekarang
      </a>
    </Container>
  );
}
