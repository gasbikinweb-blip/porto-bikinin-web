import { InstagramIcon } from './icons';
import { igLink } from '@/data/share';

/** Tombol ke postingan Instagram asal (atau profil bila postingannya tidak diketahui) */
export function InstagramLink({ src, className = '' }: { src: string; className?: string }) {
  const ig = igLink(src);
  return (
    <a
      href={ig.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center justify-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium transition-colors hover:border-[#d62976] hover:text-[#d62976] ${className}`}
    >
      <InstagramIcon className="h-4 w-4" />
      {ig.post ? 'Lihat postingan di Instagram' : 'Kunjungi Instagram kami'}
      <span className="sr-only"> (tab baru)</span>
    </a>
  );
}
