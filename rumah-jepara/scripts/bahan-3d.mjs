// Latar studio dan contoh bahan untuk halaman 3D, dipotong dari foto produk asli.
// Jalankan: node scripts/bahan-3d.mjs
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const P = 'assets-src/products';
await mkdir('public/bahan', { recursive: true });

const potong = (f, left, top, width, height) =>
  sharp(`${P}/${f}`).rotate().extract({ left, top, width, height });

// Tembok semen di atas kursi dan lantai di bawahnya, tanpa kursinya
const W = 2000;
const H = 1250;
const batas = 830;
const tembok = await potong('rope-lounge-chair/03.jpg', 0, 0, 1080, 345)
  .resize(W, batas + 60, { fit: 'fill' })
  .toBuffer();
const lantai = await potong('rope-lounge-chair/03.jpg', 0, 1212, 1080, 138)
  .resize(W, H - batas, { fit: 'fill' })
  .blur(2)
  .modulate({ brightness: 1.12 })
  .toBuffer();
const svg = (isi) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${isi}</svg>`);
const latar = await sharp({
  create: { width: W, height: H, channels: 3, background: '#5d6163' },
})
  .composite([
    { input: tembok, left: 0, top: 0 },
    { input: lantai, left: 0, top: batas },
    {
      input: svg(`<defs>
        <linearGradient id="s" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1c1d1e" stop-opacity="0"/><stop offset=".5" stop-color="#1c1d1e" stop-opacity=".42"/><stop offset="1" stop-color="#1c1d1e" stop-opacity="0"/></linearGradient>
        <radialGradient id="v" cx=".47" cy=".56" r=".72"><stop offset=".25" stop-opacity="0"/><stop offset="1" stop-opacity=".62"/></radialGradient></defs>
        <rect y="${batas - 70}" width="${W}" height="140" fill="url(#s)"/><rect width="${W}" height="${H}" fill="url(#v)"/>`),
    },
  ])
  .png()
  .toBuffer();
await sharp(latar).webp({ quality: 72 }).toFile('public/bahan/studio.webp');

// Contoh kayu dan anyaman
const contoh = async (nama, gambar) =>
  (await gambar).resize(240, 160).webp({ quality: 80 }).toFile(`public/bahan/${nama}.webp`);
const jati = () => potong('hygge-teak-bed/04.jpg', 90, 800, 420, 280);
await contoh('natural', jati());
await contoh('walnut', jati().modulate({ brightness: 0.5, saturation: 0.62, hue: -12 }));
await contoh('tali-krem', potong('rope-lounge-chair/05.jpg', 130, 430, 330, 220));
await contoh('tali-hitam', potong('woven-armchair/01.jpg', 405, 690, 165, 110));
