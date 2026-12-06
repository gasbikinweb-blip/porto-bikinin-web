// Logo resmi Kelly Interior Design (dari klien). Dua versi transparan dari scripts/kelly-assets:
// - logo-on-light: atap putih diganti warna teks gelap & emas digelapkan agar terbaca di latar terang
// - logo-on-dark: warna asli (putih + emas) untuk latar gelap/di atas foto
// Versi yang tampil diatur CSS (.logo-on-light / .logo-on-dark di globals.css) mengikuti tema.
import Image from 'next/image';

export function BrandLogo({ className = 'h-8 sm:h-11' }: { className?: string }) {
  return (
    <span className={`relative block aspect-[789/160] ${className}`}>
      <Image
        src="/brand/logo-on-light.png"
        alt="Kelly Interior Design"
        fill
        sizes="240px"
        priority
        className="logo-on-light object-contain"
      />
      <Image
        src="/brand/logo-on-dark.png"
        alt=""
        aria-hidden="true"
        fill
        sizes="240px"
        priority
        className="logo-on-dark object-contain"
      />
    </span>
  );
}
