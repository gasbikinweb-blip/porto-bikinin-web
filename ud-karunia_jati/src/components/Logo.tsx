// Logo teks UD Karunia Jati (klien belum memberi file logo). Warna mengikuti currentColor.
export function Logo() {
  return (
    <span className="flex items-center gap-2.5 leading-none">
      {/* Kusen dengan satu daun terbuka */}
      <svg
        viewBox="0 0 30 36"
        className="h-9 w-auto shrink-0 max-[219px]:hidden"
        aria-hidden="true"
      >
        <path d="M1 35V1h28v34h-5V6H6v29z" fill="currentColor" />
        <path d="M9 9l9 3.5V35L9 31.5z" fill="var(--accent)" />
      </svg>
      <span className="font-serif text-[clamp(0.95rem,0.7rem+1.4vw,1.4rem)] leading-[1.05] font-semibold tracking-[-0.01em]">
        UD Karunia Jati
      </span>
    </span>
  );
}
