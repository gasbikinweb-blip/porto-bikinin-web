// Bagian tambahan per halaman. Setiap komponen hanya dipakai di SATU halaman.
// Isi diambil dari profil resmi klien dan praktik umum konstruksi (tanpa testimoni/angka karangan).
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, InstagramIcon } from '@/components/icons';
import { Container, Eyebrow, SectionHeading } from '@/components/ui';
import { WhatsAppIcon } from '@/components/WhatsApp';
import { edukasi } from '@/data/content';
import { interiorItems, videos } from '@/data/media';
import { igLink, keys } from '@/data/share';
import { site } from '@/data/site';
import { buildWhatsAppLink } from '@/lib/config';

const section = 'scroll-mt-24 py-20 md:py-28';

function Icon({ d, className = 'h-5 w-5' }: { d: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const CHECK = 'M5 12.5l4.5 4.5L19 7.5';
const CROSS = 'M7 7l10 10M17 7L7 17';

/* =================== BERANDA =================== */

const PLAN_ROWS = [
  ['Biaya', 'Terhitung rinci lewat RAB sebelum mulai', 'Sering membengkak di tengah jalan'],
  ['Waktu', 'Jadwal per tahap yang jelas', 'Molor karena menunggu keputusan'],
  ['Material', 'Sesuai spesifikasi yang disepakati', 'Berganti-ganti, kualitas tidak konsisten'],
  ['Hasil', 'Sesuai gambar kerja & kebutuhan', 'Banyak bongkar-pasang dan revisi'],
] as const;

/** Beranda: perbandingan membangun dengan vs tanpa perencanaan (inti filosofi "Plan Right") */
export function WhyPlanSection() {
  return (
    <section className={`${section} bg-ink text-white`}>
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-white/60 uppercase">
              Kenapa Perencanaan Penting
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Plan right, supaya membangun tidak jadi beban
            </h2>
            <p className="mt-5 leading-relaxed text-white/75">
              Sebagian besar masalah pembangunan, mulai dari biaya membengkak sampai bongkar-pasang,
              berawal dari perencanaan yang kurang matang. Itu sebabnya setiap proyek kami dimulai
              dari desain dan RAB yang jelas.
            </p>
            <a
              href={buildWhatsAppLink(
                `Halo ${site.name}, saya ingin merencanakan pembangunan dengan RAB yang jelas.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#2b1d14] hover:bg-[#ece7e1]"
            >
              Mulai dari perencanaan
              <ArrowRight className="h-4 w-4" />
              <span className="sr-only"> lewat WhatsApp (tab baru)</span>
            </a>
          </div>
          <div className="overflow-hidden rounded-3xl border border-white/15" data-reveal-block>
            <div className="hidden bg-white/5 text-xs font-semibold tracking-wide uppercase sm:grid sm:grid-cols-[7rem_minmax(0,1fr)_minmax(0,1fr)]">
              <span className="p-2.5 break-words sm:p-4" />
              <span className="p-3 text-[#e0a872] sm:p-4">Dengan perencanaan</span>
              <span className="p-3 text-white/50 sm:p-4">Tanpa perencanaan</span>
            </div>
            {PLAN_ROWS.map(([k, good, bad]) => (
              <div
                key={k}
                className="grid border-t border-white/10 py-2 text-sm first-of-type:border-t-0 sm:grid-cols-[7rem_minmax(0,1fr)_minmax(0,1fr)] sm:py-0 sm:first-of-type:border-t"
              >
                <span className="px-4 pt-2 font-semibold sm:p-4">{k}</span>
                <span className="flex gap-2 px-4 py-1 text-white/90 sm:p-4">
                  <Icon d={CHECK} className="mt-0.5 h-4 w-4 shrink-0 text-[#e0a872]" />
                  {good}
                </span>
                <span className="flex gap-2 px-4 py-1 text-white/50 sm:p-4">
                  <Icon d={CROSS} className="mt-0.5 h-4 w-4 shrink-0" />
                  {bad}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Beranda: 3 materi edukasi terbaru, klik membuka materinya di halaman Proyek */
export function HomeEduTeaser() {
  return (
    <section className={section}>
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Edukasi Konstruksi" title="Belajar sebelum membangun" />
          <Link
            href="/proyek/#edukasi"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-fg/30 px-6 py-3 text-sm font-semibold transition-colors hover:border-amber hover:bg-amber hover:text-accent-fg"
          >
            Semua materi
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {edukasi.slice(0, 3).map((e) => (
            <li key={e.title} data-reveal-block>
              <Link
                href={`/proyek/#${keys.edukasi(e.title)}`}
                className="group flex h-full gap-4 rounded-3xl border border-line p-4 transition-colors hover:border-amber"
              >
                <span className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-surface">
                  <Image src={e.slides[0]!} alt="" fill sizes="96px" className="object-cover" />
                </span>
                <span className="flex flex-col py-1">
                  <span className="font-semibold">{e.title}</span>
                  <span className="mt-1 flex-1 text-sm leading-relaxed text-muted">{e.text}</span>
                  <span className="mt-2 text-xs font-semibold text-amber">
                    {e.slides.length} slide · Baca →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Beranda: ajakan konsultasi dengan 3 langkah singkat */
export function HomeCtaBand() {
  return (
    <section className="pb-8">
      <Container>
        <div className="grid gap-8 rounded-3xl bg-amber p-8 text-accent-fg md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-center md:p-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Punya rencana membangun atau renovasi?
            </h2>
            <p className="mt-3 leading-relaxed opacity-85">
              Ceritakan kebutuhan Anda, kami bantu hitungkan dan rencanakan. Konsultasi awal gratis.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
            <a
              href={buildWhatsAppLink(`Halo ${site.name}, saya ingin konsultasi gratis.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-bg px-6 py-3.5 text-sm font-semibold text-fg hover:opacity-90"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Chat WhatsApp
              <span className="sr-only"> (tab baru)</span>
            </a>
            <Link
              href="/kontak/"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-current px-6 py-3.5 text-sm font-semibold hover:bg-white/10"
            >
              Isi formulir singkat
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* =================== TENTANG =================== */

const VALUES = [
  {
    title: 'Transparansi Biaya',
    text: 'Setiap rupiah tercatat di RAB. Anda tahu biaya per item pekerjaan sebelum proyek dimulai.',
    d: 'M7 3h10v18l-2-1.5L13 21l-1-1.5L11 21l-2-1.5L7 21zM10 8h4M10 12h4M10 16h2',
  },
  {
    title: 'Ketepatan Teknis',
    text: 'Perhitungan struktur dan gambar kerja yang teliti, mengikuti standar teknis konstruksi.',
    d: 'M3 21h18M5 21V10l7-6 7 6v11M9 21v-6h6v6',
  },
  {
    title: 'Efisiensi Pekerjaan',
    text: 'Jadwal per tahap dan material yang tepat guna, supaya waktu dan biaya tidak terbuang.',
    d: 'M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
  },
  {
    title: 'Komunikasi Terbuka',
    text: 'Progres dilaporkan rutin, dan setiap perubahan dibicarakan bersama sebelum dikerjakan.',
    d: 'M4 5h16v11H8l-4 4V5zM8 9h8M8 12h5',
  },
] as const;

/** Tentang: 4 nilai perusahaan (dari profil resmi klien) */
export function ValuesSection() {
  return (
    <section className={section}>
      <Container>
        <SectionHeading eyebrow="Nilai Kami" title="Yang kami pegang di setiap proyek" />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <li
              key={v.title}
              className={`rounded-3xl p-6 md:p-7 ${i === 1 ? 'bg-ink text-white' : 'border border-line bg-bg'}`}
              data-reveal-block
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${i === 1 ? 'bg-white/10' : 'bg-surface text-amber'}`}
              >
                <Icon d={v.d} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{v.title}</h3>
              <p
                className={`mt-2 text-sm leading-relaxed ${i === 1 ? 'text-white/70' : 'text-muted'}`}
              >
                {v.text}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

const PROMISES = [
  'Konsultasi awal gratis, tanpa kewajiban',
  'RAB rinci sebelum pekerjaan dimulai',
  'Gambar kerja yang dipakai langsung di lapangan',
  'Pengawasan rutin oleh tim kami',
  'Laporan progres berupa foto & video',
  'Perubahan dibicarakan dan disetujui bersama',
  'Pemeriksaan bersama sebelum serah terima',
  'Hubungan kerja jangka panjang setelah proyek selesai',
] as const;

/** Tentang: komitmen kepada klien + foto */
export function PromiseSection() {
  return (
    <section className={`${section} bg-surface/60`}>
      <Container className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <div data-reveal-block>
          <Eyebrow>Komitmen Kami</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Rasa tenang selama proses membangun
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            Kami tidak hanya berfokus pada hasil akhir, tetapi juga pada proses pembangunan yang
            terukur dan bertanggung jawab.
          </p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {PROMISES.map((p) => (
              <li key={p} className="flex gap-3 text-sm">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber text-accent-fg">
                  <Icon d={CHECK} className="h-3.5 w-3.5" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div
          className="relative aspect-[4/5] overflow-hidden rounded-3xl md:aspect-[4/5]"
          data-reveal-block
        >
          <Image
            src="/video/panel-interior-2.webp"
            alt="Hasil finishing interior proyek Escape Construction"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
    </section>
  );
}

/** Tentang: akun edukasi @escape_civil */
export function EduAccountSection() {
  return (
    <section className={section}>
      <Container>
        <div className="grid items-center gap-8 rounded-3xl border border-line p-6 md:grid-cols-[auto_1fr_auto] md:p-10">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-ink text-white">
            <Icon
              d="M3 8l9-4 9 4-9 4-9-4zM7 10v5c0 1.5 2.5 3 5 3s5-1.5 5-3v-5"
              className="h-8 w-8"
            />
          </span>
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Berbagi ilmu lewat @escape_civil</h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-muted">
              Kami percaya klien yang memahami prosesnya bisa mengambil keputusan dengan lebih
              yakin. Karena itu kami rutin membagikan materi #EdukasiKonstruksi: teknik sipil,
              pondasi, perhitungan volume, tangga, hingga kerusakan bangunan akibat gempa.
            </p>
          </div>
          <Link
            href="/proyek/#edukasi"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-amber px-6 py-3 text-sm font-semibold text-accent-fg hover:opacity-90"
          >
            Lihat materi
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

/* =================== LAYANAN =================== */

const PACKAGES = [
  {
    name: 'Desain Saja',
    fit: 'Sudah punya tukang/kontraktor, butuh desain yang jelas',
    items: ['Konsep & denah', 'Desain arsitektur / 3D', 'Gambar kerja'],
  },
  {
    name: 'Desain + RAB',
    fit: 'Ingin tahu biaya pasti sebelum memutuskan membangun',
    items: ['Semua di paket Desain', 'Perhitungan volume', 'RAB rinci per item'],
    best: true,
  },
  {
    name: 'Design & Build',
    fit: 'Ingin satu tim dari desain sampai bangunan jadi',
    items: ['Desain + RAB', 'Pelaksanaan konstruksi', 'Pengawasan & serah terima'],
  },
  {
    name: 'Pengawasan Proyek',
    fit: 'Proyek berjalan, butuh pihak yang mengawal mutu',
    items: ['Inspeksi lapangan berkala', 'Kontrol mutu material', 'Laporan temuan & solusi'],
  },
] as const;

/** Layanan: pilihan bentuk kerja sama (tanpa harga) */
export function PackagesSection() {
  return (
    <section className={section}>
      <Container>
        <SectionHeading eyebrow="Bentuk Kerja Sama" title="Pilih sesuai kebutuhan Anda" />
        <p className="mt-5 max-w-2xl leading-relaxed text-muted">
          Tidak harus mengambil semuanya. Mulai dari desain saja pun bisa, lalu lanjutkan ke tahap
          berikutnya kapan pun Anda siap.
        </p>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PACKAGES.map((p) => {
            const best = 'best' in p && p.best;
            return (
              <li
                key={p.name}
                className={`relative flex flex-col rounded-3xl p-6 md:p-7 ${best ? 'bg-ink text-white shadow-xl' : 'border border-line bg-bg'}`}
                data-reveal-block
              >
                {best && (
                  <span className="absolute -top-3 left-6 rounded-full bg-amber px-3 py-1 text-[11px] font-semibold text-accent-fg">
                    Paling sering dipilih
                  </span>
                )}
                <h3 className="text-xl font-bold">{p.name}</h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${best ? 'text-white/70' : 'text-muted'}`}
                >
                  {p.fit}
                </p>
                <ul className="mt-5 flex-1 space-y-2.5 text-sm">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-2.5">
                      <Icon
                        d={CHECK}
                        className={`mt-0.5 h-4 w-4 shrink-0 ${best ? 'text-[#e0a872]' : 'text-amber'}`}
                      />
                      {it}
                    </li>
                  ))}
                </ul>
                <a
                  href={buildWhatsAppLink(
                    `Halo ${site.name}, saya tertarik dengan kerja sama "${p.name}". Boleh dijelaskan lebih lanjut?`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold ${best ? 'bg-white text-[#2b1d14] hover:bg-[#ece7e1]' : 'bg-surface hover:bg-amber hover:text-accent-fg'}`}
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Tanya paket ini
                  <span className="sr-only"> (tab baru)</span>
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

const DOCS = [
  [
    'Gambar Kerja',
    'Denah, tampak, potongan, dan detail yang siap dipakai di lapangan.',
    'M4 20l4-1 11-11-3-3L5 16l-1 4zM14 6l3 3',
  ],
  [
    'Visual 3D',
    'Gambaran eksterior/interior sebelum dibangun, untuk menyamakan persepsi.',
    'M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM12 12l8-4.5M12 12v9M12 12L4 7.5',
  ],
  [
    'RAB Rinci',
    'Volume, harga satuan, dan rekap biaya per tahap pekerjaan.',
    'M7 3h10v18H7zM10 7h4M10 11h4M10 15h2',
  ],
  [
    'Jadwal Pekerjaan',
    'Urutan dan durasi tiap tahap, dari pondasi sampai finishing.',
    'M4 6h16v14H4zM4 10h16M9 3v4M15 3v4',
  ],
  [
    'Laporan Progres',
    'Foto & video kondisi lapangan secara berkala.',
    'M3 7h4l2-3h6l2 3h4v12H3zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  ],
  [
    'Berita Acara Serah Terima',
    'Hasil pemeriksaan bersama sebelum bangunan diserahkan.',
    'M7 11l3 3 7-7M5 21h14V3H5z',
  ],
] as const;

/** Layanan: dokumen yang diterima klien */
export function DeliverablesSection() {
  return (
    <section className={`${section} bg-surface/60`}>
      <Container>
        <SectionHeading eyebrow="Yang Anda Terima" title="Dokumen jelas di setiap tahap" />
        <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {DOCS.map(([t, x, d]) => (
            <li key={t} className="flex gap-4" data-reveal-block>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-bg text-amber shadow-sm">
                <Icon d={d} className="h-6 w-6" />
              </span>
              <span>
                <span className="block font-semibold">{t}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{x}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* =================== PROYEK =================== */

/** Proyek: ringkasan isi galeri (angka dihitung dari data, bukan karangan) */
export function GalleryStats() {
  const stats = [
    [String(videos.length), 'Video dokumentasi lapangan'],
    [String(interiorItems.filter((m) => m.tag === 'Render 3D').length), 'Desain 3D interior'],
    [String(interiorItems.filter((m) => m.tag === 'Material').length), 'Pilihan material panel'],
    [String(edukasi.length), 'Topik edukasi konstruksi'],
  ];
  return (
    <section className="border-b border-line">
      <Container>
        <ul className="grid grid-cols-2 md:grid-cols-4">
          {stats.map(([n, l], i) => (
            <li
              key={l}
              className={`py-8 md:py-10 ${i % 2 === 1 ? 'pl-6' : ''} ${i > 0 ? 'md:border-l md:border-line md:pl-8' : ''}`}
            >
              <p className="text-4xl font-bold tracking-tight md:text-5xl">{n}</p>
              <p className="mt-1 text-sm text-muted">{l}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

const STAGES = [
  { tag: 'Pondasi', text: 'Galian dan pondasi yang menentukan kekuatan bangunan.' },
  { tag: 'Struktur', text: 'Tulangan, sloof, kolom, ring balok, dan pelat lantai.' },
  { tag: 'Dinding', text: 'Pasangan bata dan dinding hingga lantai atas.' },
  { tag: 'Interior', text: 'Panel dinding, plafon, dan finishing ruangan.' },
] as const;

/** Proyek: linimasa tahapan pembangunan, tiap tahap menautkan video-videonya */
export function StagesTimeline() {
  return (
    <section className={`${section} bg-surface/60`}>
      <Container>
        <SectionHeading eyebrow="Tahapan Pembangunan" title="Dari pondasi sampai finishing" />
        <ol className="relative mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
          <span
            aria-hidden="true"
            className="absolute top-6 right-0 left-0 hidden h-px bg-line md:block"
          />
          {STAGES.map((s, i) => {
            const list = videos.filter((v) => v.tag === s.tag);
            return (
              <li key={s.tag} className="relative" data-reveal-block>
                <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-amber text-lg font-bold text-accent-fg ring-8 ring-surface">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg font-semibold">{s.tag}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
                <ul className="mt-4 space-y-1.5 text-sm">
                  {list.map((v) => (
                    <li key={v.src}>
                      <Link
                        href={`/proyek/#${keys.proyek(v.title)}`}
                        className="inline-flex items-center gap-2 text-amber hover:underline"
                      >
                        <Icon d="M8 5v14l11-7z" className="h-3 w-3" />
                        {v.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

/** Proyek: ajakan untuk proyek serupa */
export function SimilarProjectCta() {
  return (
    <section className="pb-8">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-ink p-8 text-white md:p-12">
          <Image
            src="/video/hero.webp"
            alt=""
            fill
            sizes="100vw"
            className="-z-10 object-cover opacity-30"
          />
          <h2 className="max-w-xl text-3xl font-bold tracking-tight md:text-4xl">
            Punya rencana proyek serupa?
          </h2>
          <p className="mt-3 max-w-xl leading-relaxed text-white/80">
            Kirim foto lokasi atau referensi desain Anda, kami bantu hitungkan kebutuhannya.
          </p>
          <a
            href={buildWhatsAppLink(
              `Halo ${site.name}, saya punya rencana proyek serupa dan ingin konsultasi.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#2b1d14] hover:bg-[#ece7e1]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Konsultasikan proyek saya
            <span className="sr-only"> (tab baru)</span>
          </a>
        </div>
      </Container>
    </section>
  );
}

/** Proyek: ajakan mengikuti Instagram, dengan cuplikan foto yang menautkan ke postingan asal */
export function InstagramSection() {
  const shots = [
    { src: '/video/site-inspection.webp', alt: 'Site inspection di Nusa Dua' },
    { src: '/images/interior/06.webp', alt: 'Panel marmer putih urat emas' },
    { src: '/video/pembesian.webp', alt: 'Pembesian dak' },
    { src: '/images/edukasi/komponen-tangga/01.webp', alt: 'Edukasi komponen tangga' },
    { src: '/video/pengecoran-sloof.webp', alt: 'Pengecoran sloof' },
    { src: '/images/edukasi/teknik-sipil/01.webp', alt: 'Edukasi apa itu teknik sipil' },
  ];
  return (
    <section className={`${section} bg-surface/60`}>
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Instagram</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Ikuti progres terbaru kami
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed text-muted">
              Update proyek, desain interior, dan edukasi konstruksi terbaru di Instagram
              @escape_constructi0n.
            </p>
          </div>
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
          >
            <InstagramIcon className="h-4 w-4" />
            Follow @escape_constructi0n
            <span className="sr-only"> (tab baru)</span>
          </a>
        </div>
        <ul className="mt-10 grid grid-cols-3 gap-2 md:grid-cols-6 md:gap-3">
          {shots.map((s) => (
            <li key={s.src}>
              <a
                href={igLink(s.src).href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-2xl bg-ink"
              >
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 768px) 16vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/0 text-white opacity-0 transition group-hover:bg-black/40 group-hover:opacity-100">
                  <InstagramIcon className="h-6 w-6" />
                </span>
                <span className="sr-only"> (Instagram, tab baru)</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* =================== KONTAK =================== */

/** Kontak: semua saluran kontak dalam kartu */
export function ChannelsSection() {
  const wa = site.whatsapp[0];
  const items: {
    label: string;
    value: string;
    href: string;
    d: string;
    ext?: boolean;
    note: ReactNode;
  }[] = [
    {
      label: 'WhatsApp',
      value: wa.label,
      href: buildWhatsAppLink(`Halo ${site.name}, saya ingin konsultasi.`),
      d: 'M4 20l1.5-4A8 8 0 1 1 8 18.5L4 20z',
      ext: true,
      note: 'Cara tercepat untuk konsultasi',
    },
    {
      label: 'Telepon',
      value: wa.label,
      href: `tel:+${wa.number}`,
      d: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
      note: 'Langsung bicara dengan tim',
    },
    {
      label: 'Email',
      value: site.email,
      href: `mailto:${site.email}`,
      d: 'M4 6h16v12H4zM4 7l8 6 8-6',
      note: 'Untuk kirim dokumen & gambar',
    },
    {
      label: 'Instagram',
      value: '@escape_constructi0n',
      href: site.social.instagram,
      d: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
      ext: true,
      note: 'Progres proyek terbaru',
    },
    {
      label: 'Threads',
      value: '@escape_constructi0n',
      href: site.social.threads,
      d: 'M12 21a9 9 0 1 1 9-9v1.5a2.5 2.5 0 0 1-5 0V12a4 4 0 1 0-1.5 3.1',
      ext: true,
      note: 'Tulisan & edukasi singkat',
    },
  ];
  return (
    <section className="pt-20 md:pt-28">
      <Container>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((c, i) => (
            <li key={c.label}>
              <a
                href={c.href}
                {...(c.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={`group flex h-full flex-col rounded-3xl p-5 transition-colors ${i === 0 ? 'bg-[#25D366] text-white' : 'border border-line bg-bg hover:border-amber'}`}
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full ${i === 0 ? 'bg-white/20' : 'bg-surface text-amber'}`}
                >
                  <Icon d={c.d} />
                </span>
                <span
                  className={`mt-4 text-xs font-semibold tracking-wide uppercase ${i === 0 ? 'text-white/80' : 'text-muted'}`}
                >
                  {c.label}
                </span>
                <span className="mt-1 font-semibold break-all">{c.value}</span>
                <span className={`mt-2 text-xs ${i === 0 ? 'text-white/85' : 'text-muted'}`}>
                  {c.note}
                </span>
                {c.ext && <span className="sr-only"> (tab baru)</span>}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

const PREP = [
  ['Lokasi & ukuran lahan', 'Alamat atau titik Google Maps, serta perkiraan luas tanah.'],
  ['Kebutuhan ruang', 'Jumlah kamar, lantai, atau fungsi bangunan (rumah, kost, kafe, kantor).'],
  ['Kisaran anggaran', 'Perkiraan budget membantu kami menyusun pilihan yang realistis.'],
  ['Referensi desain', 'Foto atau gambar gaya bangunan/interior yang Anda sukai.'],
  ['Foto kondisi saat ini', 'Khusus renovasi: foto bagian bangunan yang ingin diperbaiki.'],
  ['Dokumen lahan', 'Sertifikat dan PBG/IMB bila sudah ada (tidak wajib di awal).'],
] as const;

/** Kontak: hal yang sebaiknya disiapkan sebelum konsultasi */
export function PrepSection() {
  return (
    <section className={section}>
      <Container className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:gap-16">
        <div>
          <Eyebrow>Sebelum Konsultasi</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Siapkan ini agar konsultasi lebih cepat
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            Tidak harus lengkap. Kirim saja yang sudah ada, sisanya kita lengkapi bersama.
          </p>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2">
          {PREP.map(([t, x], i) => (
            <li key={t} className="rounded-3xl border border-line p-5" data-reveal-block>
              <span className="font-serif text-2xl text-amber">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-2 font-semibold">{t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{x}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
