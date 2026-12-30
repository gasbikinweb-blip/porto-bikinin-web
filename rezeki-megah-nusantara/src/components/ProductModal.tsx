'use client';

// Detail pekerjaan dalam pop-up. Dibuka lewat link #produk-<slug>, jadi bisa dibagikan
// dan tombol Back menutupnya. Dipasang di layout, jadi link lama di alamat Beranda tetap berfungsi.
import { useEffect, useRef, useState } from 'react';
import { getCategory, getProductBySlug, pekerjaan, type Product } from '@/data/products';
import { videoProyek } from '@/data/video-proyek';
import { ubahSimpanan, useSimpanan } from '@/lib/simpan';
import { productUrl } from '@/lib/whatsapp';
import { ArrowIcon, BookmarkFillIcon, BookmarkIcon, CloseIcon, ShareIcon } from './icons';
import { InquiryComposer } from './InquiryComposer';
import { ProductCard } from './ProductCard';
import { ProductGallery } from './ProductGallery';

const AWALAN = '#produk-';
const VIDEO_AWAL = 4;
const dariHash = () =>
  location.hash.startsWith(AWALAN)
    ? (getProductBySlug(location.hash.slice(AWALAN.length)) ?? null)
    : null;

const bulat =
  'grid size-11 shrink-0 place-items-center rounded-full border border-line max-[219px]:size-9 transition-colors hover:border-accent hover:text-accent-strong';
const aksi =
  'inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:text-accent-strong';

export function ProductModal() {
  const ref = useRef<HTMLDialogElement>(null);
  const isi = useRef<HTMLDivElement>(null);
  const [p, setP] = useState<Product | null>(null);
  const [kabar, setKabar] = useState('');
  const [semuaVideo, setSemuaVideo] = useState(false);
  const simpanan = useSimpanan();

  const buka = (q: Product | null) => {
    setP(q);
    setKabar('');
    setSemuaVideo(false);
  };

  useEffect(() => {
    const baca = () => buka(dariHash());
    baca();
    window.addEventListener('hashchange', baca);
    window.addEventListener('popstate', baca);
    return () => {
      window.removeEventListener('hashchange', baca);
      window.removeEventListener('popstate', baca);
    };
  }, []);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (p && !d.open) d.showModal();
    if (!p && d.open) d.close();
    document.body.style.overflow = p ? 'hidden' : '';
    // Bisukan video kartu yang sedang bersuara
    if (p) window.dispatchEvent(new CustomEvent('reel-sound', { detail: null }));
    isi.current?.scrollTo(0, 0);
    return () => {
      document.body.style.overflow = '';
    };
  }, [p]);

  const tutup = () => {
    // Hapus hash tanpa melompat ke atas halaman
    history.replaceState(history.state, '', location.pathname + location.search);
    buka(null);
  };
  const catatanTim = p?.category === 'insight' || p?.category === 'kegiatan';
  const pindah = (n: number) => {
    if (!p || catatanTim) return;
    const sama = pekerjaan.filter((x) => x.category === p.category);
    const q = sama[(sama.indexOf(p) + n + sama.length) % sama.length]!;
    history.replaceState(history.state, '', `${AWALAN}${q.slug}`);
    buka(q);
  };
  const bagikan = async () => {
    if (!p) return;
    const url = productUrl(p.slug);
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches)
        await navigator.share({ title: p.name, url });
      else {
        await navigator.clipboard.writeText(url);
        setKabar('Link disalin');
      }
    } catch (e) {
      if ((e as Error).name !== 'AbortError') setKabar(url);
    }
  };

  const induk = p?.induk ? getProductBySlug(p.induk) : undefined;
  const video = p && !p.induk ? videoProyek(p.slug) : [];
  const terkait = p
    ? pekerjaan.filter((x) => x.slug !== p.slug && x.induk === (p.induk ?? p.slug)).slice(0, 8)
    : [];
  const simpan = !!p && simpanan.includes(p.slug);

  return (
    <dialog
      ref={ref}
      aria-labelledby="judul-produk"
      onCancel={(e) => {
        e.preventDefault();
        tutup();
      }}
      onClick={(e) => e.target === e.currentTarget && tutup()}
      onKeyDown={(e) => {
        const t = e.target as HTMLElement;
        if (t.closest('video, input')) return;
        if (e.key === 'ArrowRight') pindah(1);
        if (e.key === 'ArrowLeft') pindah(-1);
      }}
      className="m-auto max-h-[94dvh] w-[min(96vw,68rem)] max-w-none overflow-hidden rounded-2xl bg-background p-0 text-foreground shadow-2xl backdrop:bg-black/75"
    >
      {p && (
        <div key={p.slug} ref={isi} className="max-h-[94dvh] overflow-y-auto overscroll-contain">
          <div className="sticky top-0 z-20 flex items-center gap-2 bg-background/95 px-3 py-2 max-[219px]:gap-1 max-[219px]:px-1.5 sm:px-6">
            {!catatanTim && (
              <>
                <button
                  type="button"
                  onClick={() => pindah(-1)}
                  aria-label="Pekerjaan sebelumnya"
                  className={bulat}
                >
                  <ArrowIcon className="size-4 rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => pindah(1)}
                  aria-label="Pekerjaan berikutnya"
                  className={bulat}
                >
                  <ArrowIcon className="size-4" />
                </button>
              </>
            )}
            <button type="button" onClick={tutup} aria-label="Tutup" className={`${bulat} ml-auto`}>
              <CloseIcon />
            </button>
          </div>

          <div className="grid gap-7 px-3 pb-8 max-md:grid-cols-1 max-[219px]:px-2 sm:px-6 md:grid-cols-2 md:gap-10">
            <ProductGallery images={p.images} />
            <div className="min-w-0">
              <p className="text-sm text-muted">{getCategory(p.category).name}</p>
              <h2
                id="judul-produk"
                className="mt-1 font-serif text-[clamp(1.5rem,1.2rem+1.6vw,2.4rem)] leading-tight font-medium text-balance [overflow-wrap:anywhere]"
              >
                {p.name}
              </h2>
              <p className="mt-3 leading-relaxed text-foreground/85">{p.description}</p>

              <dl className="mt-5 grid gap-x-5 gap-y-2 border-y border-line py-4 text-sm min-[340px]:grid-cols-[auto_minmax(0,1fr)]">
                {induk && (
                  <>
                    <dt className="text-muted">Proyek</dt>
                    <dd>
                      <a
                        href={`${AWALAN}${induk.slug}`}
                        className="font-semibold text-accent-strong underline underline-offset-4"
                      >
                        {induk.name}
                      </a>
                    </dd>
                  </>
                )}
                {!catatanTim && (
                  <>
                    <dt className="text-muted">Lokasi</dt>
                    <dd>{p.specs.dimensions}</dd>
                    <dt className="text-muted">Pekerjaan</dt>
                    <dd>{p.specs.material === 'Design' ? 'Desain' : 'Desain dan pembangunan'}</dd>
                  </>
                )}
                <dt className="text-muted">{catatanTim ? 'Topik' : 'Lingkup'}</dt>
                <dd>{p.specs.colors.join(', ')}</dd>
                <dt className="text-muted">Tahun</dt>
                <dd>{p.year}</dd>
                {!catatanTim && (
                  <>
                    <dt className="text-muted">Biaya</dt>
                    <dd>Dihitung setelah survei dan RAB</dd>
                  </>
                )}
              </dl>

              <div className="mt-4 flex flex-wrap gap-2">
                {!catatanTim && (
                  <button
                    type="button"
                    aria-pressed={simpan}
                    onClick={() => ubahSimpanan(p.slug)}
                    className={aksi}
                  >
                    {simpan ? (
                      <BookmarkFillIcon className="size-4" />
                    ) : (
                      <BookmarkIcon className="size-4" />
                    )}
                    {simpan ? 'Tersimpan' : 'Simpan'}
                  </button>
                )}
                <button type="button" onClick={bagikan} className={aksi}>
                  <ShareIcon className="size-4" />
                  Bagikan
                </button>
              </div>
              <p role="status" className="mt-2 text-sm break-all text-sage empty:hidden">
                {kabar}
              </p>

              {!catatanTim && <InquiryComposer product={p} />}
            </div>
          </div>

          {video.length > 0 && (
            <section className="border-t border-line px-3 py-7 max-[219px]:px-2 sm:px-6">
              <h3 className="font-serif text-xl">
                {catatanTim ? 'Video kegiatan' : 'Video proyek ini'}
              </h3>
              <ul className="mt-4 grid gap-3 min-[340px]:grid-cols-2 md:grid-cols-4">
                {video.slice(0, semuaVideo ? undefined : VIDEO_AWAL).map((s) => (
                  <li key={s.slug} className="min-w-0">
                    <video
                      src={`/stories/${s.slug}.mp4`}
                      poster={`/stories/${s.slug}.webp`}
                      controls
                      playsInline
                      preload="none"
                      aria-label={s.alt}
                      className="aspect-[9/16] w-full rounded-xl bg-black object-cover"
                    />
                  </li>
                ))}
              </ul>
              {!semuaVideo && video.length > VIDEO_AWAL && (
                <button
                  type="button"
                  onClick={() => setSemuaVideo(true)}
                  className={`${aksi} mt-4`}
                >
                  Tampilkan {video.length - VIDEO_AWAL} video lagi
                </button>
              )}
            </section>
          )}

          {terkait.length > 0 && (
            <section className="border-t border-line px-3 py-7 max-[219px]:px-2 sm:px-6">
              <h3 className="font-serif text-xl">
                {induk ? `Bagian lain dari ${induk.name}` : 'Bagian ruang di proyek ini'}
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 max-[279px]:grid-cols-1 md:grid-cols-4">
                {terkait.map((x) => (
                  <li key={x.slug} className="min-w-0">
                    <ProductCard product={x} simpanan={false} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </dialog>
  );
}
