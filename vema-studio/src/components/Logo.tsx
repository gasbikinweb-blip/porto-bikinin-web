// Logo asli Vema Studio (public/brand/logo.png, diambil dari logo.jpg pemilik) sebagai mask agar warnanya fleksibel.
export function Logo({ className = 'h-9', badge = false }: { className?: string; badge?: boolean }) {
  if (badge) {
    return (
      <span role="img" aria-label="Vema Studio" className={`inline-grid place-items-center rounded-xl bg-[#ff6600] px-2.5 text-white ${className}`}>
        <span className="logo-mask block aspect-[551/210] h-[62%]" />
      </span>
    );
  }
  return <span role="img" aria-label="Vema Studio" className={`logo-mask inline-block aspect-[551/210] ${className}`} />;
}
