import Image from 'next/image';
import { InstagramIcon, PinIcon, ThreadsIcon, WhatsAppIcon } from './icons';
import { categories, navLinks, products, site } from '@/data/nvlw';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

const head = 'font-display text-[1.35rem] font-medium text-[#f1ebe1]';
const link = 'inline-flex min-h-9 items-center text-[0.95rem] text-[#f1ebe1]/75 transition-colors hover:text-[#e3b448]';

const MailIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 6.5 8.5 6 8.5-6" />
  </svg>
);

export function Footer() {
  const cats = categories.filter((c) => c.id !== 'semua' && products.some((p) => p.category === c.id));
  const contacts = [
    { href: buildWhatsAppLink(generalMessage), label: siteConfig.waDisplay, Icon: WhatsAppIcon, ext: true },
    { href: buildWhatsAppLink(generalMessage, siteConfig.waNumber2), label: siteConfig.waDisplay2, Icon: WhatsAppIcon, ext: true },
    { href: site.instagram, label: '@nvlivingwood', Icon: InstagramIcon, ext: true },
    { href: `mailto:${site.email}`, label: site.email, Icon: MailIcon, ext: false },
    { href: site.maps, label: `Showroom: ${site.showroom}, Jawa Tengah`, Icon: PinIcon, ext: true },
  ];

  return (
    <footer className="border-t border-[#f1ebe1]/10 bg-ink text-[#f1ebe1]">
      <div className="wrap grid gap-x-10 gap-y-12 pt-16 pb-14 sm:grid-cols-2 lg:grid-cols-4 lg:pt-20">
        <div>
          <Image src="/brand/logo.png" alt="NV Living Wood, custom furniture" width={700} height={432} className="h-auto w-36 sm:w-40" />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-[#f1ebe1]/75">
            NV Living Wood: custom furniture kayu jati dari Troso, Jepara. Kursi, sofa, set meja makan, coffee table, dan buffet. Bisa custom ukuran,
            finishing, dan kain, pesan via WhatsApp.
          </p>
          <ul className="mt-7 flex flex-wrap gap-3" aria-label="Media sosial">
            {[
              { href: buildWhatsAppLink(generalMessage), label: 'WhatsApp', Icon: WhatsAppIcon },
              { href: site.instagram, label: 'Instagram', Icon: InstagramIcon },
              { href: site.threads, label: 'Threads', Icon: ThreadsIcon },
              { href: `mailto:${site.email}`, label: 'Email', Icon: MailIcon },
            ].map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="grid size-12 place-items-center rounded-full border border-[#f1ebe1]/20 text-[#f1ebe1]/85 transition hover:border-[#e3b448] hover:bg-[#e3b448] hover:text-[#0b2931]"
                >
                  <Icon className="size-5" />
                  <span className="sr-only">{label}</span>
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

        <nav aria-label="Kategori">
          <p className={head}>Kategori</p>
          <ul className="mt-5">
            {cats.map((c) => (
              <li key={c.id}>
                <a href="#koleksi" className={link}>
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={head}>Hubungi Kami</p>
          <ul className="mt-5 space-y-1">
            {contacts.map(({ href, label, Icon, ext }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex min-h-9 items-start gap-3 py-1.5 text-[0.95rem] leading-snug text-[#f1ebe1]/80 transition-colors hover:text-[#e3b448]"
                >
                  <Icon className="mt-0.5 size-[18px] shrink-0 text-[#e3b448]" />
                  <span className="min-w-0 break-words">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[#f1ebe1]/10">
        <div className="wrap flex flex-col gap-2 py-6 text-sm text-[#f1ebe1]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NV Living Wood. Semua pemesanan dilayani melalui WhatsApp.</p>
          <a href="#beranda" className="inline-flex min-h-10 items-center gap-2 hover:text-[#f1ebe1]">
            Kembali ke atas <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
