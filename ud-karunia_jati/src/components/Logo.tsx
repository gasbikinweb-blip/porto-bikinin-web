// Logo teks UD Karunia Jati (klien belum memberi file logo). Warna mengikuti currentColor.
export function Logo({ className = 'h-9' }: { className?: string }) {
  return (
    <span role="img" aria-label="UD Karunia Jati" className={`flex flex-col justify-center leading-none ${className}`}>
      <span className="text-[9px] font-semibold tracking-[0.45em] uppercase opacity-70 sm:text-[10px]">UD</span>
      <span className="font-serif text-xl font-semibold tracking-wide whitespace-nowrap sm:text-2xl">Karunia Jati</span>
    </span>
  );
}
