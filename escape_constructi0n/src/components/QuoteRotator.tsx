'use client';

import { useEffect, useState } from 'react';

// Filosofi branding Escape Construction (teks resmi dari klien)
const QUOTES = [
  {
    head: 'Plan Right.',
    text: 'Perencanaan yang tepat adalah fondasi dari setiap pembangunan. Ketelitian dalam merencanakan membantu menciptakan proses konstruksi yang lebih terarah, efisien, dan terukur.',
  },
  {
    head: 'Build with Confidence.',
    text: 'Membangun dengan keyakinan berarti memberikan kepercayaan melalui transparansi, kualitas pekerjaan, tanggung jawab, dan komitmen terhadap setiap proyek.',
  },
  {
    head: 'Berawal dari Perencanaan.',
    text: 'Karena setiap bangunan yang berkualitas berawal dari perencanaan yang tepat.',
  },
  {
    head: 'Kepercayaan adalah Fondasi.',
    text: 'Kami tidak hanya berfokus pada hasil akhir bangunan, tetapi juga pada proses pembangunan yang terukur, bertanggung jawab, dan memberi rasa tenang bagi setiap klien.',
  },
] as const;

/** Kutipan filosofi yang berganti setiap beberapa detik (berhenti saat disorot kursor) */
export function QuoteRotator() {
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
    }, 6000);
    return () => {
      clearInterval(id);
      clearTimeout(swap);
    };
  }, [paused]);

  const q = QUOTES[i]!;
  return (
    <div
      className="mx-auto max-w-3xl text-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span
        aria-hidden="true"
        className="block font-serif text-7xl leading-none text-white/30 md:text-8xl"
      >
        &ldquo;
      </span>
      <div
        aria-live="polite"
        className={`min-h-[15rem] transition-all duration-500 sm:min-h-[12rem] ${visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}
      >
        <h2 className="-mt-2 text-4xl font-bold tracking-tight md:text-6xl">{q.head}</h2>
        <p className="mx-auto mt-5 max-w-2xl font-serif text-xl leading-relaxed text-white/80 italic md:text-2xl">
          {q.text}
        </p>
      </div>
      <div className="mt-6 flex justify-center gap-2">
        {QUOTES.map((x, n) => (
          <button
            key={x.head}
            type="button"
            onClick={() => {
              setI(n);
              setVisible(true);
            }}
            aria-current={n === i}
            className="h-1.5 w-6 rounded-full bg-white/35 transition-all hover:bg-white/70 aria-[current=true]:w-10 aria-[current=true]:bg-white"
          >
            <span className="sr-only">Tampilkan filosofi {n + 1}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
