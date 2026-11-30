'use client';

import { useEffect, useState } from 'react';

// Kutipan/tagline yang bergantian di hero. Sumber: caption Instagram & Threads Escape Construction.
const QUOTES = [
  {
    title: ['Plan Right,', 'Build with Confidence.'],
    text: 'Your trusted partner for construction planning, architectural design, and building execution. We turn your vision into reality through thoughtful planning, transparent budgeting, and quality construction.',
  },
  {
    title: ['Membangun Ruang', '& Harapan.'],
    text: 'Membangun bukan sekadar mendirikan bangunan, tetapi mewujudkan ruang dan harapan melalui perencanaan yang tepat, pelaksanaan yang berkualitas, serta komitmen terhadap kepercayaan.',
  },
  {
    title: ['Plan Right.', 'Rencana Tepat.'],
    text: 'Perencanaan yang tepat adalah fondasi dari setiap pembangunan: proses konstruksi menjadi lebih terarah, efisien, dan terukur.',
  },
  {
    title: ['Build with', 'Confidence.'],
    text: 'Membangun dengan keyakinan melalui transparansi biaya, kualitas pekerjaan, tanggung jawab, dan komitmen terhadap setiap proyek.',
  },
] as const;

const INTERVAL = 5500;

/** Judul + paragraf hero yang berganti setiap beberapa detik dengan efek pudar */
export function HeroRotator() {
  const [i, setI] = useState(0);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let swap: ReturnType<typeof setTimeout>;
    const id = setInterval(() => {
      setVisible(false);
      swap = setTimeout(() => {
        setI((n) => (n + 1) % QUOTES.length);
        setVisible(true);
      }, 450);
    }, INTERVAL);
    return () => {
      clearInterval(id);
      clearTimeout(swap);
    };
  }, [paused]);

  const q = QUOTES[i]!;
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div
        className={`transition-all duration-500 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}
        aria-live="polite"
      >
        <h1 className="mt-5 min-h-[2.2em] text-[2.4rem] leading-[1.08] font-bold tracking-tight sm:text-6xl lg:text-[4.2rem]">
          {q.title[0]}
          <br />
          <em className="underline decoration-white/50 decoration-2 underline-offset-[0.18em]">
            {q.title[1]}
          </em>
        </h1>
        <p className="mt-5 min-h-[7.5rem] max-w-xl leading-relaxed text-white/85 sm:min-h-[5.25rem]">
          {q.text}
        </p>
      </div>
      {/* Penanda kutipan; bisa diklik untuk berpindah */}
      <div className="mt-4 flex gap-2">
        {QUOTES.map((x, n) => (
          <button
            key={x.title[0]}
            type="button"
            onClick={() => {
              setI(n);
              setVisible(true);
            }}
            aria-current={n === i}
            className="h-1.5 w-6 rounded-full bg-white/35 transition-all hover:bg-white/70 aria-[current=true]:w-10 aria-[current=true]:bg-white"
          >
            <span className="sr-only">Tampilkan kutipan {n + 1}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
