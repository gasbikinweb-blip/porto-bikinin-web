'use client';

import Image from 'next/image';
import type { Product } from '@/data/products';
import { ubahSimpanan, useSimpanan } from '@/lib/simpan';
import { BookmarkFillIcon, BookmarkIcon } from './icons';

export function ProductCard({
  product: p,
  simpanan = true,
}: {
  product: Product;
  simpanan?: boolean;
}) {
  const simpan = useSimpanan().includes(p.slug);
  return (
    <article className="group relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface-2">
        <Image
          src={p.images[0].thumb}
          alt={p.images[0].alt}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div className={`mt-3 ${simpanan ? 'pr-11' : ''}`}>
        <h3 className="font-serif text-lg leading-snug font-medium text-balance [overflow-wrap:anywhere] sm:text-xl">
          {/* Link menutupi seluruh kartu; membuka pop-up detail */}
          <a href={`#produk-${p.slug}`} className="after:absolute after:inset-0">
            {p.name}
          </a>
        </h3>
        <p className="mt-1 text-sm text-muted">{p.sub}</p>
      </div>
      {simpanan && (
        <button
          type="button"
          aria-pressed={simpan}
          aria-label={`${simpan ? 'Hapus dari' : 'Tambah ke'} simpanan: ${p.name}`}
          onClick={() => ubahSimpanan(p.slug)}
          className="absolute right-0 bottom-0 z-10 grid size-11 place-items-center rounded-full text-muted transition hover:text-foreground aria-pressed:text-accent-strong"
        >
          {simpan ? <BookmarkFillIcon /> : <BookmarkIcon />}
        </button>
      )}
    </article>
  );
}
