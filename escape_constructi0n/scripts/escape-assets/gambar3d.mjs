// Gambar kecil (webp) dan gambar share (jpg 1200x630) untuk semua model 3D pekerjaan.
// Jalankan setelah mengubah src/lib/adegan.ts: npm run gambar3d [-- slug slug]
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';
import { potret } from './potret.mjs';

const pilih = process.argv.slice(2);
mkdirSync('public/images/kerja', { recursive: true });
let n = 0;
await potret(
  `import { Alat, Panggung } from './src/lib/alat3d';
import { adegan, susun } from './src/lib/adegan';
import { RumahTahap } from './src/lib/rumah3d';
import { awal } from './src/lib/rumah';
const pilih = ${JSON.stringify(pilih)};
(async () => {
  const k = document.getElementById('k') as HTMLCanvasElement;
  const p = new Panggung(k);
  p.ketajaman(1);
  for (const slug of Object.keys(adegan).filter((s) => !pilih.length || pilih.includes(s))) {
    p.isi.clear();
    const { az, el } = susun(slug, new Alat(p.isi))!;
    p.pas();
    p.ukuran(960, 720);
    await kirim(slug, p.potret(az, el));
    p.ukuran(1200, 630);
    await kirim('og:' + slug, p.potret(az, el));
  }
  if (!pilih.length || pilih.includes('rumah')) {
    p.buang();
    const c = document.createElement('canvas');
    document.body.append(c);
    const r = new RumahTahap(c, () => {}, () => {});
    r.ketajaman(1);
    r.malam(false);
    r.bangun(awal);
    r.geser(5);
    r.ukuran(1200, 630);
    await kirim('og:rumah', r.potret(0.58, 0.3));
    r.ukuran(1600, 1100);
    await kirim('rumah', r.potret(0.58, 0.3));
  }
  await kirim('SELESAI', '');
})();`,
  async (nama, buf) => {
    n++;
    if (nama === 'og:rumah')
      await sharp(buf).jpeg({ quality: 82, mozjpeg: true }).toFile('public/og/rumah.jpg');
    else if (nama === 'rumah')
      await sharp(buf).webp({ quality: 80 }).toFile('public/images/rumah.webp');
    else if (nama.startsWith('og:'))
      await sharp(buf)
        .jpeg({ quality: 80, mozjpeg: true })
        .toFile(`public/og/images-kerja-${nama.slice(3)}.jpg`);
    else
      await sharp(buf).resize(640).webp({ quality: 82 }).toFile(`public/images/kerja/${nama}.webp`);
  },
);
console.log(n, 'gambar');
