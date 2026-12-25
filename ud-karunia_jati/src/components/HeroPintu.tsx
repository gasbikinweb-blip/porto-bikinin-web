'use client';

// Pembuka Beranda: gelondong jati jadi pintu dalam 3D. Meteran di bawah mengatur tahapnya, kartu di samping
// mengatur model, ukuran, dan warna. Pengunjung juga bisa mengukir sendiri, lalu pilihannya dikirim lewat WhatsApp.
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRotateLeft,
  faCheck,
  faDoorClosed,
  faDoorOpen,
  faDownload,
  faHandPointer,
  faPenRuler,
  faTrashCan,
} from '@fortawesome/free-solid-svg-icons';
import { WhatsAppIcon } from './icons';
import { fotoKarya } from '@/data/products';
import type { Bengkel } from '@/lib/bengkel';
import { siteConfig } from '@/lib/config';
import {
  bacaPintu,
  batas,
  cariMotif,
  cariWarna,
  kusen,
  motif,
  pintuAwal,
  tahapan,
  tulisPintu,
  warna,
  type Pintu,
} from '@/lib/pintu';
import { buildWhatsAppLink } from '@/lib/whatsapp';

const pilihan =
  'relative inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md border border-line px-2 text-center text-[0.95rem] font-semibold transition hover:border-foreground/50 disabled:opacity-40 has-checked:border-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:outline-3 has-focus-visible:outline-accent';
const judulPilihan = 'mb-1.5 text-[0.95rem]';

export function HeroPintu() {
  const kanvas = useRef<HTMLCanvasElement>(null);
  const layar = useRef<HTMLDivElement>(null);
  const kosong = useRef<HTMLDivElement>(null);
  const alat = useRef<Bengkel | null>(null);
  const [status, setStatus] = useState<'muat' | 'siap' | 'gagal'>('muat');
  const [p, setP] = useState<Pintu>(pintuAwal);
  const [tahap, setTahap] = useState(0);
  const [buka, setBuka] = useState(false);
  const [ukir, setUkir] = useState(false);
  const [cermin, setCermin] = useState(true);
  const [gores, setGores] = useState(0);
  const [pernahBuka, setPernahBuka] = useState(false);
  const pilih = useRef(p);
  const ubah = (q: Partial<Pintu>) => setP((a) => ({ ...a, ...q }));

  useEffect(() => {
    pilih.current = p;
    alat.current?.atur(p);
  }, [p]);

  useEffect(() => {
    let batal = false;
    const el = kanvas.current!;
    const wadah = layar.current!;
    const ukur = () => {
      // Pengamat ukuran sempat terpanggil sekali saat pindah halaman
      if (!kosong.current || !alat.current) return;
      const a = wadah.getBoundingClientRect();
      const b = kosong.current.getBoundingClientRect();
      alat.current.ukuran(a.width, a.height, {
        x: b.left - a.left,
        y: b.top - a.top,
        w: b.width,
        h: b.height,
      });
    };
    const amati = new ResizeObserver(ukur);
    amati.observe(wadah);
    amati.observe(kosong.current!);
    import('@/lib/bengkel')
      .then(({ buatBengkel }) => {
        if (batal) return;
        alat.current = buatBengkel(el, {
          siap: () => setStatus('siap'),
          tahap: setTahap,
          gores: setGores,
          buka: (b) => {
            setBuka(b);
            if (b) setPernahBuka(true);
          },
          arahkan: (bisa) => (el.style.cursor = bisa ? 'pointer' : ''),
        });
        const dariLink = bacaPintu(location.hash);
        ukur();
        alat.current.atur(dariLink ?? pilih.current);
        if (dariLink) setP(dariLink);
        // Sekali jalan dari gelondong sampai terpasang; link pilihan langsung ke hasilnya
        alat.current.tahap(3, dariLink ? 3 : 0.42);
      })
      .catch(() => !batal && setStatus('gagal'));
    const hash = () => {
      const x = bacaPintu(location.hash);
      if (!x) return;
      setP(x);
      alat.current?.tahap(3, 3);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', hash);
    return () => {
      batal = true;
      window.removeEventListener('hashchange', hash);
      amati.disconnect();
      alat.current?.hapus();
      alat.current = null;
    };
  }, []);

  const gantiUkir = (b: boolean) => {
    setUkir(b);
    if (b) alat.current?.tahap(3, 2.4);
    alat.current?.modeUkir(b);
  };
  const keTahap = (t: number, cepat: number) => {
    if (ukir) gantiUkir(false);
    alat.current?.tahap(t, cepat);
  };

  const namaMotif = cariMotif(p.motif)!.nama;
  const namaWarna = cariWarna(p.warna)!.nama;
  const ringkas = `${namaMotif}, ${p.daun === 2 ? 'dua daun' : 'satu daun'}, ${p.lebar} x ${p.tinggi} cm`;
  const pesan = [
    `Halo ${siteConfig.name}, saya merancang pintu di website:`,
    `Model: ${namaMotif}${gores ? ' + ukiran saya sendiri (gambarnya saya kirim)' : ''}`,
    `Daun: ${p.daun === 2 ? 'dua (kupu tarung)' : 'satu'}`,
    `Ukuran daun: ${p.lebar} x ${p.tinggi} cm`,
    `Warna: ${namaWarna}`,
    `Kusen: ${p.kusen}`,
    'Boleh dibantu harganya?',
    '',
    `${siteConfig.url}/${tulisPintu(p)}`,
  ].join('\n');

  const unduh = async () => {
    const b = await alat.current?.foto(
      ringkas,
      `${namaWarna}, kusen ${p.kusen}. ${siteConfig.name}, Boyolali`,
    );
    if (!b) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(b);
    a.download = 'rancangan-pintu-karunia-jati.jpg';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };

  const kini = Math.min(3, Math.floor(tahap + 0.34));
  const terpasang = tahap > 2.95;
  const mati = status !== 'siap';

  return (
    <section id="beranda" className="relative -mt-16 overflow-hidden pt-16 sm:-mt-20 sm:pt-20">
      <div className="wrap grid gap-x-8 lg:grid-cols-[minmax(0,1fr)_21rem] xl:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="relative min-w-0 lg:static">
          {/* Kanvas selebar layar; benda 3D menempati kotak kosong di antara teks dan kartu */}
          <div
            ref={layar}
            className="absolute inset-y-0 -inset-x-[clamp(0.75rem,4vw,2.5rem)] lg:inset-0"
          >
            <canvas
              ref={kanvas}
              role="img"
              aria-label={`Model 3D pintu jati ${ringkas}, warna ${namaWarna}. Tahap: ${tahapan[kini]!.nama}.`}
              className={`absolute inset-0 size-full transition-opacity duration-700 ${ukir ? 'cursor-crosshair touch-none' : 'cursor-grab touch-pan-y active:cursor-grabbing'} ${status === 'siap' ? 'opacity-100' : 'opacity-0'}`}
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-background to-transparent lg:hidden" />
          </div>
          <div className="pointer-events-none relative flex min-w-0 flex-col lg:h-[clamp(36rem,calc(100svh-5rem),76rem)]">
            <div className="pt-5 sm:pt-7 lg:pt-6 xl:max-w-[19rem] 2xl:max-w-[24rem]">
              <h1 className="font-serif text-[clamp(1.5rem,0.6rem+6.4vw,3.4rem)] leading-[1.02] font-semibold tracking-[-0.02em] text-balance [overflow-wrap:anywhere] lg:text-[clamp(2.3rem,0.7rem+2.5vw,4.6rem)]">
                Dari gelondong jadi pintu
              </h1>
              <p className="mt-3 max-w-[34rem] text-[clamp(0.98rem,0.94rem+0.25vw,1.15rem)] leading-relaxed text-foreground/85">
                Kusen, pintu, dan jendela jati perhutani, dikerjakan di workshop kami di Boyolali.
              </p>
            </div>
            <div
              ref={kosong}
              className="mt-3 h-[clamp(17rem,98vw,34rem)] shrink-0 lg:h-auto lg:min-h-0 lg:flex-1 xl:absolute xl:inset-x-0 xl:top-5 xl:bottom-36 xl:mt-0 xl:ml-[17rem] 2xl:ml-[21rem]"
            />
            {status === 'gagal' && (
              <div className="absolute inset-x-0 top-[34%] bottom-36 xl:top-5 xl:left-[17rem]">
                <Image
                  src={fotoKarya('ukir-matahari')}
                  alt="Pintu jati motif matahari"
                  fill
                  sizes="70vw"
                  className="gambar-cadangan object-contain"
                />
              </div>
            )}
            {status === 'muat' && (
              <p role="status" className="absolute inset-x-0 top-[55%] text-center text-muted">
                Menyiapkan kayu
              </p>
            )}

            {/* Meteran tahap */}
            <div
              className={`pointer-events-auto mt-auto pb-5 ${status === 'gagal' ? 'invisible' : ''}`}
            >
              <p className="mb-2 min-h-6 text-[0.98rem] leading-snug" aria-live="polite">
                {ukir ? (
                  'Gores daun pintu dengan jari atau mouse.'
                ) : terpasang && !pernahBuka ? (
                  <>
                    <FontAwesomeIcon icon={faHandPointer} className="mr-2 size-3.5 text-accent" />
                    Tekan pintunya untuk membuka
                  </>
                ) : (
                  tahapan[kini]!.ket
                )}
              </p>
              <div className="meteran relative h-9 rounded-[3px] shadow-[0_3px_0_rgb(33_28_23/0.35)]">
                <input
                  type="range"
                  min={0}
                  max={3}
                  step={0.01}
                  value={tahap}
                  disabled={mati}
                  onChange={(e) => {
                    setTahap(+e.target.value);
                    keTahap(+e.target.value, 9);
                  }}
                  aria-label="Tahap pengerjaan"
                  aria-valuetext={tahapan[kini]!.nama}
                  className="geser-meteran absolute inset-x-0 -inset-y-1.5 w-full"
                />
              </div>
              <div className="relative mt-2 h-11">
                {tahapan.map((t, i) => (
                  <button
                    key={t.nama}
                    type="button"
                    disabled={mati}
                    aria-pressed={kini === i}
                    onClick={() => keTahap(i, 1.1)}
                    style={i === 3 ? { right: 0 } : { left: `${i * 33.33}%` }}
                    className={`absolute min-h-11 max-w-[30%] max-[339px]:max-w-[22%] text-[clamp(0.7rem,0.5rem+1.1vw,1rem)] leading-tight text-foreground/80 transition hover:text-foreground aria-pressed:font-bold aria-pressed:text-foreground ${i === 0 ? 'text-left' : i === 3 ? 'text-right' : '-translate-x-1/2 text-center'}`}
                  >
                    {t.nama}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* Kartu pesanan */}
        <div className="relative min-w-0 self-center pb-10 lg:py-6">
          <div className="rounded-lg bg-surface p-4 shadow-[0_18px_40px_-24px_rgb(0_0_0/0.5)] max-[219px]:p-2 sm:p-5">
            <h2 className="font-serif text-xl font-semibold">Rancang pintu Anda</h2>
            {!ukir ? (
              <div className="mt-3 grid gap-4 sm:max-lg:grid-cols-2 sm:max-lg:gap-x-8">
                <fieldset className="min-w-0">
                  <legend className={judulPilihan}>
                    <span className="text-muted">Model: </span>
                    <b className="font-semibold">{namaMotif}</b>
                  </legend>
                  <div className="grid grid-cols-4 gap-1.5 max-[259px]:grid-cols-3">
                    {motif.map((x) => (
                      <label key={x.id} title={x.nama} className="relative aspect-square">
                        <input
                          type="radio"
                          name="motif"
                          value={x.id}
                          checked={p.motif === x.id}
                          onChange={() => ubah({ motif: x.id })}
                          className="peer absolute inset-0 z-10 size-full cursor-pointer opacity-0"
                        />
                        <span className="sr-only">{x.nama}</span>
                        <Image
                          src={`/motif/${x.id}.webp`}
                          alt=""
                          width={200}
                          height={200}
                          className="size-full rounded-md object-cover ring-foreground transition peer-checked:ring-3 peer-focus-visible:ring-4 peer-focus-visible:ring-accent"
                        />
                      </label>
                    ))}
                  </div>
                  <a
                    href={`#produk-${cariMotif(p.motif)!.contoh}`}
                    className="inline-flex min-h-11 items-center text-[0.93rem] font-semibold text-accent-strong underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                  >
                    Lihat foto aslinya
                  </a>
                </fieldset>

                <div className="grid min-w-0 content-start gap-3">
                  <fieldset className="flex min-w-0 gap-2">
                    <legend className="sr-only">Jumlah daun</legend>
                    {([1, 2] as const).map((d) => (
                      <label key={d} className={pilihan}>
                        <input
                          type="radio"
                          name="daun"
                          checked={p.daun === d}
                          onChange={() => ubah({ daun: d, lebar: batas[d].awal })}
                          className="absolute inset-0 size-full cursor-pointer opacity-0"
                        />
                        {d === 1 ? 'Satu daun' : 'Dua daun'}
                      </label>
                    ))}
                  </fieldset>
                  <div className="grid grid-cols-2 gap-x-4 max-[259px]:grid-cols-1">
                    {(['lebar', 'tinggi'] as const).map((k) => {
                      const b = k === 'lebar' ? batas[p.daun] : batas.tinggi;
                      return (
                        <label key={k} className="min-w-0 text-[0.95rem]">
                          <span className="text-muted capitalize">{k}</span>{' '}
                          <b className="font-semibold">{p[k]} cm</b>
                          <input
                            type="range"
                            min={b.min}
                            max={b.max}
                            step={5}
                            value={p[k]}
                            onChange={(e) => ubah({ [k]: +e.target.value })}
                            className="ukuran block"
                          />
                        </label>
                      );
                    })}
                  </div>
                </div>

                <fieldset className="min-w-0">
                  <legend className={judulPilihan}>
                    <span className="text-muted">Warna: </span>
                    <b className="font-semibold">{namaWarna}</b>
                  </legend>
                  <div className="flex gap-2">
                    {warna.map((x) => (
                      <label key={x.id} title={x.nama} className="relative h-11 min-w-0 flex-1">
                        <input
                          type="radio"
                          name="warna"
                          value={x.id}
                          checked={p.warna === x.id}
                          onChange={() => ubah({ warna: x.id })}
                          className="peer absolute inset-0 z-10 size-full cursor-pointer opacity-0"
                        />
                        <span className="sr-only">{x.nama}</span>
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 rounded-md ring-foreground transition peer-checked:ring-3 peer-focus-visible:ring-4 peer-focus-visible:ring-accent"
                          style={{
                            background: `repeating-linear-gradient(92deg, ${x.hex} 0 4px, color-mix(in srgb, ${x.hex} 84%, #2a1508) 4px 5px, ${x.hex} 5px 11px, color-mix(in srgb, ${x.hex} 90%, #2a1508) 11px 13px)`,
                          }}
                        />
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="min-w-0">
                  <legend className={`${judulPilihan} text-muted`}>Kusen</legend>
                  <div className="flex gap-2 max-[259px]:flex-wrap">
                    {kusen.map((x) => (
                      <label key={x.id} className={pilihan}>
                        <input
                          type="radio"
                          name="kusen"
                          checked={p.kusen === x.id}
                          onChange={() => ubah({ kusen: x.id })}
                          className="absolute inset-0 size-full cursor-pointer opacity-0"
                        />
                        {x.id}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
            ) : (
              <div className="mt-3 grid gap-3">
                <p className="leading-relaxed text-foreground/85">
                  Gambar nama, bunga, atau garis di daun pintu. Hasilnya bisa disimpan sebagai
                  gambar dan dikirim ke kami.
                </p>
                <label className="flex min-h-11 cursor-pointer items-center gap-3 font-semibold">
                  <input
                    type="checkbox"
                    checked={cermin}
                    onChange={(e) => {
                      setCermin(e.target.checked);
                      alat.current?.cermin(e.target.checked);
                    }}
                    className="size-5 shrink-0 accent-(--accent)"
                  />
                  Kembar kiri dan kanan
                </label>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={!gores}
                    onClick={() => alat.current?.urung(false)}
                    className={pilihan}
                  >
                    <FontAwesomeIcon icon={faArrowRotateLeft} className="size-3.5" />
                    Urungkan
                  </button>
                  <button
                    type="button"
                    disabled={!gores}
                    onClick={() => alat.current?.urung(true)}
                    className={pilihan}
                  >
                    <FontAwesomeIcon icon={faTrashCan} className="size-3.5" />
                    Hapus semua
                  </button>
                </div>
              </div>
            )}

            <div className="mt-4 grid gap-2">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={mati}
                  aria-pressed={ukir}
                  onClick={() => gantiUkir(!ukir)}
                  className={pilihan}
                >
                  <FontAwesomeIcon icon={ukir ? faCheck : faPenRuler} className="size-3.5" />
                  {ukir ? 'Selesai' : 'Ukir sendiri'}
                </button>
                {ukir || gores > 0 ? (
                  <button type="button" disabled={mati} onClick={unduh} className={pilihan}>
                    <FontAwesomeIcon icon={faDownload} className="size-3.5" />
                    Simpan gambar
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={mati}
                    onClick={() => {
                      if (!terpasang) alat.current?.tahap(3, 2);
                      setBuka(!buka);
                      setPernahBuka(true);
                      alat.current?.buka(!buka);
                    }}
                    className={pilihan}
                  >
                    <FontAwesomeIcon icon={buka ? faDoorClosed : faDoorOpen} className="size-3.5" />
                    {buka ? 'Tutup pintu' : 'Buka pintu'}
                  </button>
                )}
              </div>
              <a
                href={buildWhatsAppLink(pesan)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md bg-accent px-4 text-center font-semibold text-background transition hover:bg-accent-strong"
              >
                <WhatsAppIcon className="size-5 shrink-0" />
                Tanya harga pintu ini
                <span className="sr-only"> lewat WhatsApp (tab baru)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
