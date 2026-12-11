import Image from 'next/image';
import { InstagramIcon, ThreadsIcon, WhatsAppIcon } from './icons';
import { categories, navLinks, products, site } from '@/data/nvlw';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

const col = 'text-xs font-semibold tracking-[0.18em] text-[#f1ebe1]/50 uppercase';
const link = 'inline-flex min-h-10 items-center text-sm text-[#f1ebe1]/80 transition-colors hover:text-[#e3b448]';

export function Footer() {
  const cats = categories.filter((c) => c.id !== 'semua' && products.some((p) => p.category === c.id));
  return (
    <footer className="overflow-hidden bg-ink text-[#f1ebe1]">
      <div className="wrap grid gap-10 pt-16 pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr] lg:gap-12">
        <div>
          <Image src="/brand/logo.png" alt="NV Living Wood, custom furniture" width={700} height={432} className="h-auto w-44 sm:w-52" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#f1ebe1]/65">
            {site.tagline} dari Troso, Jepara. Kursi, sofa, set meja makan, coffee table, dan buffet.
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
                  className="grid size-11 place-items-center rounded-full border border-[#f1ebe1]/15 text-[#f1ebe1]/80 transition hover:border-[#e3b448] hover:bg-[#e3b448] hover:text-[#0b2931]"
                >
                  <Icon className="size-[18px]" />
                  <span className="sr-only">{label} (tab baru)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Kategori">
          <p className={col}>Kategori</p>
          <ul className="mt-4">
            {cats.map((c) => (
              <li key={c.id}>
                <a href="#koleksi" className={link}>
                  {c.label}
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
          <address className="mt-4 text-sm text-[#f1ebe1]/80 not-italic">
            {[
              [siteConfig.waNumber, siteConfig.waDisplay],
              [siteConfig.waNumber2, siteConfig.waDisplay2],
            ].map(([n, d]) => (
              <a key={n} href={buildWhatsAppLink(generalMessage, n)} target="_blank" rel="noopener noreferrer" className={`${link} flex`}>
                WA {d}
                <span className="sr-only"> (tab baru)</span>
              </a>
            ))}
            <a href={`mailto:${site.email}`} className={`${link} flex break-all`}>
              {site.email}
            </a>
            <p className="mt-2 leading-relaxed">Showroom: {site.showroom}</p>
          </address>
        </div>
      </div>

      {/* Wordmark raksasa */}
      <div className="wrap" aria-hidden="true">
        <p className="font-display text-[clamp(2.6rem,11.5vw,16rem)] leading-[0.85] font-medium tracking-[-0.03em] whitespace-nowrap text-[#f1ebe1]/[0.06]">
          NV Living Wood
        </p>
      </div>

      <div className="wrap flex flex-col gap-3 border-t border-[#f1ebe1]/10 py-6 text-xs text-[#f1ebe1]/50 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} NV Living Wood. Foto & video dari Instagram @nvlivingwood.</p>
        <a href="#beranda" className="inline-flex min-h-10 items-center gap-2 text-[#f1ebe1]/70 hover:text-[#f1ebe1]">
          Kembali ke atas <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
