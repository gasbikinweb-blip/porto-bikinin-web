'use client';

// Browser hanya mengizinkan video otomatis tanpa suara, jadi suaranya dinyalakan pengunjung lewat tombol ini.
import { useState } from 'react';

export function SuaraVideo({ video }: { video: string }) {
  const [nyala, setNyala] = useState(false);
  const ganti = () => {
    const el = document.getElementById(video);
    if (!(el instanceof HTMLVideoElement)) return;
    el.muted = nyala;
    if (!nyala) void el.play().catch(() => {});
    setNyala(!nyala);
  };
  return (
    <button
      type="button"
      onClick={ganti}
      aria-pressed={nyala}
      aria-label="Suara video"
      className="absolute bottom-4 left-4 z-10 grid size-12 place-items-center rounded-full border border-foreground/40 bg-black/45 text-foreground transition-colors hover:border-accent hover:text-accent-strong motion-reduce:hidden sm:bottom-6 sm:left-6"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-5"
      >
        <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z" />
        <path d={nyala ? 'M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11' : 'm16 9.5 5 5m0-5-5 5'} />
      </svg>
    </button>
  );
}
