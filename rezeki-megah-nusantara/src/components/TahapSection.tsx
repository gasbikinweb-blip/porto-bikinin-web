'use client';

// "Dari gambar ke lapangan": video asli tiap tahap pada satu proyek, dari desain sampai jadi.
// Tahap aktif melebar dan videonya diputar tanpa suara; suara dinyalakan lewat tombol.
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { stories } from '@/data/stories';
import { ArrowIcon, MuteIcon, SoundIcon } from './icons';

const proyek = [
  {
    slug: 'kolam-a-k-house',
    nama: 'Kolam renang',
    tempat: 'A & K House, Nagan Raya',
    tahap: [
      ['a-dan-k-house-08', 'Desain', 'Kolam dan teras digambar dalam visual 3D.'],
      ['a-dan-k-house-09', 'Struktur', 'Galian dan pembesian lantai serta dinding kolam.'],
      ['a-dan-k-house-11', 'Mosaik', 'Mosaik biru dipasang, tepi kolam dirapikan.'],
      ['a-dan-k-house-14', 'Jadi', 'Kolam terisi air dan siap dipakai.'],
    ],
  },
  {
    slug: 'atariki-bireuen',
    nama: 'Restoran',
    tempat: 'Atariki Japan, Bireuen',
    tahap: [
      ['atariki-japan-dlcro8bj', 'Desain', 'Fasad merah dan interior kayu dalam visual 3D.'],
      ['atariki-bireuen-02', 'Struktur', 'Dinding bata dan rangka atap mulai berdiri.'],
      ['atariki-bireuen-06', 'Finishing', 'Plafon, kolom, dan dinding masuk tahap akhir.'],
      ['desain-menjadi-nyata-dzmzijqc-05', 'Jadi', 'Restoran sudah buka dan ramai pengunjung.'],
    ],
  },
  {
    slug: 'kos-restu',
    nama: 'Kos',
    tempat: 'Kos Restu, Banda Aceh',
    tahap: [
      ['kos-restu-01', 'Bongkar', 'Bagian lama dibongkar sampai ke dinding.'],
      ['kos-restu-03', 'Desain', 'Susunan ranjang, lemari, dan panel dinding.'],
      ['kos-restu-05', 'Pasang', 'Panel dan lemari dipasang di lokasi.'],
      ['kos-restu-09', 'Jadi', 'Dapur dengan ubin hijau dan kabinet kayu.'],
    ],
  },
  {
    slug: 'rumah-modern-minimalis',
    nama: 'Renovasi rumah',
    tempat: 'MSA House, Banda Aceh',
    tahap: [
      ['msa-house-02', 'Bongkar', 'Dinding lama dibuka untuk ruang baru.'],
      ['msa-house-04', 'Struktur', 'Kolom dan kusen ruang baru dikerjakan.'],
      ['msa-house-05', 'Plafon', 'Plafon terpasang, dinding batu taman dikerjakan.'],
      ['msa-house-07', 'Finishing', 'Panel kisi, pintu kaca, dan dapur masuk tahap akhir.'],
    ],
  },
] as const;

function Tahap({
  slug,
  no,
  judul,
  teks,
  aktif,
  tampak,
  suara,
  onPilih,
  onSuara,
}: {
  slug: string;
  no: number;
  judul: string;
  teks: string;
  aktif: boolean;
  tampak: boolean;
  suara: boolean;
  onPilih: () => void;
  onSuara: () => void;
}) {
  const v = useRef<HTMLVideoElement>(null);
  const s = stories.find((x) => x.slug === slug);

  useEffect(() => {
    const el = v.current;
    if (!el) return;
    el.muted = !suara;
    if (tampak && (suara || !matchMedia('(prefers-reduced-motion: reduce)').matches))
      el.play().catch(() => {});
    else el.pause();
  }, [aktif, tampak, suara]);

  return (
    <li
      className={`theme-dark relative min-w-0 overflow-hidden rounded-2xl bg-surface-2 transition-[flex-grow] duration-700 ease-out max-sm:w-full sm:h-full sm:basis-0 ${
        aktif ? 'max-sm:aspect-[4/5] sm:grow-[4]' : 'max-sm:h-20 sm:grow'
      }`}
    >
      <Image
        src={`/stories/${slug}.webp`}
        alt={aktif ? (s?.alt ?? judul) : ''}
        fill
        sizes="(min-width: 640px) 50vw, 100vw"
        className="object-cover"
      />
      {aktif && (
        <video
          ref={v}
          src={`/stories/${slug}.mp4`}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover"
        />
      )}
      <span
        aria-hidden="true"
        className={`absolute inset-0 ${aktif ? 'bg-gradient-to-t from-black/85 via-transparent to-transparent' : 'bg-black/55'}`}
      />
      <button
        type="button"
        aria-pressed={aktif}
        onClick={onPilih}
        className={`absolute inset-0 flex items-end p-3 text-left sm:p-5 ${aktif ? 'cursor-default' : 'max-sm:items-center'}`}
      >
        <span className="min-w-0">
          <span className="block font-serif text-lg leading-tight font-medium sm:text-xl">
            {no}. {judul}
          </span>
          {aktif && <span className="mt-1 block text-sm text-foreground/85">{teks}</span>}
        </span>
      </button>
      {aktif && s?.sound && (
        <button
          type="button"
          aria-pressed={suara}
          aria-label={suara ? 'Matikan suara' : 'Nyalakan suara'}
          onClick={onSuara}
          className="absolute top-3 right-3 grid size-11 place-items-center rounded-full bg-black/60 aria-pressed:bg-accent aria-pressed:text-background"
        >
          {suara ? <SoundIcon className="size-4.5" /> : <MuteIcon className="size-4.5" />}
        </button>
      )}
    </li>
  );
}

export function TahapSection() {
  const akar = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const [t, setT] = useState(0);
  const [suara, setSuara] = useState(false);
  const [tampak, setTampak] = useState(false);
  const p = proyek[i]!;

  useEffect(() => {
    const el = akar.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setTampak(!!e?.isIntersecting), {
      threshold: 0.2,
    });
    io.observe(el);
    // Video lain (atau pop-up) yang bersuara membisukan video di sini
    const diam = () => setSuara(false);
    window.addEventListener('reel-sound', diam);
    return () => {
      io.disconnect();
      window.removeEventListener('reel-sound', diam);
    };
  }, []);

  const nyala = () => {
    if (!suara) window.dispatchEvent(new CustomEvent('reel-sound', { detail: null }));
    setSuara(!suara);
  };

  return (
    <section
      ref={akar}
      id="tahap"
      aria-labelledby="judul-tahap"
      className="scroll-mt-20 bg-surface py-[clamp(3.5rem,8vw,6.5rem)]"
    >
      <div className="mx-auto max-w-7xl px-4 max-[219px]:px-2.5 sm:px-6">
        <h2
          id="judul-tahap"
          className="reveal max-w-3xl font-serif text-[clamp(1.9rem,1.3rem+2.6vw,3.4rem)] leading-tight font-medium text-balance"
        >
          Dari gambar ke lapangan
        </h2>
        <p className="reveal mt-3 max-w-2xl leading-relaxed text-muted">
          Video asli dari proyek kami, tahap demi tahap. Pilih proyeknya, lalu tekan tahap yang
          ingin dilihat.
        </p>
        <div role="group" aria-label="Pilih proyek" className="mt-7 flex flex-wrap gap-2">
          {proyek.map((x, n) => (
            <button
              key={x.slug}
              type="button"
              aria-pressed={n === i}
              onClick={() => {
                setI(n);
                setT(0);
              }}
              className="min-h-11 rounded-full border border-line px-4 text-sm font-semibold transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-background"
            >
              {x.nama}
            </button>
          ))}
        </div>
        <ol className="mt-5 flex flex-col gap-2 sm:h-[clamp(24rem,min(58vw,72svh),60rem)] sm:flex-row sm:gap-3">
          {p.tahap.map(([slug, judul, teks], n) => (
            <Tahap
              key={slug}
              slug={slug}
              no={n + 1}
              judul={judul}
              teks={teks}
              aktif={n === t}
              tampak={tampak}
              suara={suara}
              onPilih={() => setT(n)}
              onSuara={nyala}
            />
          ))}
        </ol>
        <p className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm">
          <span className="text-muted">{p.tempat}</span>
          <a
            href={`#produk-${p.slug}`}
            className="inline-flex min-h-11 items-center gap-2 font-semibold text-accent-strong"
          >
            Foto dan video lengkapnya <ArrowIcon />
          </a>
        </p>
      </div>
    </section>
  );
}
