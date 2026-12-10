// Hero editorial: judul besar di kiri, 3 kolom poster karya yang terus bergerak di kanan
// (di HP menjadi satu baris yang bergeser ke samping).
import Image from 'next/image';
import { karya, site, sorotan } from '@/data/vema';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

const covers = karya.map((k) => ({ ...k.images[0]!, title: k.title, slug: k.slug })).filter((c) => c.src);
const cols = [0, 1, 2].map((c) => covers.filter((_, i) => i % 3 === c));
const totalVideo = sorotan.reduce((n, h) => n + h.items.filter((i) => i.type === 'video').length, 0);
const totalFoto = karya.reduce((n, k) => n + k.images.length, 0);

function Poster({ c, eager = false }: { c: (typeof covers)[number]; eager?: boolean }) {
  return (
    <a
      href={`#karya-${c.slug}`}
      className="group relative block aspect-[4/5] shrink-0 overflow-hidden rounded-2xl bg-surface-2"
      aria-label={`Lihat karya ${c.title}`}
      tabIndex={-1}
    >
      <Image
        src={c.thumb}
        alt=""
        fill
        sizes="(min-width: 1024px) 16vw, 40vw"
        loading={eager ? 'eager' : 'lazy'}
        className="object-cover transition duration-700 group-hover:scale-105"
      />
    </a>
  );
}

export function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden">
      <div className="wrap grid items-center gap-10 py-10 sm:py-14 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12 lg:py-0">
        <div className="relative z-10">
          <p className="animate-in inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium">
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            {site.tagline} · {site.city}
          </p>
          <h1
            className="animate-in mt-6 font-display text-[clamp(2.5rem,1.2rem+6.6vw,6.75rem)] leading-[0.95] font-extrabold tracking-[-0.045em]"
            style={{ '--delay': '80ms' } as React.CSSProperties}
          >
            Ruang yang <span className="relative whitespace-nowrap text-accent-text">dirancang</span> untuk
            dinikmati.
          </h1>
          <p
            className="animate-in mt-6 max-w-lg text-[clamp(1rem,0.92rem+0.35vw,1.2rem)] leading-relaxed text-muted"
            style={{ '--delay': '160ms' } as React.CSSProperties}
          >
            Vema Studio merancang rumah, interior, kitchen set, hingga ruang kampus, sekolah, dan usaha. Dari
            ide di kepala sampai visual 3D yang siap dibangun.
          </p>
          <div className="animate-in mt-8 flex flex-wrap gap-3" style={{ '--delay': '240ms' } as React.CSSProperties}>
            <a
              href="#karya"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background transition hover:opacity-90"
            >
              Lihat karya <span aria-hidden="true">→</span>
            </a>
            <a
              href={buildWhatsAppLink(generalMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink transition hover:brightness-105"
            >
              Konsultasi via WhatsApp
              <span className="sr-only"> (tab baru)</span>
            </a>
          </div>
          {/* Angka nyata dari isi portofolio di website ini */}
          <dl className="animate-in mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-6" style={{ '--delay': '320ms' } as React.CSSProperties}>
            {[
              [String(karya.length), 'proyek di portofolio'],
              [String(totalVideo), 'video sorotan'],
              [String(totalFoto), 'desain & visual 3D'],
            ].map(([v, l]) => (
              <div key={l}>
                <dd className="font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] leading-none font-bold">{v}</dd>
                <dt className="mt-1.5 text-xs leading-snug text-muted">{l}</dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Layar lebar: 3 kolom vertikal */}
        <div
          aria-hidden="true"
          className="marquee-pause relative hidden h-[calc(100svh-4.5rem)] max-h-[60rem] min-h-[34rem] grid-cols-3 gap-3 overflow-hidden [mask-image:linear-gradient(transparent,black_12%,black_88%,transparent)] lg:grid xl:gap-4"
        >
          {cols.map((col, ci) => (
            <div key={ci} className={`flex flex-col gap-3 xl:gap-4 ${ci === 1 ? 'marquee-down' : 'marquee-up'}`}>
              {[...col, ...col].map((c, i) => (
                <Poster key={c.slug + i} c={c} eager={i < 2} />
              ))}
            </div>
          ))}
        </div>

        {/* HP & tablet: satu baris horizontal */}
        <div aria-hidden="true" className="marquee-pause -mx-[clamp(1rem,4vw,3rem)] overflow-hidden lg:hidden">
          <div className="marquee-x flex w-max gap-3">
            {[...covers, ...covers].map((c, i) => (
              <div key={c.slug + i} className="w-[42vw] max-w-[15rem] sm:w-[28vw]">
                <Poster c={c} eager={i < 3} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pita oranye berjalan */}
      <div className="overflow-hidden bg-accent py-3 text-accent-ink" aria-hidden="true">
        <div className="marquee-x flex w-max gap-8 font-display text-[clamp(1rem,0.8rem+0.8vw,1.5rem)] font-bold whitespace-nowrap">
          {[0, 1].map((r) =>
            ['Rumah klasik modern', 'Japandi', 'Kitchen set', 'Smart class', 'Ruang dekan', 'Minimarket', 'Cafe', 'Perpustakaan', 'Fasad kantor'].map(
              (t) => (
                <span key={t + r} className="flex items-center gap-8">
                  {t} <span className="text-[0.7em]">✦</span>
                </span>
              ),
            ),
          )}
        </div>
      </div>
    </section>
  );
}
