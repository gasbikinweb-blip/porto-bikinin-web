import { SectionHeading } from './SectionHeading';
import { WhatsAppButton } from './WhatsAppButton';

const steps = [
  {
    title: 'Konsultasi & Ukur',
    text: 'Chat via WhatsApp, kirim foto ruangan atau referensi, lalu ukuran lokasi dicek agar model pas.',
  },
  {
    title: 'Fix Desain & Harga',
    text: 'Model, ukuran, warna, dan harga disepakati bersama sebelum produksi dimulai.',
  },
  {
    title: 'Produksi & Pemasangan',
    text: 'Furnitur dikerjakan di workshop lalu dipasang rapi di rumah Anda sampai siap pakai.',
  },
] as const;

export function OrderSteps() {
  return (
    <section
      id="cara-pesan"
      aria-labelledby="judul-cara-pesan"
      className="scroll-mt-20 bg-surface py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="judul-cara-pesan"
          eyebrow="Alur kerja"
          title="Cara Pemesanan"
          description="Konsultasi ~ fix desain & harga ~ produksi & pemasangan. Semua dimulai dari satu chat WhatsApp."
          align="center"
        />
        <ol data-stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="reveal reveal-zoom group relative overflow-hidden rounded-2xl border border-line bg-background p-8 transition-colors duration-500 hover:border-accent/60"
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
