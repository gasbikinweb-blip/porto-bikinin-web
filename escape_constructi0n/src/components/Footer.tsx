'use client';

import Image from 'next/image';
import Link from 'next/link';
import { SocialIcons } from './icons';
import { Logo } from './Logo';
import { navItems } from './nav';
import { Container, Eyebrow } from './ui';
import { ExternalLink, WhatsAppButton } from './WhatsApp';
import { serviceNames } from '@/data/content';
import { site } from '@/data/site';
import { useLang } from '@/i18n/client';
import { buildWhatsAppLink } from '@/lib/config';

export const socialLinks = [
  { href: site.social.instagram, label: 'Instagram' },
  { href: site.social.threads, label: 'Threads' },
];

// Ikon garis sederhana (stroke) untuk daftar di footer
const ICON: Record<string, string> = {
  Beranda: 'M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6',
  Layanan: 'M4 7h16M4 12h16M4 17h10',
  Tentang: 'M12 11v6M12 7.5v.5M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
  Proyek: 'M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6',
  Interior: 'M4 14v5M20 14v5M4 14h16M6 14v-3a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3',
  Edukasi: 'M3 8l9-4 9 4-9 4-9-4zM7 10v5c0 1.5 2.5 3 5 3s5-1.5 5-3v-5',
  'Cara Kerja': 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  Kontak: 'M4 6h16v12H4zM4 7l8 6 8-6',
  'Perencanaan Bangunan': 'M3 21h18M6 21V9l6-5 6 5v12',
  'Desain & Gambar Kerja': 'M4 20l4-1 11-11-3-3L5 16l-1 4zM14 6l3 3',
  'RAB & Estimasi Biaya': 'M7 3h10v18H7zM10 7h4M10 11h4M10 15h2',
  'Pelaksanaan Konstruksi': 'M4 20h16M6 20v-6h4v6M14 20V8h4v12M3 10l7-6 7 6',
  'Pengawasan Proyek':
    'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  'Renovasi Bangunan': 'M14 6l4 4M3 21l3-1 12-12-2-2L4 18l-1 3zM16 3l5 5',
  WhatsApp: 'M4 20l1.5-4A8 8 0 1 1 8 18.5L4 20z',
  Email: 'M4 6h16v12H4zM4 7l8 6 8-6',
  Instagram:
    'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01',
  Threads: 'M12 21a9 9 0 1 1 9-9v1.5a2.5 2.5 0 0 1-5 0V12a4 4 0 1 0-1.5 3.1',
  Area: 'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
};

function Ic({ name }: { name: string }) {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors group-hover:bg-white group-hover:text-[#2b1d14]">
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        aria-hidden="true"
      >
        <path d={ICON[name] ?? ICON.Layanan} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

const colTitle = 'text-xs tracking-[0.2em] text-white/50 uppercase';
const colLink = 'group flex items-center gap-3 text-white/80 hover:text-white';

export function Footer() {
  const { lang, t } = useLang();
  const ctaImage = {
    thumb: '/images/interior/01.webp',
    alt: 'Desain interior dapur oleh Escape Construction',
  };
  return (
    <footer className="mt-24 md:mt-32">
      {/* Ajakan konsultasi: foto | teks (tampil di semua halaman) */}
      <Container>
        <div className="grid overflow-hidden rounded-md bg-surface md:grid-cols-2">
          {ctaImage && (
            <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[360px]">
              <Image
                src={ctaImage.thumb}
                alt={ctaImage.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          )}
          <div className="flex flex-col justify-center p-8 md:p-14">
            <Eyebrow>{t.footer.ctaEyebrow}</Eyebrow>
            <h2 className="mt-4 font-serif text-4xl leading-[1.1] md:text-5xl">
              {t.footer.ctaTitle}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">{t.footer.ctaText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <WhatsAppButton lang={lang} message={t.defaultWa}>
                {t.footer.startConsult}
              </WhatsAppButton>
              <WhatsAppButton lang={lang} variant="outline" message={t.quoteWa}>
                {t.footer.requestQuote}
              </WhatsAppButton>
            </div>
          </div>
        </div>
      </Container>

      {/* Siluet deretan atap rumah sebagai batas atas footer (dekoratif) */}
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        className="-mb-px mt-24 block h-16 w-full text-ink md:h-28"
      >
        <path
          fill="currentColor"
          d="M0 140 L0 118 L0 118 L0 82 L44.5 53 L89 82 L89 118 L89 118 L91 118 L91 118 L91 58 L173 58 L173 118 L173 118 L174 118 L174 118 L174 64 L271 64 L271 118 L271 118 L284 118 L284 118 L284 77 L362 47 L362 118 L362 118 L364 118 L364 118 L364 48 L488 48 L488 118 L488 118 L491 118 L491 118 L491 90 L566.0 61 L641 90 L641 118 L641 118 L659 118 L659 118 L659 71 L719.0 36 L779 71 L779 118 L779 118 L780 118 L780 118 L780 61 L867 61 L867 118 L867 118 L871 118 L871 118 L871 74 L956 74 L956 118 L956 118 L973 118 L973 118 L973 73 L1019.5 39 L1038.1 52.6 L1038.1 34.6 L1050.1 34.6 L1050.1 61.4 L1066 73 L1066 118 L1066 118 L1077 118 L1077 118 L1077 92 L1147.0 62 L1217 92 L1217 118 L1217 118 L1235 118 L1235 118 L1235 76 L1309.5 33 L1384 76 L1384 118 L1384 118 L1401 118 L1401 118 L1401 84 L1440 54 L1440 118 L1440 118 L1440 140 Z"
        />
      </svg>
      <div className="overflow-hidden bg-ink text-white">
        <div className="mx-auto grid max-w-screen-xl gap-10 px-5 py-14 text-sm sm:grid-cols-2 md:px-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <Logo className="h-14 w-[8.7rem]" />
              <span className="sr-only">{site.name}</span>
            </div>
            <p className="mt-5 max-w-sm leading-relaxed text-white/70">
              {t.footer.about(site.cityL[lang])}
            </p>
            <p className="mt-4 text-white/50">{site.hashtags.join(' ')}</p>
            <SocialIcons lang={lang} className="mt-6" />
          </div>
          <div>
            <h2 className={colTitle}>{t.footer.menu}</h2>
            <ul className="mt-5 space-y-3">
              {navItems().map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={colLink}>
                    <Ic name={n.label} />
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={colTitle}>{t.footer.services}</h2>
            <ul className="mt-5 space-y-3">
              {serviceNames.map((s) => (
                <li key={s}>
                  <Link href="/layanan/" className={colLink}>
                    <Ic name={s} />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={colTitle}>{t.footer.contact}</h2>
            <ul className="mt-5 space-y-3">
              {site.whatsapp.map((w) => (
                <li key={w.number}>
                  <ExternalLink
                    lang={lang}
                    href={buildWhatsAppLink('', w.number)}
                    className={colLink}
                  >
                    <Ic name="WhatsApp" />
                    {w.label}
                  </ExternalLink>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.email}`} className={colLink}>
                  <Ic name="Email" />
                  <span className="min-w-0 break-all">{site.email}</span>
                </a>
              </li>
              {socialLinks.map((s) => (
                <li key={s.href}>
                  <ExternalLink lang={lang} href={s.href} className={colLink}>
                    <Ic name={s.label} />
                    {s.label}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mx-auto max-w-screen-xl border-t border-white/10 px-5 py-6 text-xs text-white/50 md:px-10">
          © {new Date().getFullYear()} {site.name}. {t.footer.rights(site.name)}
        </p>
      </div>
    </footer>
  );
}
