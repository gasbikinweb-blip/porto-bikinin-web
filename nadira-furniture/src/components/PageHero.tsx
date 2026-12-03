import Image from 'next/image';
import Link from 'next/link';

/** Banner foto di puncak halaman dalam (Tentang, Koleksi, Galeri, Cara Pesan, Kontak) */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
}) {
  return (
    <section className="theme-dark relative isolate -mt-16 overflow-hidden sm:-mt-20">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/55 to-black/20" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-page to-transparent" />
      <div className="mx-auto max-w-7xl px-4 pt-40 pb-24 sm:px-6 sm:pt-48 sm:pb-32">
        <nav aria-label="Breadcrumb" className="animate-in text-xs text-foreground/70">
          <Link href="/" className="hover:text-accent-strong">
            Beranda
          </Link>
          <span className="mx-2">/</span>
          <span aria-current="page" className="text-foreground">
            {eyebrow}
          </span>
        </nav>
        <p
          className="animate-in mt-6 text-xs font-semibold tracking-[0.25em] text-accent-strong uppercase"
          style={{ '--delay': '80ms' } as React.CSSProperties}
        >
          {eyebrow}
        </p>
        <h1
          className="animate-in mt-3 max-w-3xl font-serif text-4xl leading-tight font-medium sm:text-6xl"
          style={{ '--delay': '160ms' } as React.CSSProperties}
        >
          {title}
        </h1>
        <p
          className="animate-in mt-5 max-w-2xl leading-relaxed text-foreground/80"
          style={{ '--delay': '240ms' } as React.CSSProperties}
        >
          {description}
        </p>
      </div>
    </section>
  );
}
