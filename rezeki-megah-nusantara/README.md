# Rezeki Megah Nusantara – Website Portofolio

Website statis untuk **Rezeki Megah Nusantara (RMEN Construction)**, jasa desain arsitektur, interior,
renovasi, dan pembangunan (design & build) di Provinsi Aceh. Konten dari Instagram
[@rmenconstruction](https://www.instagram.com/rmenconstruction/) 2024–2026: 21 proyek, 108 foto, 21 video.
Semua konsultasi lewat WhatsApp (0897-8902-102).

## Stack

Next.js 16 (App Router, `output: 'export'`), TypeScript strict, Tailwind CSS v4. Tanpa backend.

## Perintah

```bash
npm install
npm run dev        # pengembangan
npm run build      # hasil statis di out/
npm run assets     # olah ulang foto & video dari "assets rezeki-megah-nusantara/" ke public/
```

## Struktur konten

- `src/lib/config.ts` – nama, WA, Instagram, alamat.
- `src/data/products.ts` – daftar karya (slug, kategori, tahun, foto).
- `src/data/rooms.ts` – karya per ruangan di beranda.
- `src/data/stories.ts` – video di `public/stories/<slug>.mp4` + poster `.webp`.
- `scripts/rmen-assets/build.py` – peta folder Instagram → slug proyek, foto, dan video yang dipakai.

Folder `assets rezeki-megah-nusantara/` (bahan mentah) tidak ikut di-commit.

## Menambah karya

1. Taruh foto di `public/projects/<slug>/01.webp`, `02.webp`, ... (atau tambahkan baris di `manifest.py`
   lalu `npm run assets`).
2. Tambah objek di `src/data/products.ts` memakai `gallery('<slug>', ['alt 1', 'alt 2'])`.

## Yang masih perlu dari pemilik

- Alamat workshop lengkap & jam buka (`config.ts`).
- Logo (sementara logo teks).
- Domain (sementara `https://porto-rezeki-megah-nusantara.vercel.app`).

## Deploy

Vercel: Root Directory `rezeki-megah-nusantara`. `vercel.json` sudah mengatur build statis + security headers.
