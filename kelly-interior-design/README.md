# Kelly Interior Design – Website Portofolio (Paket Starter)

Website statis satu halaman untuk **Kelly Interior Design**: kitchen set, kamar set, kamar anak, wardrobe,
backdrop TV, dan wall panel custom di Bekasi dan sekitarnya (workshop di Tambun Selatan). Konten dari Instagram
[@jasa_kitchen_set_minimalis](https://www.instagram.com/jasa_kitchen_set_minimalis/): semua 120 postingan
(foto dan video) ditambah video sorotan Workshop. Semua pemesanan lewat WhatsApp (0813-1052-0003).

## Stack

Next.js 16 (App Router, `output: 'export'`), TypeScript strict, Tailwind CSS v4. Tanpa backend.

## Perintah

```bash
npm install
npm run dev        # pengembangan
npm run build      # hasil statis di out/
npm run assets     # olah ulang foto & video dari kelly-interior-design/ ke public/ + tulis data
```

- `scripts/kelly-assets/build.py` – olah semua foto/video Instagram, tulis `src/data/products.ts`,
  `stories.ts`, dan `rooms.ts`. Nama pelanggan dan alamat lengkap di caption tidak ditampilkan; hanya nama kota.
- Sorotan "Testimoni" tidak dipakai karena berisi tangkapan layar chat dengan nama/akun pelanggan.
- Folder `kelly-interior-design/` (bahan mentah) tidak ikut di-commit.

## Deploy

Vercel: Root Directory `kelly-interior-design`. Domain sementara `https://porto-kelly-interior-design.vercel.app`.
