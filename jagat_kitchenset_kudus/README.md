# Jagat Kitchenset Kudus – Website Portofolio (Paket Starter)

Website statis satu halaman untuk **Jagat Kitchenset Kudus**: kitchen set, kamar set, kamar anak, wardrobe,
dan backdrop TV custom di Kudus. Konten dari Instagram
[@jagat_kitchenset_kudus](https://www.instagram.com/jagat_kitchenset_kudus/) 2025–2026: 96 karya, 415 foto,
36 video. Semua pemesanan lewat WhatsApp (0813-9395-8199).

## Stack

Next.js 16 (App Router, `output: 'export'`), TypeScript strict, Tailwind CSS v4. Tanpa backend.

## Perintah

```bash
npm install
npm run dev        # pengembangan
npm run build      # hasil statis di out/
npm run assets     # olah ulang foto & video dari jagat_kitchenset_kudus/ ke public/ + tulis data
```

- `scripts/jagat-assets/build.py` – olah semua foto/video Instagram, tulis `src/data/products.ts`,
  `stories.ts`, dan `rooms.ts`. Nama pelanggan di caption tidak ditampilkan di website.
- Folder `jagat_kitchenset_kudus/` (bahan mentah) tidak ikut di-commit.

## Deploy

Vercel: Root Directory `jagat_kitchenset_kudus`. Domain sementara `https://porto-jagat-kitchenset-kudus.vercel.app`.
