import Image from 'next/image';
import { getCategory, type Product } from '@/data/products';
import { formatPrice } from '@/lib/format';
import { ArrowIcon } from './icons';

type Props = {
  product: Product;
  sizes?: string;
};

export function ProductCard({
  product,
  sizes = '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw',
}: Props) {
  const cover = product.images[0];
  return (
    <article className="group relative">
      {/* Foto persegi tetap supaya layout tidak loncat; label kategori di atas foto */}
      <div className="relative aspect-square overflow-hidden rounded-lg bg-surface-2">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-md bg-background/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-accent-strong uppercase backdrop-blur-sm">
          {getCategory(product.category).name}
        </span>
      </div>
      <div className="mt-3 flex items-start justify-between gap-3 border-b border-line pb-3">
        <div className="min-w-0">
          {/* Tinggi judul selalu 2 baris (min-h 2.5em) supaya semua kartu sejajar;
              lebih dari 2 baris dipotong (line-clamp-2) */}
          <h3 className="min-h-[2.5em] font-serif text-lg leading-tight font-semibold">
            {/* Link menutupi seluruh kartu; membuka modal detail */}
            <a
              href={`#produk-${product.slug}`}
              title={product.name}
              className="line-clamp-2 bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px] after:absolute after:inset-0"
            >
              {product.name}
            </a>
          </h3>
          {!['insight', 'kegiatan'].includes(product.category) && (
            <p className="mt-1 text-sm text-muted">{formatPrice(product.price)}</p>
          )}
        </div>
        <ArrowIcon className="mt-1 size-4 shrink-0 -rotate-45 text-accent transition-transform duration-300 group-hover:rotate-0" />
      </div>
    </article>
  );
}
