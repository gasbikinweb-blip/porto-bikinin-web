'use client';

// Galeri pop-up: foto utama tampil utuh (tidak terpotong) + thumbnail
import Image from 'next/image';
import { useState } from 'react';
import type { ProductImage } from '@/data/products';

export function ProductGallery({ images }: { images: readonly ProductImage[] }) {
  const [index, setIndex] = useState(0);
  const current = images[index] ?? images[0];
  if (!current) return null;

  return (
    <div className="min-w-0">
      <Image
        key={current.src}
        src={current.src}
        alt={current.alt}
        width={1080}
        height={1350}
        priority={index === 0}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="animate-in mx-auto h-auto max-h-[70dvh] w-auto max-w-full rounded-xl"
      />
      {images.length > 1 && (
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Pilih gambar">
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Foto ${i + 1}`}
                aria-pressed={i === index}
                className="relative block size-14 overflow-hidden rounded-lg opacity-65 ring-accent transition hover:opacity-100 aria-pressed:opacity-100 aria-pressed:ring-2"
              >
                <Image src={img.thumb} alt="" fill sizes="56px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
