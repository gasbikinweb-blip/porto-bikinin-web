import { SectionHeading } from './SectionHeading';
import { WhatsAppButton } from './WhatsAppButton';

const steps = [
  {
    title: 'Konsultasi & Survei',
    text: 'Ceritakan kebutuhan Anda via WhatsApp, lalu tim kami meninjau lokasi dan kondisi lahan atau bangunan.',
  },
  {
    title: 'Desain & Visual 3D',
    text: 'Konsep, denah, dan visual 3D disusun sampai Anda setuju, lengkap dengan rincian biaya.',
  },
  {
    title: 'Pembangunan & Pengawasan',
    text: 'Tim kami membangun dan mengawasi detail di lapangan sampai bangunan siap dipakai.',
  },
] as const;

export function OrderSteps() {
  return (
    <section
      aria-labelledby="cara-pesan"
      className="scroll-mt-20 pt-[clamp(2rem,5vw,4rem)] pb-[clamp(3rem,6vw,5rem)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="cara-pesan"
          as="h1"
          title="Cara kerja kami"
          description="Satu tim dari konsultasi, desain, sampai bangunan selesai. Semuanya dimulai dari satu chat WhatsApp."
          align="center"
        />
        <ol data-stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="reveal reveal-zoom group relative overflow-hidden rounded-2xl border border-line bg-background p-[clamp(1rem,5vw,2rem)] transition-colors duration-500 hover:border-accent/60"
            >
              <span
                aria-hidden="true"
                className="absolute -top-6 -right-2 font-serif text-[120px] leading-none text-foreground/5 transition-colors duration-500 group-hover:text-accent/15"
              >
                {i + 1}
              </span>
              <span className="grid size-12 place-items-center rounded-full bg-accent/15 font-serif text-xl text-accent-strong">
                {i + 1}
              </span>
              <h3 className="mt-6 font-serif text-2xl">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="reveal mt-12 text-center">
          <WhatsAppButton>Mulai Chat Sekarang</WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
