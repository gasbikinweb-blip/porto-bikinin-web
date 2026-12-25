import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { InstagramIcon, MailIcon } from '@/components/icons';
import { SectionHeading } from '@/components/SectionHeading';
import { SurveyComposer } from '@/components/SurveyComposer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { siteConfig } from '@/lib/config';
import { metaHalaman } from '@/lib/meta';

export const metadata = metaHalaman(
  'Cara Pesan & Kontak',
  'Cara pesan kusen, pintu, dan jendela jati di UD Karunia Jati Boyolali: kirim ukuran lewat WhatsApp, sepakati detail, lalu diproduksi dan dikirim.',
  '/pesan/',
);

const langkah = [
  {
    judul: 'Kirim ukuran atau foto',
    isi: 'Ukuran lubang pintu, tebal tembok, dan foto contoh kalau ada. Gambar dari halaman Beranda juga boleh.',
  },
  {
    judul: 'Sepakati detail',
    isi: 'Model, ukuran, warna, harga, lama pengerjaan, dan ongkos kirim kami tulis di chat sebelum mulai.',
  },
  {
    judul: 'Produksi dan kirim',
    isi: 'Dikerjakan di workshop kami di Boyolali, lalu dikirim ke alamat Anda.',
  },
];

const tanya = [
  {
    q: 'Apakah ukuran dan desain bisa custom?',
    a: 'Bisa. Kusen, pintu, dan jendela dibuat per pesanan. Kirim foto referensi atau gambar kerja lewat WhatsApp.',
  },
  {
    q: 'Bagaimana mengukur lubang pintu?',
    a: 'Ukur lebar di atas, tengah, dan bawah, lalu tinggi di kiri dan kanan. Catat angka terkecil, dan jangan lupa tebal temboknya.',
  },
  {
    q: 'Apakah bisa kirim ke luar kota?',
    a: 'Bisa, ke seluruh Indonesia dari Boyolali. Ongkos kirim dihitung dari kota tujuan.',
  },
  {
    q: 'Pakai kayu apa?',
    a: 'Kayu jati asli perhutani. Ukuran kusen yang biasa kami kerjakan 6x12, 6x15, dan 8x15 cm, atau sesuai permintaan.',
  },
  {
    q: 'Berapa harganya?',
    a: 'Tergantung ukuran, model, dan jumlah. Kirim ukurannya lewat WhatsApp, kami buatkan penawarannya.',
  },
  {
    q: 'Berapa lama pengerjaannya?',
    a: 'Tergantung model dan jumlah pesanan. Perkiraannya kami sampaikan sebelum Anda setuju.',
  },
];

const tautan =
  'inline-flex min-h-12 min-w-0 items-center gap-2.5 rounded-md border border-line px-5 font-semibold break-all transition hover:border-foreground max-[259px]:px-3';

export default function PesanPage() {
  return (
    <>
      <section
        aria-labelledby="judul-pesan"
        className="wrap pt-[clamp(2rem,5vw,4rem)] pb-[clamp(3rem,7vw,6rem)]"
      >
        <SectionHeading
          as="h1"
          id="judul-pesan"
          title="Cukup kirim ukuran"
          description="Pemesanan lewat WhatsApp, langsung dengan workshop."
        />
        <ol className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-3 lg:gap-12">
          {langkah.map((l, i) => (
            <li key={l.judul} className="reveal">
              <span className="grid size-11 place-items-center rounded-[3px] bg-meteran font-serif text-xl font-bold text-[#211c17]">
                {i + 1}
              </span>
              <h2 className="mt-4 font-serif text-[1.35rem] leading-snug font-semibold [overflow-wrap:anywhere]">
                {l.judul}
              </h2>
              <p className="mt-2 max-w-[44ch] leading-relaxed text-muted">{l.isi}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="susun"
        aria-labelledby="judul-susun"
        className="scroll-mt-20 bg-surface py-[clamp(3rem,7vw,6rem)]"
      >
        <div className="wrap">
          <SectionHeading
            id="judul-susun"
            title="Susun pesan Anda"
            description="Isi yang Anda tahu saja. Pesannya tersusun otomatis dan baru terkirim setelah Anda menekan kirim di WhatsApp."
          />
          <SurveyComposer />
        </div>
      </section>

      <section
        aria-labelledby="judul-tanya"
        className="wrap grid gap-8 py-[clamp(3rem,7vw,6rem)] [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14"
      >
        <SectionHeading id="judul-tanya" title="Yang sering ditanyakan" />
        <div className="border-t border-line">
          {tanya.map((t, i) => (
            <details key={t.q} open={i === 0} className="group border-b border-line">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-[1.1rem] leading-snug font-semibold [&::-webkit-details-marker]:hidden">
                {t.q}
                <FontAwesomeIcon
                  icon={faPlus}
                  className="size-4 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-[66ch] pb-5 leading-relaxed text-muted">{t.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section
        id="kontak"
        aria-labelledby="judul-kontak"
        className="scroll-mt-20 bg-surface py-[clamp(3rem,7vw,6rem)]"
      >
        <div className="wrap grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div className="min-w-0">
            <SectionHeading
              id="judul-kontak"
              title="Workshop di Boyolali"
              description={siteConfig.address}
            />
            <div className="mt-6 flex flex-wrap gap-2.5">
              <WhatsAppButton>{siteConfig.waDisplay}</WhatsAppButton>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={tautan}
              >
                <InstagramIcon className="size-4.5 shrink-0" />
                {siteConfig.instagramHandle}
                <span className="sr-only"> (tab baru)</span>
              </a>
              <a href={`mailto:${siteConfig.email}`} className={tautan}>
                <MailIcon className="size-4.5 shrink-0" />
                {siteConfig.email}
              </a>
            </div>
          </div>
          <div className="min-w-0">
            <iframe
              src={siteConfig.mapsEmbed}
              title="Peta lokasi workshop UD Karunia Jati di Ngemplak, Boyolali"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="block h-[clamp(18rem,45vw,30rem)] w-full rounded-md border border-line bg-surface-2"
            />
            <a
              href={siteConfig.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-11 items-center font-semibold text-accent-strong underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
            >
              Buka di Google Maps
              <span className="sr-only"> (tab baru)</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
