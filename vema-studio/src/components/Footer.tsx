import { InstagramIcon, PinIcon, ThreadsIcon, WhatsAppIcon } from './icons';
import { Logo } from './Logo';
import { categories, navLinks, site } from '@/data/vema';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

const head = 'font-display text-[1.3rem] font-bold tracking-tight text-white';
const link = 'inline-flex min-h-9 items-center text-[0.95rem] text-white/75 transition-colors hover:text-[#ff8a3d]';

export function Footer() {
  const contacts = [
    { href: buildWhatsAppLink(generalMessage), label: siteConfig.waDisplay, Icon: WhatsAppIcon },
    { href: site.instagram, label: '@vema.studio', Icon: InstagramIcon },
    { href: site.threads, label: 'Threads @vema.studio', Icon: ThreadsIcon },
    { href: 'https://www.google.com/maps/search/?api=1&query=Malang%2C%20Jawa%20Timur', label: site.city, Icon: PinIcon },
  ];

  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <div className="wrap grid gap-x-10 gap-y-12 pt-16 pb-14 sm:grid-cols-2 lg:grid-cols-4 lg:pt-20">
        <div>
          <Logo badge className="h-14" />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-white/75">
            Vema Studio: jasa arsitek & desain interior di Malang. Rumah, interior, kitchen set, kantor, kampus, sekolah, cafe, dan toko.
            Konsultasi via WhatsApp.
          </p>
          <ul className="mt-7 flex flex-wrap gap-3" aria-label="Media sosial">
            {[
              { href: buildWhatsAppLink(generalMessage), label: 'WhatsApp', Icon: WhatsAppIcon },
              { href: site.instagram, label: 'Instagram', Icon: InstagramIcon },
              { href: site.threads, label: 'Threads', Icon: ThreadsIcon },
            ].map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid size-12 place-items-center rounded-full border border-white/20 text-white/85 transition hover:border-[#ff6600] hover:bg-[#ff6600] hover:text-[#1d1c1a]"
                >
                  <Icon className="size-5" />
                  <span className="sr-only">{label} (tab baru)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Menu footer">
          <p className={head}>Menu</p>
          <ul className="mt-5">
            <li>
              <a href="#beranda" className={link}>
                Beranda
              </a>
            </li>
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

        <nav aria-label="Kategori karya">
          <p className={head}>Kategori</p>
          <ul className="mt-5">
            {categories.slice(1).map((c) => (
              <li key={c.id}>
                <a href="#karya" className={link}>
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={head}>Hubungi Kami</p>
          <ul className="mt-5 space-y-1">
            {contacts.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-9 items-start gap-3 py-1.5 text-[0.95rem] leading-snug text-white/80 transition-colors hover:text-[#ff8a3d]"
                >
                  <Icon className="mt-0.5 size-[18px] shrink-0 text-[#ff6600]" />
                  <span className="min-w-0 break-words">{label}</span>
                  <span className="sr-only"> (tab baru)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Vema Studio. Semua konsultasi dilayani melalui WhatsApp.</p>
          <a href="#beranda" className="inline-flex min-h-10 items-center gap-2 hover:text-white">
            Kembali ke atas <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
