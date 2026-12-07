// Merek Kitchenset Surabaya: ikon dari logo resmi klien (rumah + kitchen set) + tulisan.
// Dua versi ikon transparan dari scripts/surabaya-assets: cokelat (latar terang) & putih (latar gelap).
// Versi yang tampil diatur CSS (.logo-on-light / .logo-on-dark di globals.css) mengikuti tema.
import Image from 'next/image';

export function BrandLogo({ className = 'h-9 sm:h-11' }: { className?: string }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className={`relative block aspect-[157/160] ${className}`}>
        <Image
          src="/brand/logo-on-light.png"
          alt=""
          fill
          sizes="48px"
          priority
          className="logo-on-light object-contain"
        />
        <Image
          src="/brand/logo-on-dark.png"
          alt=""
          fill
          sizes="48px"
          priority
          className="logo-on-dark object-contain"
        />
      </span>
      <span className="leading-none">
        <span className="block text-sm font-bold tracking-[0.18em] uppercase sm:text-base">
          Kitchenset
        </span>
        <span className="mt-1 block text-[10px] tracking-[0.42em] text-muted uppercase sm:text-[11px]">
          Surabaya
        </span>
      </span>
    </span>
  );
}
