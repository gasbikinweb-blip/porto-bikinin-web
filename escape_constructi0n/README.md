# Escape Construction

Website statis untuk Escape Construction, kontraktor dan perencana bangunan di Bali (Paket Bulan: 3 halaman, 100 pekerjaan).
Next.js 16 static export, TypeScript, Tailwind CSS 4, three.js. Tanpa backend; semua konsultasi lewat WhatsApp.

| Halaman       | Isi                                                                                  |
| ------------- | ------------------------------------------------------------------------------------ |
| `/`           | Rumah 3D yang dibangun bertahap, video lapangan, kelompok pekerjaan, layanan, profil |
| `/pekerjaan/` | 100 pekerjaan (23 foto/video asli + 77 model 3D), saringan, pencarian, edukasi       |
| `/kontak/`    | Penyusun pesan WhatsApp, area, peta, tanya jawab                                     |

## Perintah

| Perintah            | Fungsi                                                 |
| ------------------- | ------------------------------------------------------ |
| `npm run dev`       | Server pengembangan                                    |
| `npm run build`     | Hasil jadi ke `out/`                                   |
| `npm run typecheck` | Periksa tipe                                           |
| `npm run lint`      | ESLint                                                 |
| `npm run gambar3d`  | Buat ulang gambar kecil dan gambar share dari model 3D |

## Mengubah isi

- **Pekerjaan:** tulisan di `src/data/pekerjaan.ts`, modelnya di `src/lib/adegan.ts` dengan nama yang sama, lalu jalankan `npm run gambar3d -- <nama>`.
- **Foto & video asli:** `src/data/media.ts`. **Layanan, langkah, tanya jawab:** `src/data/content.ts`.
- **Kontak:** `src/data/site.ts` dan `src/lib/config.ts`.
- **Rumah di Beranda:** hitungan di `src/lib/rumah.ts`, gambarnya di `src/lib/rumah3d.ts`.

Angka volume di Beranda hanya hitungan kasar dari ukuran gambar, bukan RAB.
`assets/` dan `informasi.txt` adalah sisa proyek lain dan tidak dipakai situs ini; bahan Escape ada di `assets_baru/`.

Header keamanan ada di `vercel.json` (Vercel) dan `public/_headers` (Netlify/Cloudflare Pages); ubah keduanya bersamaan.
