'use client';

import { useEffect, useId, useRef, useState } from 'react';

/**
 * Isian teks + daftar saran bergaya tema (pengganti <datalist> bawaan browser).
 * Pengunjung bisa memilih dari daftar atau mengetik bebas. Keyboard: ↑ ↓ Enter Esc.
 */
export function Combobox({
  value,
  onChange,
  options,
  placeholder,
  label,
}: {
  value: string;
  onChange: (v: string) => void;
  options: readonly { name: string; hint?: string }[];
  placeholder: string;
  label: string;
}) {
  const listId = useId();
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const q = value.trim().toLowerCase();
  const list = q
    ? options.filter((o) => `${o.name} ${o.hint ?? ''}`.toLowerCase().includes(q))
    : options;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  function pick(i: number) {
    const o = list[i];
    if (o) onChange(o.hint ? `${o.name}, ${o.hint}` : o.name);
    setOpen(false);
  }

  return (
    <div ref={root} className="relative min-w-0 flex-1">
      <svg
        viewBox="0 0 24 24"
        className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-amber"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </svg>
      <input
        role="combobox"
        aria-label={label}
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={open && list[active] ? `${listId}-${active}` : undefined}
        value={value}
        placeholder={placeholder}
        maxLength={80}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        onChange={(e) => {
          onChange(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setOpen(true);
            setActive((a) => Math.min(a + 1, list.length - 1));
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActive((a) => Math.max(a - 1, 0));
          } else if (e.key === 'Enter' && open && list.length) {
            e.preventDefault();
            pick(active);
          } else if (e.key === 'Escape') {
            setOpen(false);
          }
        }}
        className="w-full rounded-2xl border border-line bg-bg py-3 pr-10 pl-11 text-sm outline-none transition-colors focus:border-amber"
      />
      {value && (
        <button
          type="button"
          onClick={() => {
            onChange('');
            setOpen(true);
          }}
          className="absolute top-1/2 right-3 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-surface hover:text-fg"
        >
          <span className="sr-only">Kosongkan lokasi</span>
          <svg
            viewBox="0 0 16 16"
            className="h-3 w-3"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
          </svg>
        </button>
      )}
      <ul
        id={listId}
        role="listbox"
        hidden={!open || list.length === 0}
        className="absolute inset-x-0 top-full z-20 mt-2 max-h-64 overflow-y-auto rounded-2xl bg-bg py-1.5 shadow-xl ring-1 ring-line"
      >
        <li
          className="px-4 pt-1.5 pb-1 text-[10px] font-semibold tracking-[0.2em] text-muted uppercase"
          aria-hidden="true"
        >
          Area di Bali
        </li>
        {list.map((o, i) => (
          <li
            key={o.name}
            id={`${listId}-${i}`}
            role="option"
            aria-selected={i === active}
            onPointerEnter={() => setActive(i)}
            onClick={() => pick(i)}
            className={`flex cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-sm ${i === active ? 'bg-surface' : ''}`}
          >
            <span className="font-medium">{o.name}</span>
            {o.hint && <span className="truncate text-xs text-muted">{o.hint}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
