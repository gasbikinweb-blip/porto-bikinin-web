// Logo De Living Furniture: monogram "DLF" seperti di foto produk mereka, dalam kotak walnut tua,
// plus nama lengkap. Dibuat dengan teks (belum ada file logo asli dari pemilik). TODO: ganti bila ada logo resmi.
export function Logo({ className = 'h-11', light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="grid aspect-square h-full place-items-center rounded-xl bg-[#2a1d14] font-display text-[0.95rem] font-semibold tracking-[0.04em] text-[#e8d3b0] ring-1 ring-[#c9a36a]/40">
        DLF
      </span>
      <span className="leading-none">
        <span className="block font-display text-[1.05rem] font-semibold tracking-[0.04em] whitespace-nowrap">De Living Furniture</span>
        <span className={`mt-1 block text-[0.62rem] tracking-[0.28em] uppercase ${light ? 'text-[#f3ebe0]/60' : 'text-muted'}`}>custom furniture · jepara</span>
      </span>
    </span>
  );
}
