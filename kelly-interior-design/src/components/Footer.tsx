import Link from 'next/link';
import { getCategories } from '@/data/products';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';
import { InstagramIcon, ThreadsIcon, WhatsAppIcon } from './icons';
import { navLinks } from './nav-links';

// Ikon garis kecil untuk daftar Menu & Kategori
const ICON: Record<string, string> = {
  Beranda: 'M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6',
  Tentang: 'M12 11v6M12 7.5v.5M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
  Layanan: 'M4 7h16M4 12h16M4 17h10',
  Portofolio: 'M4 5h16v14H4zM4 15l5-5 4 4 3-3 4 4',
  'Cara Kerja': 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  Kontak: 'M4 6h16v12H4zM4 7l8 6 8-6',
  'kitchen-set': 'M4 4h16v16H4zM4 10h16M10 10v10M7 7h.01M16 15v2',
  'kamar-set': 'M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 15h18M6 10V7h12v3',
  'kamar-anak': 'M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2 8 12.7 4 8.8 9.5 8z',
  wardrobe: 'M5 3h14v18H5zM12 3v18M10 11v2M14 11v2',
  'backdrop-tv': 'M3 5h18v11H3zM8 20h8M12 16v4',
  wallpanel: 'M4 4h16v16H4zM9 4v16M14 4v16',
  lainnya: 'M4 9h16v3H4zM6 12v8M18 12v8',
};

function Ic({ d }: { d?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4 shrink-0 text-accent"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d ?? ICON.Layanan} />
    </svg>
  );
}

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M14 3v11a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.6 2.4 4.4 5 4.6" />
    </svg>
  );
}

function PinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M3 6h18v12H3zM3 7l9 6 9-6" strokeLinejoin="round" />
    </svg>
  );
}

const socials = [
  { label: 'WhatsApp', href: buildWhatsAppLink(generalMessage), Icon: WhatsAppIcon },
  { label: 'Instagram', href: siteConfig.instagram, Icon: InstagramIcon },
  { label: 'Threads', href: siteConfig.threads, Icon: ThreadsIcon },
  { label: 'TikTok', href: siteConfig.tiktok, Icon: TikTokIcon },
  { label: 'Lokasi workshop di Google Maps', href: siteConfig.mapsUrl, Icon: PinIcon },
  { label: 'Email', href: `mailto:${siteConfig.email}`, Icon: MailIcon },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="leading-none">
              <span className="block font-serif text-xl tracking-wide">Kelly Interior</span>
              <span className="mt-1 block text-[10px] tracking-[0.35em] text-muted uppercase">
                Design
              </span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">{siteConfig.description}</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...external}
                  aria-label={`${label} ${siteConfig.name} (tab baru)`}
                  className="grid size-10 place-items-center rounded-full border border-line text-foreground/80 transition-all hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-background"
                >
                  <Icon className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-serif text-xl">Menu</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-accent-strong"
                >
                  <Ic d={ICON[l.label]} />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-serif text-xl">Kategori</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {getCategories().map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/?kategori=${c.slug}#portofolio`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-accent-strong"
                >
                  <Ic d={ICON[c.slug]} />
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-serif text-xl">Hubungi Kami</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li>
              <a
                href={buildWhatsAppLink(generalMessage)}
                {...external}
                className="inline-flex items-center gap-2.5 hover:text-accent-strong"
              >
                <WhatsAppIcon className="size-4 text-accent" />
                {siteConfig.waDisplay}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.instagram}
                {...external}
                className="inline-flex items-center gap-2.5 hover:text-accent-strong"
              >
                <InstagramIcon className="size-4 text-accent" />
                {siteConfig.instagramHandle}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2.5 break-all hover:text-accent-strong"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-4 shrink-0 text-accent"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M3 6h18v12H3zM3 7l9 6 9-6" strokeLinejoin="round" />
                </svg>
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.tiktok}
                {...external}
                className="inline-flex items-center gap-2.5 hover:text-accent-strong"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-4 text-accent"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M14 3v11a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.6 2.4 4.4 5 4.6" />
                </svg>
                TikTok @kelly_interior_design
              </a>
            </li>
            <li className="inline-flex items-center gap-2.5">
              <svg
                viewBox="0 0 24 24"
                className="size-4 text-accent"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              {siteConfig.address}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-7xl px-4 py-6 text-xs text-muted sm:px-6">
          © {new Date().getFullYear()} {siteConfig.name}. Semua pemesanan dilayani melalui WhatsApp.
        </p>
      </div>
    </footer>
  );
}
