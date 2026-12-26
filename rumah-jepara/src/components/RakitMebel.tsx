'use client';

// Mebel 3D di depan tembok studio: penggeser merakit atau membongkarnya, pilihannya dikirim lewat WhatsApp.
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { getProductBySlug } from '@/data/products';
import { siteConfig } from '@/lib/config';
import { bacaMebel, cariModel, jenis, kayu, mebelAwal, tulisMebel, type Mebel } from '@/lib/mebel';
import type { Peraga } from '@/lib/mebel3d';
import { WhatsAppButton } from './WhatsAppButton';

const kecil = 'text-sm text-foreground/75';

export function RakitMebel() {
  const kanvas = useRef<HTMLCanvasElement>(null);
  const wadah = useRef<HTMLDivElement>(null);
  const alat = useRef<Peraga | null>(null);
  const [status, setStatus] = useState<'muat' | 'siap' | 'gagal'>('muat');
  const [k, setK] = useState<Mebel>(() => mebelAwal('rotan'));
  const [tahap, setTahap] = useState(0);
  const kini = useRef(k);

  useEffect(() => {
    kini.current = k;
    alat.current?.atur(k);
  }, [k]);

  useEffect(() => {
    let batal = false;
    const el = kanvas.current!;
    const kotak = wadah.current!;
    const ukur = () => alat.current?.ukuran(kotak.clientWidth, kotak.clientHeight);
    const amati = new ResizeObserver(ukur);
    amati.observe(kotak);
    const dariLink = () => {
      const x = bacaMebel(location.hash);
      if (x) setK(x);
      return x;
    };
    import('@/lib/mebel3d')
      .then(({ buatPeraga }) => {
        if (batal) return;
        alat.current = buatPeraga(el, { siap: () => setStatus('siap'), tahap: setTahap });
        alat.current.atur(dariLink() ?? kini.current);
        ukur();
        alat.current.tahap(3, 0.75);
      })
      .catch(() => !batal && setStatus('gagal'));
    window.addEventListener('hashchange', dariLink);
    return () => {
      batal = true;
      window.removeEventListener('hashchange', dariLink);
      amati.disconnect();
      alat.current?.hapus();
      alat.current = null;
    };
  }, []);

  const m = cariModel(k.model);
  const kelompok = jenis.find((j) => j.model.includes(k.model))!;
  const cadangan = getProductBySlug(m.produk ?? 'rattan-buffet-cabinet')!;
  const warnaKayu = kayu.find((x) => x.id === k.kayu)!;
  const warnaAlas = m.alas.find((x) => x.id === k.alas);
  const isiAlas = m.bagian && warnaAlas ? `${m.bagian}: ${warnaAlas.nama}` : '';
  const nama = m.tahap[Math.min(3, Math.round(tahap))]!;
  const pesan = [
    `Halo ${siteConfig.name}, saya mau tanya harga barang ini:`,
    `Barang: ${m.nama}`,
    `Kayu: ${warnaKayu.nama}`,
    ...(isiAlas ? [isiAlas] : []),
    '',
    `${siteConfig.url}/pesan${tulisMebel(k)}`,
  ].join('\n');

  const contoh = (daftar: typeof kayu, nilai: string, grup: 'kayu' | 'alas') => (
    <div className="mt-2 flex flex-wrap gap-2.5">
      {daftar.map((w) => (
        <label key={w.id} title={w.nama} className="relative h-11 w-14">
          <input
            type="radio"
            name={grup}
            checked={nilai === w.id}
            onChange={() => setK({ ...k, [grup]: w.id })}
            className="peer absolute inset-0 z-10 size-full cursor-pointer opacity-0"
          />
          <span className="sr-only">{w.nama}</span>
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-md bg-cover bg-center outline-offset-2 outline-foreground peer-checked:outline-2 peer-focus-visible:outline-4 peer-focus-visible:outline-accent-strong"
            style={{
              backgroundColor: w.hex,
              backgroundImage: w.foto && `url(/bahan/${w.foto}.webp)`,
            }}
          />
        </label>
      ))}
    </div>
  );

  return (
    <section
      aria-labelledby="judul-rakit"
      className="theme-dark relative -mt-16 bg-[#2a2b2b] pt-16 sm:-mt-20 sm:pt-20"
    >
      <div className="lg:grid lg:min-h-[min(calc(100svh-5rem),70rem)] lg:grid-cols-[minmax(0,1fr)_minmax(18rem,24rem)]">
        <Image
          src="/bahan/studio.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover max-lg:h-[48rem]! max-lg:object-[45%_50%]"
        />
        <div className="absolute inset-x-0 top-[34rem] hidden h-56 bg-gradient-to-b from-transparent to-[#2a2b2b] max-lg:block" />

        <div className="relative flex min-w-0 flex-col">
          <div className="px-4 pt-6 sm:px-6 lg:pt-8 xl:px-10">
            <h1
              id="judul-rakit"
              className="font-serif text-4xl leading-tight font-medium sm:text-5xl"
            >
              Rakit mebelnya, lalu pesan
            </h1>
            <p className="mt-3 max-w-md leading-relaxed text-foreground/85">
              Geser untuk membongkar, putar untuk melihat sisi lainnya.
            </p>
          </div>
          <div
            ref={wadah}
            className="relative h-[clamp(14rem,min(96vw,60svh),40rem)] min-h-0 lg:h-auto lg:min-h-72 lg:flex-1"
          >
            <canvas
              ref={kanvas}
              role="img"
              tabIndex={0}
              aria-label={`${m.nama} 3D, kayu ${warnaKayu.nama}${isiAlas && `, ${isiAlas}`}. Panah kiri dan kanan untuk memutar.`}
              onKeyDown={(e) => {
                const r = { ArrowLeft: -0.3, ArrowRight: 0.3 }[e.key];
                if (!r) return;
                e.preventDefault();
                alat.current?.putar(r);
              }}
              className={`panggung absolute inset-0 size-full cursor-grab touch-pan-y transition-opacity duration-500 active:cursor-grabbing ${status === 'siap' ? '' : 'opacity-0'}`}
            />
            {status === 'muat' && (
              <p role="status" className="absolute inset-x-0 top-1/2 text-center">
                Menyiapkan kayu
              </p>
            )}
            {status === 'gagal' && (
              <Image
                src={cadangan.images[0].src}
                alt={cadangan.images[0].alt}
                fill
                sizes="60vw"
                className="object-contain"
              />
            )}
          </div>
          {status !== 'gagal' && (
            <div className="px-4 pb-6 sm:px-6 xl:px-10">
              <input
                type="range"
                min={0}
                max={3}
                step={0.01}
                value={tahap}
                disabled={status !== 'siap'}
                onChange={(e) => {
                  setTahap(+e.target.value);
                  alat.current?.tahap(+e.target.value, 12);
                }}
                aria-label="Rakit atau bongkar"
                aria-valuetext={nama}
                className="geser block w-full"
                style={{ '--isi': `${(tahap / 3) * 100}%` } as React.CSSProperties}
              />
              <div className="flex justify-between gap-1">
                {m.tahap.map((t, i) => (
                  <button
                    key={t}
                    type="button"
                    disabled={status !== 'siap'}
                    aria-pressed={nama === t}
                    onClick={() => alat.current?.tahap(i, 1.3)}
                    className="min-h-11 min-w-0 px-0.5 text-[clamp(0.65rem,0.5rem+1.2vw,0.95rem)] text-foreground/75 hover:text-foreground aria-pressed:font-semibold aria-pressed:text-accent-strong"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative grid min-w-0 content-center gap-7 px-4 pt-2 pb-12 sm:px-6 lg:bg-black/35 lg:p-8">
          <div>
            <fieldset className="min-w-0">
              <legend className="sr-only">Jenis barang</legend>
              <div className="grid grid-cols-2 gap-x-5 max-[259px]:grid-cols-1">
                {jenis.map((j) => (
                  <label
                    key={j.nama}
                    className="relative flex min-h-13 items-center border-b border-line font-serif text-2xl leading-tight text-foreground/70 transition-colors hover:text-foreground has-checked:border-accent has-checked:text-foreground has-focus-visible:outline-2 has-focus-visible:outline-accent-strong"
                  >
                    <input
                      type="radio"
                      name="jenis"
                      checked={kelompok === j}
                      onChange={() => setK(mebelAwal(j.model[0]!, k.kayu))}
                      className="absolute inset-0 size-full cursor-pointer opacity-0"
                    />
                    {j.nama}
                  </label>
                ))}
              </div>
            </fieldset>
            {kelompok.model.length > 1 && (
              <fieldset className="mt-3 flex min-w-0 flex-wrap gap-x-5">
                <legend className="sr-only">Model {kelompok.nama.toLowerCase()}</legend>
                {kelompok.model.map((id, i) => (
                  <label
                    key={id}
                    className="relative inline-flex min-h-11 items-center text-foreground/70 underline-offset-8 hover:text-foreground has-checked:text-accent-strong has-checked:underline has-focus-visible:outline-2 has-focus-visible:outline-accent-strong"
                  >
                    <input
                      type="radio"
                      name="model"
                      checked={k.model === id}
                      onChange={() => setK(mebelAwal(id, k.kayu))}
                      className="absolute inset-0 size-full cursor-pointer opacity-0"
                    />
                    {['Rotan', 'Armchair', 'Lounge'][i]}
                  </label>
                ))}
              </fieldset>
            )}
          </div>
          <fieldset className="min-w-0">
            <legend>
              <span className={kecil}>Kayu</span> {warnaKayu.nama}
            </legend>
            {contoh(kayu, k.kayu, 'kayu')}
          </fieldset>
          {warnaAlas && (
            <fieldset className="min-w-0">
              <legend>
                <span className={kecil}>{m.bagian}</span> {warnaAlas.nama}
              </legend>
              {contoh(m.alas, k.alas, 'alas')}
            </fieldset>
          )}
          <div>
            <WhatsAppButton message={pesan} className="w-full">
              Tanya harga barang ini
            </WhatsAppButton>
            <p className={`mt-3 ${kecil}`}>
              Bentuk 3D-nya garis besar. Ukuran dan detailnya bisa disesuaikan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
