# UD Karunia Jati

Website katalog statis (Next.js static export). Semua pemesanan lewat WhatsApp, tanpa backend.

| Halaman      | Isi                                                                                                |
| ------------ | -------------------------------------------------------------------------------------------------- |
| `/`          | Animasi 3D dari gelondong jadi pintu, perancang pintu, video workshop, karya pilihan, ukuran kusen |
| `/katalog/`  | 100 karya: kategori, pencarian, simpanan, dan 75 video                                             |
| `/pesan/`    | Cara pesan, penyusun pesan WhatsApp, tanya jawab, kontak dan peta                                  |
| `/p/<slug>/` | Halaman share per karya supaya link di WhatsApp tampil bergambar                                   |

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # hasil statis di folder out/
```

## Mengubah isi

- Kontak, alamat, nomor WhatsApp: `src/lib/config.ts` atau variabel `NEXT_PUBLIC_*`.
- Karya: ubah `scripts/karunia-assets/katalog.txt`, lalu `npm run katalog` (menulis `src/data/products.ts`,
  `src/data/stories.ts`, dan `public/karya`) dan `npm run og` (gambar share). Jangan ubah `products.ts` dengan tangan.
- Slug lama yang pernah dibagikan tetap terbuka lewat `scripts/karunia-assets/slug-lama.txt`.
- 3D: pilihan di `src/lib/pintu.ts`, gambar relief di `src/lib/motif.ts`, adegan di `src/lib/bengkel.ts`.

Foto dan video mentah ada di `Gambar/` dan tidak ikut ke git. `npm run assets` (`build.py`) hanya mengolah bahan mentah
Instagram versi lama; jalankan `npm run katalog` sesudahnya, karena data yang dipakai website berasal dari sana.

## Deploy

Vercel memakai `vercel.json` (Root Directory: `ud-karunia_jati`). Header keamanan untuk hosting lain ada di `public/_headers`.
