import { InstagramIcon, ThreadsIcon, WhatsAppIcon } from './icons';
import { Logo } from './Logo';
import { categories, navLinks, services, site } from '@/data/vema';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

const col = 'text-xs font-semibold tracking-[0.16em] text-white/50 uppercase';
const link = 'inline-flex min-h-10 items-center text-sm text-white/80 transition-colors hover:text-[#ff8a3d]';

export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink text-white">
      <div className="wrap grid gap-10 pt-16 pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:gap-12">
        <div>
          <Logo badge className="h-14" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">
            {site.tagline} di {site.city}. Rumah, interior, kitchen set, kantor, kampus, sekolah, cafe, dan toko.
          </p>
          <ul className="mt-6 flex gap-2" aria-label="Media sosial">
            {[
              { href: site.instagram, label: 'Instagram', Icon: InstagramIcon },
              { href: site.threads, label: 'Threads', Icon: ThreadsIcon },
              { href: buildWhatsAppLink(generalMessage), label: 'WhatsApp', Icon: WhatsAppIcon },
            ].map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid size-11 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-[#ff6600] hover:bg-[#ff6600] hover:text-[#1d1c1a]"
                >
                  <Icon className="size-[18px]" />
                  <span className="sr-only">{label} (tab baru)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Layanan">
          <p className={col}>Layanan</p>
          <ul className="mt-4">
            {services.map((s) => (
              <li key={s.id}>
                <a href="#layanan" className={link}>
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Menu footer">
          <p className={col}>Jelajahi</p>
          <ul className="mt-4">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={link}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#faq" className={link}>
                FAQ
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <p className={col}>Hubungi</p>
          <address className="mt-4 space-y-1 text-sm text-white/80 not-italic">
            <a href={buildWhatsAppLink(generalMessage)} target="_blank" rel="noopener noreferrer" className={link}>
              WA {siteConfig.waDisplay}
              <span className="sr-only"> (tab baru)</span>
            </a>
            <p>{site.city}</p>
          </address>
          <p className={`${col} mt-6`}>Kategori karya</p>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {categories.slice(1).map((c) => (
              <li key={c.id}>
                <a href="#karya" className="inline-flex min-h-8 items-center rounded-full bg-white/8 px-3 text-xs text-white/75 hover:bg-white/15">
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Logo raksasa */}
      <div className="wrap" aria-hidden="true">
        <span className="logo-mask block aspect-[551/210] w-full text-white/[0.07]" />
      </div>

      <div className="wrap flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Vema Studio. Semua desain milik Vema Studio.</p>
        <a href="#beranda" className="inline-flex min-h-10 items-center gap-2 text-white/70 hover:text-white">
          Kembali ke atas <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
