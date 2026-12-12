# NV Living Wood – Website Katalog

Website satu halaman untuk **NV Living Wood**, custom furniture kayu jati dari Troso, Pecangaan, Jepara.
Konten dari Instagram [@nvlivingwood](https://www.instagram.com/nvlivingwood/): 17 model produk dari 60 post,
plus 14 sorotan story. Semua pemesanan lewat WhatsApp (0852 2608 8179 / 0819 1537 5889).

## Stack

Next.js 16 (App Router, `output: 'export'`), TypeScript strict, Tailwind CSS v4. Tanpa backend.

## Perintah

```bash
npm install
npm run dev                          # pengembangan
npm run build                        # hasil statis di out/
python scripts/nvlw-assets/build.py  # olah ulang foto & video dari "assets nvlivingwood/" (butuh Pillow & ffmpeg; video dipertahankan suaranya)
```

## Struktur konten

- `src/data/nvlw.ts` – produk (nama, kategori, spesifikasi, kode post Instagram), sorotan, langkah pesan, FAQ.
- `src/data/media.generated.ts` – daftar file hasil kompres (dibuat otomatis oleh skrip).
- `src/lib/config.ts` – nama, nomor WA, URL situs.
- Logo: `public/brand/logo.png` & `mark.png` (latar dihapus dari Logo.jpg pemilik).

## Deploy

Vercel: Root Directory `nvlivingwood`. `vercel.json` mengatur output dan header keamanan.
