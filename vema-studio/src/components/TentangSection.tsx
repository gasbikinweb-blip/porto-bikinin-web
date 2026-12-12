// Tentang kami: siapa Vema Studio, apa yang dikerjakan, dan grup Vema.
// Semua isi dari caption Instagram @vema.studio; angka dihitung dari isi website (bukan karangan).
import Image from 'next/image';
import { karya, site, sorotan } from '@/data/vema';

const pick = (slug: string, i = 0) => karya.find((k) => k.slug === slug)?.images[i];
const photos = [pick('ruang-dekan-umm'), pick('japandi', 1), pick('kantor-pd-muhammadiyah')];
const totalGambar = karya.reduce((n, k) => n + k.images.length, 0);
const totalVideo = sorotan.reduce((n, h) => n + h.items.filter((i) => i.type === 'video').length, 0);

const values = [
  { title: 'Mendengar dulu', text: 'Desain berangkat dari kebutuhan, kebiasaan, dan gaya yang Anda sukai.' },
  { title: 'Fungsi & estetika', text: 'Ruang harus enak dilihat sekaligus enak dipakai setiap hari.' },
  { title: 'Sampai terwujud', text: 'Bersama grup Vema, desain bisa dilanjutkan ke pembangunan dan furniture.' },
];

export function TentangSection() {
  return (
    <section id="tentang" className="wrap py-20 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16 2xl:gap-24">
        {/* Kolase foto */}
        <div className="reveal relative order-2 lg:order-1">
          <div className="grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-3 sm:gap-4">
            {photos[0] && (
              <div className="relative row-span-2 aspect-[3/4.2] overflow-hidden rounded-[1.5rem] bg-surface-2">
                <Image src={photos[0].thumb} alt="Interior ruang dekan karya Vema Studio" fill sizes="(min-width: 1024px) 26vw, 52vw" className="object-cover" />
              </div>
            )}
            {photos[1] && (
              <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-surface-2">
                <Image src={photos[1].thumb} alt="Interior Japandi karya Vema Studio" fill sizes="(min-width: 1024px) 22vw, 44vw" className="object-cover" />
              </div>
            )}
            {photos[2] && (
              <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-surface-2">
                <Image src={photos[2].thumb} alt="Desain gedung kantor karya Vema Studio" fill sizes="(min-width: 1024px) 22vw, 44vw" className="object-cover" />
              </div>
            )}
          </div>
          {/* Kartu angka nyata */}
          <div className="absolute -bottom-6 left-1/2 flex w-max max-w-[calc(100%-1rem)] -translate-x-1/2 items-center gap-4 rounded-2xl bg-accent px-5 py-3.5 text-accent-ink shadow-xl shadow-black/10 sm:gap-6 sm:px-6">
            {[
              [String(karya.length), 'proyek'],
              [String(totalGambar), 'desain 3D'],
              [String(totalVideo), 'video'],
            ].map(([v, l], i) => (
              <div key={l} className={`text-center ${i ? 'border-l border-black/15 pl-4 sm:pl-6' : ''}`}>
                <p className="font-display text-[clamp(1.3rem,1rem+1vw,2rem)] leading-none font-extrabold">{v}</p>
                <p className="mt-1 text-[11px] font-semibold tracking-wide uppercase opacity-75">{l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Teks */}
        <div className="reveal order-1 lg:order-2">
          <p className="eyebrow">Tentang kami</p>
          <h2 className="h-section mt-4">
            Studio arsitek & interior dari <span className="text-accent-text">Malang</span>
          </h2>
          <div className="mt-6 space-y-4 text-[clamp(1rem,0.94rem+0.25vw,1.15rem)] leading-relaxed text-muted">
            <p>
              Vema Studio merancang ruang untuk rumah tinggal, kantor, kampus, sekolah, hingga usaha seperti cafe, toko, dan minimarket. Dari fasad
              rumah klasik modern sampai interior Japandi yang hangat, setiap desain kami wujudkan dalam visual 3D sebelum dikerjakan.
            </p>
            <p>
              Kami bagian dari grup Vema bersama {site.group.slice(1).map((g) => g.handle).join(', ')}, sehingga desain tidak berhenti di gambar:
              bisa dilanjutkan sampai bangunan, interior, dan furniture-nya jadi.
            </p>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {values.map((v, i) => (
              <li key={v.title} className="rounded-2xl border border-line bg-surface p-4">
                <span className="font-display text-sm font-bold text-accent-text">0{i + 1}</span>
                <h3 className="mt-1 font-display text-lg font-bold tracking-tight">{v.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{v.text}</p>
              </li>
            ))}
          </ul>

          <p className="mt-8 font-display text-[clamp(1.25rem,1rem+0.8vw,1.75rem)] font-bold tracking-tight">
            Need an architect? <a href="#kontak" className="text-accent-text underline decoration-2 underline-offset-4 hover:no-underline">Ngobrol dulu yuk →</a>
          </p>
        </div>
      </div>
    </section>
  );
}
