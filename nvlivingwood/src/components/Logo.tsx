import Image from 'next/image';

// Logo asli NV Living Wood (public/brand/logo.png, latar dihapus dari Logo.jpg pemilik).
// "badge": logo di atas kotak teal tua seperti aslinya, terbaca di tema terang maupun gelap.
export function Logo({ className = 'h-11', full = false }: { className?: string; full?: boolean }) {
  if (full) {
    return <Image src="/brand/logo.png" alt="NV Living Wood, custom furniture" width={700} height={432} className={className} />;
  }
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="grid aspect-square h-full place-items-center rounded-xl bg-[#0b2931]">
        <Image src="/brand/mark.png" alt="" width={300} height={182} className="w-[68%]" />
      </span>
      <span className="leading-none">
        <span className="block font-display text-[1.05rem] font-semibold tracking-[0.06em] uppercase">NV Living Wood</span>
        <span className="mt-1 block text-[0.62rem] tracking-[0.28em] text-muted uppercase">custom furniture</span>
      </span>
    </span>
  );
}
