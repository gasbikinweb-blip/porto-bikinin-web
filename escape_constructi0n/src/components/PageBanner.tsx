import Image from 'next/image';
import Link from 'next/link';
import { Container } from './ui';

/** Banner gelap bergambar di puncak halaman dalam (Tentang, Layanan, Proyek, Kontak) */
export function PageBanner({
  eyebrow,
  title,
  intro,
  image,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
      <Container className="py-20 md:py-28">
        <nav aria-label="Breadcrumb" className="text-xs text-white/70">
          <Link href="/" className="hover:text-white">
            Beranda
          </Link>
          <span className="mx-2">/</span>
          <span aria-current="page" className="text-white">
            {eyebrow}
          </span>
        </nav>
        <div className="fade-up mt-6 max-w-3xl">
          <p className="inline-flex rounded-full border border-white/35 bg-white/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase backdrop-blur">
            {eyebrow}
          </p>
          <h1 className="mt-5 text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-white/80">{intro}</p>
        </div>
      </Container>
    </section>
  );
}
