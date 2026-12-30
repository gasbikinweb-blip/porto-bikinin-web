# Rezeki Megah Nusantara – Website Portofolio

Website statis untuk **Rezeki Megah Nusantara (RMEN Construction)**, jasa desain arsitektur, interior,
renovasi, dan pembangunan (design & build) di Provinsi Aceh. Konten dari Instagram
[@rmenconstruction](https://www.instagram.com/rmenconstruction/) 2024–2026.
Paket Bulan: 3 halaman (Beranda, Portofolio, Cara Kerja & Kontak) dan 100 pekerjaan (32 proyek + 68 bagian ruang).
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

- `src/lib/config.ts` – nama, WA, Instagram, alamat, peta.
- `src/data/products.ts` – proyek, catatan tim, dan gabungan 100 pekerjaan.
- `src/data/bagian.ts` – 68 bagian ruang (proyek induk, nama, jenis ruang, nomor foto).
- `src/data/stories.ts` – video di `public/stories/`; `video-proyek.ts` memasangkannya ke proyek.
- `src/components/TahapSection.tsx` – "Dari gambar ke lapangan" di Beranda.
- `src/lib/rumah3d.ts` – model 3D BS House (three.js) untuk `Rumah3DSection.tsx` di Beranda.
- `src/app/p/[slug]/` – halaman kartu untuk WhatsApp (noindex), gambarnya di `public/og/`.
- `scripts/rmen-assets/build.py` – foto dan video dari bahan mentah; `sampul.py` – foto dari video, thumbnail `-k.webp`, gambar share.

Folder `assets rezeki-megah-nusantara/` (bahan mentah) tidak ikut di-commit.

## Menambah pekerjaan

1. Taruh foto di `public/projects/<slug>/01.webp`, `02.webp`, dan seterusnya.
2. Tambah data di `products.ts` (proyek) atau `bagian.ts` (bagian ruang).
3. Jalankan `python scripts/rmen-assets/sampul.py` untuk thumbnail dan gambar share.

## Yang masih perlu dari pemilik

- Konfirmasi nama 68 bagian ruang, lokasi proyek yang baru tertulis "Aceh", dan apakah survei gratis.
- Domain (sementara `https://porto-rezeki-megah-nusantara.vercel.app`); bila berubah, isi `NEXT_PUBLIC_SITE_URL` dan `public/robots.txt`.

## Deploy

Vercel: Root Directory `rezeki-megah-nusantara`. `vercel.json` sudah mengatur build statis + security headers.
