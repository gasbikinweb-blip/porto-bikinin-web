// Gambar kedalaman ukiran: hitam = permukaan kayu, merah penuh = paling dalam.
// Dipakai shader daun pintu untuk membuat cekungan, jadi ukiran bisa berubah kapan saja, termasuk oleh pengunjung.
import type { MotifId } from './pintu';

type X = CanvasRenderingContext2D;
/** Goresan pengunjung; titik dalam pecahan lebar & tinggi pintu */
export type Goresan = { titik: [number, number][]; cm: number };

const abu = (d: number) => {
  const v = Math.round(Math.min(1, Math.max(0, d)) * 255);
  return `rgb(${v},${v},${v})`;
};
/** Alur bertampang V sepanjang jalur yang sudah dibuat */
function alur(x: X, cm: number, dalam = 1) {
  x.save();
  x.globalCompositeOperation = 'lighten';
  for (const [l, d] of [
    [1, 0.18],
    [0.82, 0.42],
    [0.62, 0.66],
    [0.42, 0.87],
    [0.22, 1],
  ] as const) {
    x.lineWidth = cm * l;
    x.strokeStyle = abu(d * dalam);
    x.stroke();
  }
  x.restore();
}
const garis = (x: X, a: number, b: number, c: number, d: number, cm: number, dalam = 1) => {
  x.beginPath();
  x.moveTo(a, b);
  x.lineTo(c, d);
  alur(x, cm, dalam);
};
/** Panel cekung berbingkai dengan isi yang timbul lagi di tengah */
function panel(x: X, a: number, b: number, w: number, h: number) {
  const rapat = 0.25;
  const isi = (s: number, d: number) => {
    x.fillStyle = abu(d);
    x.fillRect(a + s, b + s, w - 2 * s, h - 2 * s);
  };
  for (let s = 0; s <= 2.2; s += rapat) isi(s, 0.85 * Math.sin((s / 2.2) * 1.571));
  for (let s = 0; s <= 3; s += rapat) isi(4 + s, 0.85 - 0.7 * (s / 3));
}
/** Isi bidang per titik; f(cm, cm) = kedalaman 0..1 */
function bidang(
  x: X,
  a: number,
  b: number,
  w: number,
  h: number,
  f: (u: number, v: number) => number,
) {
  const r = 4;
  const c = document.createElement('canvas');
  c.width = Math.ceil(w * r);
  c.height = Math.ceil(h * r);
  const y = c.getContext('2d')!;
  const g = y.createImageData(c.width, c.height);
  for (let j = 0, i = 0; j < c.height; j++)
    for (let k = 0; k < c.width; k++, i += 4) {
      const d = f(k / r, j / r) * 255;
      g.data[i] = g.data[i + 1] = g.data[i + 2] = d;
      g.data[i + 3] = 255;
    }
  y.putImageData(g, 0, 0);
  x.drawImage(c, a, b, w, h);
}
const halus = (a: number, b: number, n: number) => {
  const t = Math.min(1, Math.max(0, (n - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Satu daun, satuan cm. Sisi kanan (x = w) adalah sisi pertemuan kedua daun. */
const gambar: Record<MotifId, (x: X, w: number, h: number) => void> = {
  polos() {},
  panel(x, w, h) {
    const t = Math.min(13, w * 0.15);
    const p = w - 2 * t;
    const tengah = 24;
    const atas = (h - 4 * t - tengah) * 0.54;
    panel(x, t, t, p, atas);
    panel(x, t, 2 * t + atas, p, tengah);
    panel(x, t, 3 * t + atas + tengah, p, h - 4 * t - atas - tengah);
  },
  salur(x, w, h) {
    const n = Math.round(w / 4.6);
    for (let i = 1; i < n; i++) garis(x, (i * w) / n, -2, (i * w) / n, h + 2, 1.9, 0.95);
  },
  garis(x, w, h) {
    const jarak = 34;
    for (let y = -w; y < h + w; y += jarak) garis(x, 0, y + w * 0.8, w, y, 1.3);
    garis(x, w * 0.34, -2, w * 0.34, h + 2, 1.3);
    for (let y = -w; y < h + w; y += jarak * 2)
      garis(x, 0, y + jarak * 0.35, w * 0.34, y + jarak * 0.35 + w * 0.27, 1.3);
  },
  ombak(x, w, h) {
    bidang(x, 0, 0, w, h, (a, b) => {
      const u = a / w;
      const v = b / h;
      const f =
        8.6 *
        (u * 0.62 +
          0.34 * Math.sin(v * 4.3 + 0.5 + u * 1.5) +
          0.12 * Math.sin(v * 9 - u * 3.2 + 1) +
          0.28 * v);
      const p = f - Math.floor(f);
      // Satu sisi alur landai, sisi lainnya curam seperti bekas pahat
      const d = p < 0.86 ? Math.pow(p / 0.86, 1.7) : 1 - halus(0.86, 1, p);
      const lapang = 0.5 + 0.5 * Math.sin(v * 5.2 + u * 2.4 + 2.2 + 0.7 * Math.sin(f * 0.9));
      return d * (0.16 + 0.84 * halus(0.12, 0.62, lapang));
    });
  },
  matahari(x, w, h) {
    const cy = h * 0.47;
    const lingkar = (r: number, cm: number, d = 1) => {
      x.beginPath();
      x.arc(w, cy, r, Math.PI / 2, (Math.PI * 3) / 2);
      alur(x, cm, d);
    };
    const pancar = (a: number, r1: number, r2: number, cm: number, d = 1) => {
      const c = Math.cos(a);
      const s = Math.sin(a);
      garis(x, w - c * r1, cy + s * r1, w - c * r2, cy + s * r2, cm, d);
    };
    const R = Math.min(w * 0.7, 62);
    for (let i = -17; i <= 17; i++) pancar((i * Math.PI) / 36, R, h, 1.25);
    for (let i = -13; i <= 13; i++) pancar(((i + 0.5) * Math.PI) / 27, R * 0.7, R * 0.93, 2.6, 0.9);
    for (let i = -10; i <= 10; i++) pancar(((i + 0.5) * Math.PI) / 21, R * 0.46, R * 0.6, 1.8);
    for (let i = -5; i <= 5; i++) pancar((i * Math.PI) / 11, R * 0.14, R * 0.36, 2.4, 0.85);
    for (const [r, cm] of [
      [1, 1.8],
      [0.65, 1.8],
      [0.41, 1.8],
      [0.1, 1.6],
    ] as const)
      lingkar(R * r, cm);
  },
  lajur(x, w, h) {
    const l = Math.min(26, w * 0.28);
    const a = w * 0.6;
    x.save();
    x.beginPath();
    x.rect(a, 0, l, h);
    x.clip();
    x.fillStyle = abu(0.92);
    x.fillRect(a, 0, l, h);
    // Bilah timbul berkelompok, miring 45 derajat, silih berganti arah
    const k = l / 3.1;
    x.translate(a + l / 2, 0);
    x.rotate(Math.PI / 4);
    x.lineCap = 'butt';
    for (let i = -60; i < 60; i++)
      for (let j = -60; j < 60; j++) {
        const px = i * k;
        const py = j * k;
        const wy = (px + py) * Math.SQRT1_2;
        if (wy < -k * 2 || wy > h + k * 2 || Math.abs(px - py) > l * 2) continue;
        for (let n = 0; n < 3; n++) {
          const g = ((n + 0.5) * k) / 3;
          for (const [t, d] of [
            [0.27, 0.55],
            [0.19, 0.12],
            [0.13, 0.02],
          ] as const) {
            x.strokeStyle = abu(d);
            x.lineWidth = k * t;
            x.beginPath();
            const p = k * (0.02 - (0.27 - t) * 0.3);
            if ((i + j) % 2) {
              x.moveTo(px - p, py + g);
              x.lineTo(px + k + p, py + g);
            } else {
              x.moveTo(px + g, py - p);
              x.lineTo(px + g, py + k + p);
            }
            x.stroke();
          }
        }
      }
    x.restore();
    for (const s of [-1.6, l + 1.6]) garis(x, a + s, -2, a + s, h + 2, 1.3);
  },
  anyam(x, w, h) {
    const t = Math.min(12, w * 0.14);
    const p = w - 2 * t;
    const nx = Math.max(4, Math.round(p / 9));
    const c = p / nx;
    const ny = Math.round((h - 2 * t) / c);
    const q = (h - 2 * t) / ny;
    x.fillStyle = abu(1);
    x.fillRect(t - 1.4, t - 1.4, p + 2.8, h - 2 * t + 2.8);
    bidang(x, t, t, p, h - 2 * t, (a, b) => {
      const i = Math.floor(a / c);
      const j = Math.floor(b / q);
      let u = a / c - i;
      let v = b / q - j;
      if ((i + j) % 2) [u, v] = [v, u];
      // Pilin mendatar melengkung di tengah, menyelip di ujungnya
      const lebar = Math.abs(v - 0.5) / 0.42;
      const timbul = lebar < 1 ? Math.sqrt(1 - lebar * lebar) : 0;
      const naik = 0.45 + 0.55 * Math.sin(Math.min(1, Math.max(0, u)) * Math.PI);
      return 1 - Math.pow(timbul, 0.6) * naik * 0.96;
    });
  },
};

export function lukisMotif(
  c: HTMLCanvasElement,
  id: MotifId,
  daun: 1 | 2,
  lebar: number,
  tinggi: number,
  gores: readonly Goresan[],
) {
  const x = c.getContext('2d', { alpha: false })!;
  const r = c.height / tinggi;
  x.setTransform(r, 0, 0, r, 0, 0);
  x.fillStyle = '#000';
  x.fillRect(0, 0, lebar, tinggi);
  x.lineJoin = x.lineCap = 'round';
  const w = lebar / daun;
  for (let i = 0; i < daun; i++) {
    x.save();
    x.beginPath();
    x.rect(i * w, 0, w, tinggi);
    x.clip();
    if (i) {
      x.translate(lebar, 0);
      x.scale(-1, 1);
    }
    gambar[id](x, w, tinggi);
    x.restore();
  }
  for (const g of gores) lukisGores(c, lebar, tinggi, g);
}

export function lukisGores(
  c: HTMLCanvasElement,
  lebar: number,
  tinggi: number,
  g: Goresan,
  dari = 0,
) {
  const x = c.getContext('2d', { alpha: false })!;
  const r = c.height / tinggi;
  x.setTransform(r, 0, 0, r, 0, 0);
  x.lineJoin = x.lineCap = 'round';
  x.beginPath();
  const t = g.titik.slice(Math.max(0, dari - 1));
  const [a] = t;
  if (!a) return;
  x.moveTo(a[0] * lebar, a[1] * tinggi);
  if (t.length === 1) x.lineTo(a[0] * lebar + 0.01, a[1] * tinggi);
  for (const [u, v] of t.slice(1)) x.lineTo(u * lebar, v * tinggi);
  alur(x, g.cm);
}
