import Link from 'next/link';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';
import { DesktopNav } from './DesktopNav';
import { HeaderShell } from './HeaderShell';
import { WhatsAppIcon } from './icons';
import { MobileNav } from './MobileNav';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  return (
    <HeaderShell>
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 max-[219px]:px-2.5 sm:h-20 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="block h-8 w-6 shrink-0 bg-[url(/brand/logo-mark.png)] bg-contain bg-center bg-no-repeat sm:h-10 sm:w-7"
            />
            <span className="leading-none max-[279px]:sr-only">
              <span className="block font-serif text-base tracking-wide sm:text-lg">
                Rezeki Megah
              </span>
              <span className="mt-0.5 block text-[9px] tracking-[0.35em] text-muted uppercase sm:text-[10px]">
                Nusantara
              </span>
            </span>
          </span>
        </Link>

        <DesktopNav />

        <div className="flex items-center gap-2">
          <a
            href={buildWhatsAppLink(generalMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-accent-strong sm:inline-flex"
          >
            <WhatsAppIcon className="size-4" />
            Hubungi Kami
            <span className="sr-only"> (membuka WhatsApp di tab baru)</span>
          </a>
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </HeaderShell>
  );
}
