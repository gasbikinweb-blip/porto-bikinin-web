// Model 3D kecil untuk tiap pekerjaan di katalog. Kunci = slug pekerjaan di src/data/pekerjaan.ts. Satuan meter.
import { CanvasTexture, Mesh, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace } from 'three';
import type { Alat, Bahan } from './alat3d';

type Buat = (a: Alat) => void;
type Adegan = Buat | { buat: Buat; az?: number; el?: number };

/* ---------- Bantuan ---------- */
const lahan = (a: Alat, w = 3.4, d = 3, b: Bahan = 'tanah') => a.kotak(w, 0.35, d, 0, -0.35, 0, b);
const alas = (a: Alat, w = 3.2, d = 2.6, b: Bahan = 'krem') => a.kotak(w, 0.12, d, 0, -0.12, 0, b);
const tiap = (n: number, f: (i: number) => void) => Array.from({ length: n }, (_, i) => f(i));

/** Kertas gambar kerja; digambar di kanvas 1000 x 1000*h/w */
function kertas(
  a: Alat,
  w: number,
  h: number,
  di: [number, number, number],
  rebah: boolean,
  gambar: (x: CanvasRenderingContext2D, W: number, H: number) => void,
  latar = '#fbfaf6',
) {
  const c = document.createElement('canvas');
  c.width = 1000;
  c.height = Math.round((1000 * h) / w);
  const x = c.getContext('2d')!;
  x.fillStyle = latar;
  x.fillRect(0, 0, c.width, c.height);
  x.lineJoin = 'round';
  x.strokeStyle = '#3a1c0b';
  x.fillStyle = '#3a1c0b';
  x.lineWidth = 6;
  gambar(x, c.width, c.height);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  const m = new Mesh(
    new PlaneGeometry(w, h),
    new MeshStandardMaterial({ map: t, roughness: 0.95 }),
  );
  m.receiveShadow = true;
  m.position.set(...di);
  if (rebah) m.rotation.x = -Math.PI / 2;
  a.g.add(m);
  return m;
}
/** Papan berdiri dengan bingkai kayu untuk memajang gambar */
function papanGambar(a: Alat, gambar: Parameters<typeof kertas>[5]) {
  alas(a, 3.4, 1.8);
  a.kotak(3, 2.1, 0.08, 0, 0.35, 0, 'kayuTua');
  kertas(a, 2.86, 1.96, [0, 1.4, 0.045], false, gambar);
  for (const x of [-1.2, 1.2]) {
    a.kotak(0.09, 0.4, 0.09, x, 0, 0, 'kayuTua');
    a.kotak(0.1, 0.07, 0.9, x, 0, 0, 'kayuTua');
  }
}
/** Dinding tegak di belakang dengan lantai, latar banyak adegan interior */
function sudut(
  a: Alat,
  dinding: Bahan = 'cat',
  lantai: Bahan = 'granit',
  w = 3.4,
  h = 2.6,
  d = 2.4,
) {
  a.kotak(w, 0.14, d, 0, -0.14, 0, lantai);
  a.kotak(w, h, 0.14, 0, 0, -d / 2 - 0.07, dinding);
  return -d / 2; // z muka dinding
}
function batuan(a: Alat, w: number, h: number, d: number, y0 = 0, rapat = 0.3) {
  const [nx, ny, nz] = [
    Math.round(w / rapat),
    Math.max(1, Math.round(h / rapat / 0.72)),
    Math.max(1, Math.round(d / rapat)),
  ];
  const macam: Bahan[] = ['batu', 'batuTua', 'batuTerang'];
  tiap(nx, (i) =>
    tiap(ny, (j) =>
      tiap(nz, (k) => {
        const geser = j % 2 ? rapat / 4 : -rapat / 4;
        const e = (i * 7 + j * 5 + k * 3) % 5;
        a.bola(
          rapat * (0.62 + e * 0.025),
          -w / 2 + ((i + 0.5) * w) / nx + geser * 0.6,
          y0 + ((j + 0.5) * h) / ny,
          -d / 2 + ((k + 0.5) * d) / nz + geser * 0.3,
          macam[(i * 3 + j + k * 2) % 3]!,
          0,
          0.74,
        );
      }),
    ),
  );
}
function pasanganBata(
  a: Alat,
  w: number,
  h: number,
  d: number,
  ukuran: [number, number],
  b: Bahan,
  putus = true,
) {
  const [bw, bh] = ukuran;
  const baris = Math.floor(h / bh);
  tiap(baris, (j) => {
    const sisa = putus ? Math.max(0, j - baris * 0.45) * bw * 0.6 : 0;
    const lebar = w - sisa;
    a.kotak(lebar, bh * 0.98, d * 0.9, -sisa / 2, j * bh, 0, 'plester');
    const n = Math.floor(lebar / bw);
    tiap(n, (i) => {
      const x = -w / 2 + (i + 0.5) * bw + (j % 2 ? bw / 2 : 0);
      if (x + bw / 2 > w / 2 - sisa + 0.01) return;
      a.kotak(bw * 0.94, bh * 0.86, d, x, j * bh + bh * 0.05, 0, b);
    });
  });
}
function rangkaAtap(a: Alat, b: Bahan, tebal: number, n = 4, jarak = 0.9, S = 3, h = 1.1) {
  tiap(n, (i) => {
    const z = -((n - 1) * jarak) / 2 + i * jarak;
    a.batang([-S / 2 - 0.25, 0.08, z], [S / 2 + 0.25, 0.08, z], tebal, b);
    for (const s of [-1, 1]) {
      a.batang([s * (S / 2 + 0.25), 0.05, z], [0, h, z], tebal, b);
      a.batang([(s * S) / 4, 0.08, z], [0, h, z], tebal * 0.75, b);
      a.batang([(s * S) / 4, 0.08, z], [s * S * 0.33, h * 0.42, z], tebal * 0.75, b);
    }
  });
}
const orang = (a: Alat, x: number, z: number, baju: Bahan = 'oranye') => {
  for (const s of [-0.09, 0.09]) a.tabung(0.07, 0.75, x + s, 0, z, 'kainTua');
  a.tabung(0.2, 0.62, x, 0.72, z, baju, 0.17);
  a.bola(0.14, x, 1.5, z, 'catHangat', 2);
  a.tabung(0.19, 0.03, x, 1.55, z, 'kuning');
  a.bola(0.155, x, 1.57, z, 'kuning', 2, 0.8);
  a.batang([x + 0.2, 1.28, z], [x + 0.34, 0.95, z + 0.22], 0.05, baju);
  a.batang([x - 0.2, 1.28, z], [x - 0.28, 0.85, z + 0.05], 0.05, baju);
};
/** Rumah kecil untuk maket; k = skala */
function maket(a: Alat, b: Bahan, atap: Bahan, lantai = 1) {
  const h = 0.62 * lantai;
  a.kotak(1.6, h, 1.1, 0, 0, 0, b);
  const [w, d, t] = [0.96, 0.72, 0.42];
  for (const s of [-1, 1])
    a.bidang(
      s > 0
        ? [
            [-w, h - 0.06, d],
            [w, h - 0.06, d],
            [w, h + t, 0],
            [-w, h + t, 0],
          ]
        : [
            [w, h - 0.06, -d],
            [-w, h - 0.06, -d],
            [-w, h + t, 0],
            [w, h + t, 0],
          ],
      atap,
    );
  for (const s of [-1, 1])
    a.bidang(
      s > 0
        ? [
            [0.8, h, 0.55],
            [0.8, h, -0.55],
            [0.8, h + t - 0.05, 0],
          ]
        : [
            [-0.8, h, -0.55],
            [-0.8, h, 0.55],
            [-0.8, h + t - 0.05, 0],
          ],
      b,
    );
}
const tampakRumah = (x: CanvasRenderingContext2D, ox: number, oy: number, s: number) => {
  const g = (...t: number[]) => {
    x.beginPath();
    for (let i = 0; i < t.length; i += 2) x.lineTo(ox + t[i]! * s, oy - t[i + 1]! * s);
    x.stroke();
  };
  const k = (a: number, b: number, w: number, h: number) =>
    x.strokeRect(ox + a * s, oy - (b + h) * s, w * s, h * s);
  k(0, 0, 9, 6.2);
  g(-0.9, 5.9, 4.5, 8.8, 9.9, 5.9, -0.9, 5.9);
  g(0, 3.1, 9, 3.1);
  k(3.9, 0, 1.2, 2.3);
  for (const u of [0.8, 6.2]) {
    k(u, 0.7, 2, 1.6);
    g(u + 1, 0.7, u + 1, 2.3);
    k(u, 3.9, 2, 1.4);
    g(u + 1, 3.9, u + 1, 5.3);
  }
  k(3.5, 3.4, 2, 2);
  g(-3, 0, 12, 0);
};
const ukur = (
  x: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  t: string,
) => {
  x.save();
  x.lineWidth = 3;
  x.strokeStyle = x.fillStyle = '#a5562a';
  x.beginPath();
  x.moveTo(x1, y1);
  x.lineTo(x2, y2);
  x.stroke();
  for (const [u, v] of [
    [x1, y1],
    [x2, y2],
  ] as const) {
    x.beginPath();
    x.arc(u, v, 7, 0, 7);
    x.fill();
  }
  x.font = '600 30px sans-serif';
  x.textAlign = 'center';
  x.translate((x1 + x2) / 2, (y1 + y2) / 2);
  if (Math.abs(x2 - x1) < 5) x.rotate(-Math.PI / 2);
  x.fillText(t, 0, -12);
  x.restore();
};
const kisi = (
  x: CanvasRenderingContext2D,
  W: number,
  H: number,
  n = 40,
  c = 'rgba(90,60,40,.10)',
) => {
  x.save();
  x.strokeStyle = c;
  x.lineWidth = 2;
  for (let i = n; i < Math.max(W, H); i += n) {
    x.strokeRect(i, -5, 0, H + 10);
    x.strokeRect(-5, i, W + 10, 0);
  }
  x.restore();
};
function kusenJendela(a: Alat, w: number, h: number, y: number, z: number, daun = 2) {
  const t = 0.07;
  for (const x of [-w / 2 + t / 2, w / 2 - t / 2]) a.kotak(t, h, 0.2, x, y, z, 'kayuTua');
  for (const v of [y, y + h - t]) a.kotak(w, t, 0.2, 0, v, z, 'kayuTua');
  tiap(daun - 1, (i) => a.kotak(0.06, h, 0.12, -w / 2 + ((i + 1) * w) / daun, y, z, 'kayuTua'));
  a.kotak(w - 0.1, h - 0.1, 0.025, 0, y + 0.05, z, 'kaca');
}
/** Dinding dengan satu lubang di tengah */
function dindingLubang(
  a: Alat,
  W: number,
  H: number,
  t: number,
  w: number,
  y0: number,
  y1: number,
  b: Bahan,
) {
  for (const s of [-1, 1]) a.kotak((W - w) / 2, H, t, (s * (W + w)) / 4, 0, 0, b);
  if (y0) a.kotak(w, y0, t, 0, 0, 0, b);
  a.kotak(w, H - y1, t, 0, y1, 0, b);
}
const lubangGalian = (a: Alat, w: number, d: number, dalam: number, W = 3.4, D = 2.8) => {
  const y = -dalam;
  a.kotak(W, 0.2, D, 0, y - 0.2, 0, 'tanah');
  a.kotak((W - w) / 2, dalam, D, -(W + w) / 4, y, 0, 'tanah');
  a.kotak((W - w) / 2, dalam, D, (W + w) / 4, y, 0, 'tanah');
  a.kotak(w, dalam, (D - d) / 2, 0, y, -(D + d) / 4, 'tanah');
  if (d < D) a.kotak(w, dalam * 0.25, (D - d) / 2, 0, y, (D + d) / 4, 'tanah');
};
const bantal = (
  a: Alat,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  b: Bahan,
) => {
  a.kotak(w, h, d, x, y, z, b);
  a.kotak(w * 0.94, h * 1.12, d * 0.94, x, y - h * 0.06, z, b);
};

/* ---------- Model ---------- */
export const adegan: Record<string, Adegan> = {
  /* Perencanaan */
  'ukur-lahan': (a) => {
    lahan(a, 4, 3.2);
    a.kotak(3.96, 0.03, 3.16, 0, 0, 0, 'rumput');
    for (const [x, z] of [
      [-1.7, -1.3],
      [1.7, -1.3],
      [1.7, 1.3],
      [-1.7, 1.3],
    ] as const) {
      a.kotak(0.07, 0.6, 0.07, x, 0, z, 'kayu');
      a.kotak(0.09, 0.12, 0.09, x, 0.5, z, 'oranye');
    }
    a.batang([-1.7, 0.45, -1.3], [1.7, 0.45, -1.3], 0.012, 'oranye');
    a.batang([1.7, 0.45, -1.3], [1.7, 0.45, 1.3], 0.012, 'oranye');
    a.batang([1.7, 0.45, 1.3], [-1.7, 0.45, 1.3], 0.012, 'oranye');
    a.batang([-1.7, 0.45, 1.3], [-1.7, 0.45, -1.3], 0.012, 'oranye');
    tiap(3, (i) => {
      const t = i * 2.09 + 0.4;
      a.batang([0.3 * Math.cos(t) * 1.4, 0.02, 0.3 * Math.sin(t) * 1.4], [0, 1.2, 0], 0.03, 'kayu');
    });
    a.kotak(0.24, 0.3, 0.24, 0, 1.2, 0, 'kuning');
    a.batang([-0.2, 1.37, 0], [0.22, 1.37, 0], 0.07, 'hitam', 16);
    orang(a, -0.75, 0.15);
  },
  'konsep-massa': (a) => {
    alas(a, 3.6, 2.8, 'kayuTerang');
    a.kotak(3, 0.05, 2.3, 0, 0, 0, 'putih');
    a.kotak(1.5, 0.55, 1.1, -0.4, 0.05, 0, 'putih');
    a.kotak(1, 0.55, 1.4, 0.35, 0.6, 0.05, 'kuning');
    a.kotak(0.6, 0.4, 0.7, 0.95, 0.05, -0.3, 'kayu');
    for (const [x, z] of [
      [-1.25, 0.8],
      [1.2, 0.8],
      [-1.2, -0.85],
    ] as const) {
      a.batang([x, 0.05, z], [x, 0.3, z], 0.015, 'kayuTua');
      a.bola(0.16, x, 0.42, z, 'daunMuda', 1);
    }
  },
  denah: {
    el: 0.75,
    buat: (a) => {
      alas(a, 3.8, 3, 'kayuTerang');
      kertas(a, 3.5, 2.7, [0, 0.01, 0], true, (x, W, H) => {
        kisi(x, W, H);
        ukur(x, 145, 60, 855, 60, '9,00 m');
        ukur(x, 70, 130, 70, 645, '7,00 m');
      });
      const w = (x1: number, z1: number, x2: number, z2: number) =>
        a.kotak(
          Math.abs(x2 - x1) + 0.07,
          0.34,
          Math.abs(z2 - z1) + 0.07,
          (x1 + x2) / 2,
          0.01,
          (z1 + z2) / 2,
          'catCokelat',
        );
      w(-1.25, -0.9, 1.25, -0.9);
      w(-1.25, 0.9, -0.3, 0.9);
      w(0.1, 0.9, 1.25, 0.9);
      w(-1.25, -0.9, -1.25, 0.9);
      w(1.25, -0.9, 1.25, 0.9);
      w(-0.3, -0.9, -0.3, -0.35);
      w(-0.3, 0.1, -0.3, 0.9);
      w(0.45, -0.9, 0.45, 0.05);
      w(0.85, 0.05, 1.25, 0.05);
      w(-1.25, 0, -0.75, 0);
      a.kotak(0.55, 0.12, 0.42, -0.9, 0.01, -0.55, 'kain');
      a.kotak(0.55, 0.12, 0.42, 0.95, 0.01, -0.5, 'kain');
      a.kotak(0.3, 0.12, 0.3, 0.6, 0.01, 0.5, 'kayu');
    },
  },
  'gambar-tampak': {
    az: 0.45,
    el: 0.2,
    buat: (a) =>
      papanGambar(a, (x, W, H) => {
        kisi(x, W, H);
        tampakRumah(x, 260, H - 90, 53);
        ukur(x, 260, H - 40, 737, H - 40, '9,00');
      }),
  },
  'gambar-potongan': {
    az: 0.55,
    buat: (a) => {
      alas(a, 3.6, 2.2, 'kayuTerang');
      const b = (w: number, h: number, x: number, y: number, m: Bahan = 'catCokelat') =>
        a.kotak(w, h, 1.3, x, y, 0, m);
      a.kotak(3, 0.22, 1.5, 0, 0, 0, 'tanah');
      b(2.3, 0.06, 0, 0.22);
      for (const x of [-1.15, 0.1, 1.15]) b(0.08, 1.5, x, 0.22, 'cat');
      b(2.4, 0.07, 0, 0.98);
      b(2.4, 0.07, 0, 1.7);
      tiap(6, (i) => a.kotak(0.12, 0.125 * (i + 1), 0.5, 0.25 + i * 0.12, 0.28, 0.3, 'beton'));
      for (const s of [-1, 1])
        a.bidang(
          s > 0
            ? [
                [1.5, 1.62, 0.7],
                [1.5, 1.62, -0.7],
                [0, 2.35, -0.7],
                [0, 2.35, 0.7],
              ]
            : [
                [-1.5, 1.62, -0.7],
                [-1.5, 1.62, 0.7],
                [0, 2.35, 0.7],
                [0, 2.35, -0.7],
              ],
          'genteng',
        );
      a.kotak(0.6, 0.2, 0.5, -0.6, 0.28, 0.1, 'kain');
      a.kotak(0.8, 0.22, 0.6, -0.55, 1.05, 0.1, 'kain');
    },
  },
  'desain-3d-eksterior': (a) => {
    lahan(a, 3.4, 2.8);
    a.kotak(3.36, 0.03, 2.76, 0, 0, 0, 'rumput');
    const m = a.grup(-0.1, 0, -0.1);
    maket(m, 'cat', 'genteng', 2);
    m.kotak(0.62, 1.24, 0.12, -0.45, 0, 0.56, 'batuAlam');
    for (const [x, y] of [
      [0.15, 0.72],
      [0.55, 0.72],
      [0.55, 0.12],
    ] as const) {
      m.kotak(0.3, 0.38, 0.03, x, y, 0.56, 'kayuTua');
      m.kotak(0.24, 0.32, 0.03, x, y + 0.03, 0.57, 'jendela');
    }
    m.kotak(0.24, 0.46, 0.04, 0.12, 0, 0.56, 'kayu');
    m.kotak(0.7, 0.05, 0.4, 0.2, 0.54, 0.72, 'kayuTua');
    a.kotak(0.4, 0.04, 0.8, 0.02, 0.02, 0.95, 'paving');
    a.tanaman(-1.3, 0, 0.8, 0.8);
    a.tanaman(1.3, 0, -0.6, 1);
    a.tanaman(1.25, 0, 0.9, 0.6);
  },
  'gambar-struktur': (a) => {
    lahan(a, 2.6, 2.2, 'krem');
    a.kotak(1.1, 0.25, 1.1, 0, 0, 0, 'beton');
    a.tulangan('y', 2.3, 0.15, [0, 0.2, 0]);
    a.kotak(0.42, 0.75, 0.42, 0, 0.25, 0, 'beton');
    a.tulangan('x', 1.15, 0.12, [0, 1.95, 0]);
    a.kotak(0.65, 0.36, 0.36, 0.85, 1.77, 0, 'beton');
    a.tulangan('z', 1, 0.12, [0, 1.95, 0]);
  },
  rab: {
    el: 0.5,
    buat: (a) => {
      alas(a, 3.6, 2.6, 'kayuTerang');
      a.kotak(1.75, 0.08, 2.2, -0.75, 0, 0, 'putih');
      kertas(a, 1.7, 2.15, [-0.75, 0.085, 0], true, (x, W, H) => {
        x.font = '700 62px sans-serif';
        x.fillText('RAB', 70, 110);
        const isi = ['Pondasi', 'Struktur', 'Dinding', 'Atap', 'Lantai', 'Cat', 'Listrik', 'Air'];
        x.font = '500 46px sans-serif';
        x.lineWidth = 3;
        isi.forEach((t, i) => {
          const y = 230 + i * 118;
          x.strokeRect(70, y - 70, W - 140, 118);
          x.fillText(t, 100, y + 8);
          x.fillText(i < 2 || i === 7 ? 'm³' : 'm²', 520, y + 8);
          x.fillRect(690, y - 20, 190 - (i % 3) * 40, 16);
        });
        x.strokeRect(490, 160, 0, 944);
        x.strokeRect(650, 160, 0, 944);
        x.fillRect(70, H - 90, W - 140, 12);
      });
      (['batuTua', 'beton', 'bata', 'genteng', 'granit'] as const).forEach((b, i) =>
        a.kotak(0.24, [0.7, 1.35, 0.95, 0.8, 0.5][i]!, 0.5, 0.42 + i * 0.3, 0, -0.35, b),
      );
      a.kotak(0.55, 0.06, 0.8, 0.85, 0, 0.65, 'hitam');
      a.kotak(0.45, 0.02, 0.17, 0.85, 0.06, 0.4, 'daunMuda');
      tiap(9, (i) =>
        a.kotak(
          0.1,
          0.03,
          0.09,
          0.7 + (i % 3) * 0.15,
          0.06,
          0.62 + Math.floor(i / 3) * 0.14,
          'krem',
        ),
      );
    },
  },
  'jadwal-kerja': {
    az: 0.4,
    el: 0.22,
    buat: (a) => {
      papanGambar(a, (x, W, H) => {
        x.lineWidth = 2;
        tiap(9, (i) => x.strokeRect(230 + i * 90, 60, 0, H - 120));
        x.font = '600 34px sans-serif';
        ['Pondasi', 'Struktur', 'Dinding', 'Atap', 'Finishing'].forEach((t, i) =>
          x.fillText(t, 40, 140 + i * 115),
        );
      });
      (['batuTua', 'beton', 'bata', 'bubungan', 'catHangat'] as const).forEach((b, i) =>
        a.kotak(
          [0.5, 0.75, 0.75, 0.5, 0.75][i]!,
          0.17,
          0.09,
          [-0.52, -0.12, 0.35, 0.75, 1][i]!,
          1.92 - i * 0.33,
          0.09,
          b,
        ),
      );
    },
  },

  /* Tanah & pondasi */
  'pembersihan-lahan': (a) => {
    lahan(a, 3.8, 3);
    a.kotak(1.6, 0.03, 2.96, -1.08, 0, 0, 'rumput');
    a.tanaman(-1.4, 0, -0.8, 1);
    tiap(9, (i) =>
      a.bola(
        0.13 + (i % 3) * 0.03,
        -0.8 + (i % 3) * 0.2,
        0.08 + (i % 2) * 0.1,
        0.5 + (i % 4) * 0.18,
        i % 2 ? 'daun' : 'daunMuda',
        0,
      ),
    );
    const g = a.grup(0.75, 0, -0.1, -0.4);
    g.kotak(0.75, 0.3, 1, 0, 0.28, 0, 'kuning');
    for (const s of [-1, 1]) {
      g.kotak(0.18, 0.26, 1.2, s * 0.42, 0.02, 0, 'hitam');
    }
    g.kotak(0.42, 0.5, 0.45, -0.12, 0.58, 0.1, 'kuning');
    g.kotak(0.44, 0.3, 0.3, -0.12, 0.7, 0.2, 'kaca');
    g.batang([0.2, 0.6, 0.3], [0.2, 1.4, 0.9], 0.06, 'kuning');
    g.batang([0.2, 1.4, 0.9], [0.2, 0.6, 1.4], 0.05, 'kuning');
    g.kotak(0.4, 0.28, 0.26, 0.2, 0.3, 1.38, 'abu');
  },
  bowplank: (a) => {
    lahan(a, 3.8, 3.1);
    const [X, Z] = [1.6, 1.25];
    for (const x of [-X, 0, X])
      for (const z of [-Z, Z]) a.kotak(0.07, 0.75, 0.07, x, -0.05, z, 'kayu');
    for (const x of [-X, X]) a.kotak(0.07, 0.75, 0.07, x, -0.05, 0, 'kayu');
    for (const z of [-Z, Z]) a.kotak(2 * X + 0.2, 0.15, 0.03, 0, 0.52, z, 'papan');
    for (const x of [-X, X]) a.kotak(0.03, 0.15, 2 * Z + 0.1, x, 0.52, 0, 'papan');
    for (const z of [-0.8, 0, 0.8]) a.batang([-X, 0.68, z], [X, 0.68, z], 0.012, 'oranye');
    for (const x of [-1.1, 0.2, 1.1]) a.batang([x, 0.68, -Z], [x, 0.68, Z], 0.012, 'oranye');
    a.batang([1.1, 0.68, 0.8], [1.1, 0.2, 0.8], 0.006, 'hitam');
    a.tabung(0.005, 0.14, 1.1, 0.08, 0.8, 'krom', 0.05);
  },
  'urugan-pasir': (a) => {
    lubangGalian(a, 1.1, 2.8, 0.8);
    a.kotak(1.1, 0.16, 2.8, 0, -0.8, 0, 'pasir');
    a.tabung(0.75, 0.6, 1.1, 0, -0.6, 'pasir', 0.04);
    const g = a.grup(-1.05, 0.02, 0.3, 0.5);
    g.batang([0, 0.3, 0], [0.5, 1.05, 0], 0.025, 'kayu');
    g.kotak(0.3, 0.04, 0.34, -0.1, 0.12, 0, 'abu').rotation.z = 0.8;
  },
  'lantai-kerja': (a) => {
    lubangGalian(a, 1.5, 1.5, 0.75);
    a.kotak(1.5, 0.1, 1.5, 0, -0.75, 0, 'pasir');
    a.kotak(1.46, 0.09, 1.46, 0, -0.65, 0, 'beton');
    a.kotak(0.5, 0.06, 0.12, 1.1, 0.02, 0.7, 'kayu');
    a.tabung(0.16, 0.3, -1.2, 0, 0.7, 'hitam', 0.2);
    a.tabung(0.18, 0.02, -1.2, 0.27, 0.7, 'beton');
  },
  'pondasi-batu-kali': (a) => {
    lubangGalian(a, 1.35, 2.8, 0.85);
    a.kotak(1.35, 0.12, 2.8, 0, -0.85, 0, 'pasir');
    tiap(4, (j) => {
      const w = 1.02 - j * 0.15;
      const g = a.grup(0, -0.72 + j * 0.24, 0);
      batuan(g, w, 0.24, 2.6, 0, 0.3);
      g.kotak(w * 0.62, 0.24, 2.6, 0, 0, 0, 'plester');
    });
    a.kotak(0.32, 0.26, 1.3, 0, 0.26, -0.72, 'beton');
    a.tulangan('z', 1.35, 0.1, [0, 0.4, -0.1], 0.16);
  },
  'pondasi-telapak': (a) => {
    lubangGalian(a, 1.7, 1.9, 1);
    a.kotak(1.7, 0.08, 1.9, 0, -1, 0, 'beton');
    tiap(7, (i) => {
      const t = -0.6 + i * 0.2;
      a.batang([t, -0.82, -0.7], [t, -0.82, 0.7], 0.018, 'besi');
      a.batang([-0.7, -0.79, t], [0.7, -0.79, t], 0.018, 'besi');
    });
    a.kotak(1.35, 0.3, 0.72, 0, -0.92, -0.32, 'beton');
    a.kotak(0.4, 0.75, 0.4, 0, -0.62, 0, 'beton');
    a.tulangan('y', 1.5, 0.13, [0, -0.6, 0]);
  },
  'urugan-tanah': (a) => {
    a.kotak(3.6, 0.3, 2.8, 0, -0.3, 0, 'tanah');
    batuan(a, 3, 0.45, 0.22, 0, 0.26);
    a.grup(0, 0, -0.65).kotak(2.8, 0.4, 1.2, 0, 0, 0, 'galian');
    a.kotak(1.6, 0.42, 1.2, -0.6, 0, -0.65, 'tanah');
    a.tabung(0.7, 0.55, 0.7, 0.36, -0.7, 'tanah', 0.05);
    const g = a.grup(0.6, 0, 0.75, 0.3);
    g.kotak(0.7, 0.3, 0.5, 0, 0.35, 0, 'kuning');
    g.kotak(0.6, 0.12, 0.42, 0, 0.6, 0, 'tanah');
    g.tabung(0.17, 0.08, 0.5, 0.16, 0, 'hitam').rotation.x = Math.PI / 2;
    for (const z of [-0.2, 0.2]) g.batang([-0.3, 0.4, z], [-1, 0.5, z], 0.025, 'hitam');
  },
  'pemadatan-tanah': (a) => {
    lahan(a, 3.4, 2.6);
    a.kotak(1.5, 0.03, 2.4, -0.85, 0, 0, 'galian');
    a.kotak(1.5, 0.12, 2.4, 0.85, 0, 0, 'tanah');
    const g = a.grup(-0.25, 0.03, 0.2, -0.3);
    g.kotak(0.5, 0.08, 0.36, 0, 0, 0, 'abu');
    g.tabung(0.13, 0.4, 0, 0.08, 0, 'hitam');
    g.kotak(0.34, 0.4, 0.3, 0, 0.48, 0, 'kuning');
    g.batang([-0.1, 0.8, 0.16], [-0.65, 1, 0.16], 0.025, 'hitam');
    g.batang([-0.1, 0.8, -0.16], [-0.65, 1, -0.16], 0.025, 'hitam');
    g.batang([-0.65, 1, -0.16], [-0.65, 1, 0.16], 0.025, 'hitam');
    orang(a, -1.15, 0.35);
  },
  'dinding-penahan': (a) => {
    a.kotak(3.4, 0.25, 2.8, 0, -0.25, 0, 'tanah');
    a.kotak(3.2, 1.45, 1.1, 0, 0, -0.8, 'tanah');
    a.kotak(3.2, 0.04, 1.1, 0, 1.45, -0.8, 'rumput');
    tiap(5, (j) => {
      const g = a.grup(0, j * 0.29, -0.08 - j * 0.03);
      batuan(g, 3.1, 0.29, 0.34 - j * 0.03, 0, 0.32);
      g.kotak(3.1, 0.29, 0.14, 0, 0, 0, 'plester');
    });
    a.kotak(3.25, 0.1, 0.42, 0, 1.45, -0.17, 'beton');
    for (const x of [-1, 0, 1]) a.batang([x, 0.45, -0.1], [x, 0.4, 0.32], 0.06, 'pipaPutih', 14);
    a.tanaman(-1, 1.45, -0.9, 0.7);
  },
  'septic-tank': (a) => {
    a.kotak(3.6, 0.2, 2.4, 0, -1.7, 0, 'tanah');
    a.kotak(3.6, 1.5, 0.35, 0, -1.5, -1.02, 'tanah');
    for (const s of [-1, 1]) a.kotak(0.4, 1.5, 2.05, s * 1.6, -1.5, 0.17, 'tanah');
    a.kotak(3.6, 0.04, 0.35, 0, 0, -1.02, 'rumput');
    a.kotak(2.2, 0.1, 1.2, 0, -1.5, -0.1, 'beton');
    a.kotak(2.2, 1.2, 0.12, 0, -1.4, -0.66, 'bata');
    for (const x of [-1.04, 0.2, 1.04])
      a.kotak(0.12, x === 0.2 ? 0.95 : 1.2, 1.1, x, -1.4, -0.1, 'bata');
    a.kotak(1.14, 0.75, 1, -0.42, -1.4, -0.1, 'air');
    a.kotak(0.72, 0.6, 1, 0.62, -1.4, -0.1, 'air');
    a.kotak(1.3, 0.1, 1.25, -0.5, -0.2, -0.1, 'beton');
    a.pipa(
      [
        [-1.75, -0.35, -0.1],
        [-0.85, -0.42, -0.1],
        [-0.85, -0.7, -0.1],
      ],
      0.06,
      'pipaCokelat',
    );
    a.pipa(
      [
        [0.95, -0.7, -0.1],
        [1.75, -0.75, -0.1],
      ],
      0.06,
      'pipaCokelat',
    );
    a.pipa(
      [
        [-0.3, -0.1, -0.1],
        [-0.3, 0.7, -0.1],
      ],
      0.045,
      'pipaPutih',
    );
  },
  'sumur-resapan': (a) => {
    lubangGalian(a, 1.5, 1.6, 1.5, 3, 2.6);
    tiap(4, (i) => a.tabung(0.62, 0.33, 0, -1.2 + i * 0.36, 0, 'beton'));
    a.tabung(0.7, 0.3, 0, -1.5, 0, 'batuTerang');
    batuan(a, 1.3, 0.2, 1.3, -1.5, 0.22);
    a.tabung(0.72, 0.09, 0, 0.24, 0, 'beton');
    a.batang([-0.12, 0.38, 0], [0.12, 0.38, 0], 0.02, 'besi');
    a.pipa(
      [
        [-1.4, 0.75, -0.9],
        [-1.4, 0.1, -0.9],
        [-0.6, 0.02, -0.2],
      ],
      0.06,
      'pipaPutih',
    );
  },

  /* Struktur */
  'bekisting-kolom': (a) => {
    lahan(a, 2.6, 2.4, 'beton');
    a.tulangan('y', 2.7, 0.14, [0, 0, 0]);
    for (const s of [-1, 1]) {
      a.kotak(0.04, 1.8, 0.5, s * 0.24, 0, 0, 'papan');
      a.kotak(0.44, 1.8, 0.04, 0, 0, s * 0.24, 'papan');
    }
    for (const y of [0.25, 0.8, 1.35])
      for (const s of [-1, 1]) {
        a.kotak(0.07, 0.1, 0.85, s * 0.3, y, 0, 'kayu');
        a.kotak(0.85, 0.1, 0.07, 0, y + 0.1, s * 0.3, 'kayu');
      }
    a.batang([0.32, 1.4, 0], [1.15, 0, 0], 0.035, 'kayu');
    a.batang([0, 1.4, 0.32], [0, 0, 1.05], 0.035, 'kayu');
    a.batang([-0.32, 1.4, 0], [-1.15, 0, 0], 0.035, 'kayu');
  },
  'kolom-beton': (a) => {
    lahan(a, 3.2, 2.4, 'beton');
    for (const x of [-1.05, 0, 1.05]) {
      const h = x < 0 ? 2.1 : x ? 0.7 : 1.45;
      a.kotak(0.36, h, 0.36, x, 0, 0, 'beton');
      a.tulangan('y', 2.75 - h, 0.12, [x, h, 0], 0.17);
    }
  },
  'balok-lantai': (a) => {
    for (const x of [-1.4, 1.4])
      for (const z of [-0.9, 0.9]) a.kotak(0.3, 1.5, 0.3, x, 0, z, 'beton');
    for (const z of [-0.9, 0.9]) a.kotak(3.1, 0.38, 0.24, 0, 1.5, z, 'beton');
    for (const x of [-1.4, 0, 1.4]) a.kotak(0.22, 0.34, 1.8, x, 1.52, 0, 'beton');
    for (const x of [-1.4, 1.4])
      for (const z of [-0.9, 0.9]) a.tulangan('y', 0.6, 0.1, [x, 1.88, z]);
    lahan(a, 3.6, 2.6, 'beton');
  },
  'pelat-lantai': (a) => {
    for (const x of [-1.45, 1.45])
      for (const z of [-1, 1]) a.kotak(0.24, 1, 0.24, x, 0, z, 'beton');
    a.kotak(3.2, 0.05, 2.3, 0, 1, 0, 'papan');
    a.kotak(1.7, 0.16, 2.24, -0.75, 1.05, 0, 'beton');
    tiap(8, (i) =>
      a.batang([0.1, 1.13, -1.05 + i * 0.3], [1.55, 1.13, -1.05 + i * 0.3], 0.014, 'besi'),
    );
    tiap(6, (i) =>
      a.batang([0.25 + i * 0.25, 1.15, -1.1], [0.25 + i * 0.25, 1.15, 1.1], 0.014, 'besi'),
    );
    for (const x of [-0.7, 0.7])
      for (const z of [-0.6, 0.6]) a.batang([x, 0, z], [x, 1, z], 0.045, 'kayu');
    lahan(a, 3.6, 2.7, 'beton');
  },
  'tangga-beton': {
    az: 0.75,
    buat: (a) => {
      lahan(a, 3.6, 2.2, 'beton');
      const [n, t, i0] = [9, 0.19, 0.28];
      tiap(n, (i) =>
        a.kotak(
          i0,
          t * (i + 1) - Math.max(0, i - 1) * t * 0.86,
          1.1,
          -1.25 + i * i0,
          Math.max(0, i - 1) * t * 0.86,
          0,
          'beton',
        ),
      );
      a.kotak(0.55, 0.16, 1.1, -1.25 + n * i0 + 0.13, n * t - 0.16, 0, 'beton');
      a.kotak(0.2, n * t - 0.16, 1.1, 1.5, 0, 0, 'batako');
    },
  },
  'kolom-praktis': (a) => {
    lahan(a, 3.2, 1.4, 'beton');
    for (const s of [-1, 1]) {
      const g = a.grup(s * 0.83, 0, 0);
      pasanganBata(g, 1.3, 1.9, 0.18, [0.3, 0.19], 'batako', false);
    }
    a.kotak(0.17, 1.1, 0.2, 0, 0, 0, 'beton');
    a.tulangan('y', 1.3, 0.05, [0, 1, 0], 0.15);
    for (const y of [0.55, 1.1, 1.6]) a.batang([-0.45, y, 0.03], [0.45, y, 0.03], 0.012, 'besi');
    a.kotak(3, 0.16, 0.2, 0, -0.02, 0, 'beton');
  },
  'balok-latei': (a) => {
    lahan(a, 3.2, 1.3, 'beton');
    dindingLubang(a, 3, 2.3, 0.18, 1.2, 0.75, 1.75, 'batako');
    a.kotak(1.75, 0.17, 0.22, 0, 1.74, 0, 'beton');
    a.kotak(1.35, 0.07, 0.3, 0, 0.7, 0.03, 'beton');
    kusenJendela(a, 1.2, 1, 0.76, 0);
  },
  'kanopi-beton': (a) => {
    lahan(a, 3.2, 2.4, 'beton');
    const g = a.grup(0, 0, -0.7);
    dindingLubang(g, 3, 2.7, 0.18, 1, 0, 2.05, 'plester');
    g.kotak(0.86, 1.98, 0.06, 0, 0, 0, 'kayu');
    a.kotak(2, 0.14, 1.15, 0, 2.2, -0.05, 'beton');
    a.kotak(2, 0.24, 0.1, 0, 2.2, 0.55, 'beton');
    for (const x of [-0.6, 0.6]) a.batang([x, 0, 0.35], [x, 2.2, 0.35], 0.04, 'kayu');
  },
  perancah: (a) => {
    lahan(a, 3.4, 2);
    for (const x of [-1.2, 0, 1.2])
      for (const z of [-0.4, 0.4]) a.batang([x, 0, z], [x, 2.6, z], 0.04, 'baja');
    for (const y of [0.5, 1.3, 2.2]) {
      for (const z of [-0.4, 0.4]) a.batang([-1.3, y, z], [1.3, y, z], 0.032, 'baja');
      for (const x of [-1.2, 0, 1.2]) a.batang([x, y, -0.45], [x, y, 0.45], 0.032, 'baja');
    }
    a.batang([-1.2, 0.5, 0.42], [0, 1.3, 0.42], 0.025, 'baja');
    a.batang([1.2, 0.5, 0.42], [0, 1.3, 0.42], 0.025, 'baja');
    for (const z of [-0.25, 0, 0.25]) a.kotak(2.5, 0.05, 0.22, 0, 1.33, z, 'papan');
    const g = a.grup(0.45, 1.38, 0);
    orang(g, 0, 0);
  },

  /* Dinding & bukaan */
  'pasangan-bata-merah': (a) => {
    lahan(a, 3, 1.4, 'beton');
    pasanganBata(a, 2.6, 1.9, 0.16, [0.26, 0.1], 'bataSatuan');
  },
  'pasangan-batako': (a) => {
    lahan(a, 3.2, 1.6, 'beton');
    pasanganBata(a, 2.8, 1.9, 0.2, [0.4, 0.2], 'abu');
    tiap(3, (i) => a.kotak(0.38, 0.18, 0.2, 0.75 + (i % 2) * 0.42, i > 1 ? 0.18 : 0, 0.5, 'abu'));
  },
  'bata-ringan': (a) => {
    lahan(a, 3.2, 1.6, 'beton');
    pasanganBata(a, 3, 1.8, 0.18, [0.6, 0.22], 'putih');
    tiap(4, (i) => a.kotak(0.58, 0.2, 0.18, 0.85, i * 0.205, 0.5, 'putih'));
  },
  'plesteran-dinding': (a) => {
    lahan(a, 3, 1.5, 'beton');
    a.kotak(2.7, 2, 0.16, 0, 0, 0, 'batako');
    a.kotak(1.55, 2, 0.04, -0.57, 0, 0.1, 'plester');
    a.kotak(0.55, 1.1, 0.04, 0.47, 0, 0.1, 'plester');
    const g = a.grup(0.55, 1.35, 0.2, 0);
    g.kotak(0.42, 0.16, 0.02, 0, 0, 0, 'krom');
    g.batang([0, 0.08, 0.02], [0, 0.08, 0.14], 0.02, 'kayu');
    a.tabung(0.17, 0.3, 1, 0, 0.45, 'hitam', 0.21);
    a.tabung(0.19, 0.03, 1, 0.28, 0.45, 'plester');
  },
  'acian-dinding': (a) => {
    lahan(a, 3, 1.5, 'beton');
    a.kotak(2.7, 2, 0.14, 0, 0, 0, 'batako');
    a.kotak(2, 2, 0.05, -0.35, 0, 0.09, 'plester');
    a.kotak(1.2, 2, 0.04, -0.75, 0, 0.13, 'aci');
    a.kotak(0.5, 0.13, 0.02, 0, 1.1, 0.18, 'krom').rotation.z = 0.4;
    a.kotak(0.14, 0.05, 0.08, 0, 1.13, 0.22, 'kayu').rotation.z = 0.4;
  },
  'dinding-roster': (a) => {
    lahan(a, 3, 1.4, 'granit');
    for (const s of [-1, 1]) a.kotak(0.3, 2.2, 0.24, s * 1.3, 0, 0, 'cat');
    a.kotak(2.9, 0.16, 0.26, 0, 2.2, 0, 'cat');
    const n = 0.44;
    tiap(5, (i) =>
      tiap(5, (j) => {
        const [x, y] = [-0.92 + i * 0.46, j * n];
        for (const s of [-1, 1]) {
          a.kotak(0.44, 0.05, 0.16, x, y + (s > 0 ? n - 0.055 : 0), 0, 'catHangat');
          a.kotak(0.05, n - 0.01, 0.16, x + s * 0.2, y, 0, 'catHangat');
          a.batang(
            [x - 0.18, y + n / 2 - s * 0.18, 0],
            [x + 0.18, y + n / 2 + s * 0.18, 0],
            0.03,
            'catHangat',
            4,
          );
        }
      }),
    );
  },
  'partisi-gipsum': (a) => {
    lahan(a, 3.2, 1.6, 'keramik');
    for (const y of [0, 2.13]) a.kotak(2.9, 0.07, 0.12, 0, y, 0, 'baja');
    tiap(7, (i) => a.kotak(0.05, 2.1, 0.1, -1.42 + i * 0.473, 0.04, 0, 'baja'));
    a.kotak(1.42, 2.2, 0.03, -0.74, 0, 0.08, 'putih');
    a.kotak(0.95, 1.1, 0.03, 0.46, 0, 0.08, 'putih');
    a.kotak(2.9, 2.2, 0.03, 0, 0, -0.08, 'putih');
    a.kotak(1, 1.3, 0.03, 1, 0.02, 0.55, 'putih').rotation.x = -0.25;
  },
  'kusen-kayu': (a) => {
    lahan(a, 3, 1.4, 'granit');
    const g = a.grup(-0.75, 0, 0);
    for (const x of [-0.5, 0.5]) g.kotak(0.1, 2.2, 0.17, x, 0, 0, 'kayu');
    g.kotak(1.2, 0.1, 0.17, 0, 2.15, 0, 'kayu');
    g.kotak(1, 0.08, 0.17, 0, 1.75, 0, 'kayu');
    const j = a.grup(0.75, 0.6, 0);
    for (const x of [-0.6, 0, 0.6]) j.kotak(0.09, 1.3, 0.17, x, 0, 0, 'kayu');
    for (const y of [0, 1.25]) j.kotak(1.4, 0.09, 0.17, 0, y, 0, 'kayu');
    for (const x of [0.25, 1.25]) a.kotak(0.1, 0.6, 0.5, x, 0, 0, 'papan');
  },
  'pintu-panel': (a) => {
    lahan(a, 2.8, 2, 'granit');
    dindingLubang(a, 2.6, 2.6, 0.18, 1.1, 0, 2.2, 'cat');
    for (const x of [-0.51, 0.51]) a.kotak(0.09, 2.2, 0.24, x, 0, 0, 'kayuTua');
    a.kotak(1.1, 0.09, 0.24, 0, 2.12, 0, 'kayuTua');
    const g = a.grup(-0.46, 0, 0.08, -0.75);
    g.kotak(0.92, 2.1, 0.06, 0.46, 0.01, 0, 'kayu');
    for (const [y, h] of [
      [0.2, 0.75],
      [1.12, 0.8],
    ] as const)
      for (const x of [0.27, 0.66]) g.kotak(0.27, h, 0.09, x, y, 0, 'kayuTua');
    g.batang([0.83, 1, 0.1], [0.7, 1, 0.1], 0.02, 'krom');
    g.bola(0.04, 0.84, 1, 0.07, 'krom', 2);
  },
  'jendela-kaca': (a) => {
    lahan(a, 3, 1.6, 'granit');
    dindingLubang(a, 2.8, 2.5, 0.18, 1.5, 0.8, 2.1, 'cat');
    for (const x of [-0.71, 0, 0.71]) a.kotak(0.08, 1.3, 0.22, x, 0.8, 0, 'kayuTua');
    for (const y of [0.8, 2.02]) a.kotak(1.5, 0.08, 0.22, 0, y, 0, 'kayuTua');
    a.kotak(1.7, 0.07, 0.36, 0, 0.74, 0.06, 'granit');
    for (const s of [-1, 1]) {
      const g = a.grup(s * 0.68, 0.88, 0.1, s > 0 ? Math.PI + 0.6 : -0.6);
      for (const x of [0.03, 0.6]) g.kotak(0.06, 1.12, 0.05, x, 0, 0, 'kayu');
      for (const y of [0, 1.06]) g.kotak(0.62, 0.06, 0.05, 0.31, y, 0, 'kayu');
      g.kotak(0.54, 1.02, 0.02, 0.31, 0.05, 0, 'kaca');
    }
  },
  'pintu-geser-kaca': (a) => {
    lahan(a, 3.6, 2.4, 'kayu');
    const g = a.grup(0, 0, -0.5);
    dindingLubang(g, 3.4, 2.6, 0.2, 2.6, 0, 2.3, 'cat');
    for (const y of [0, 2.23]) g.kotak(2.6, 0.07, 0.24, 0, y, 0, 'hitam');
    (
      [
        [-0.85, 0.06],
        [-0.55, -0.04],
        [0.9, 0.06],
      ] as const
    ).forEach(([x, z]) => {
      for (const s of [-1, 1]) g.kotak(0.05, 2.16, 0.05, x + s * 0.4, 0.07, z, 'hitam');
      for (const y of [0.07, 2.17]) g.kotak(0.85, 0.06, 0.05, x, y, z, 'hitam');
      g.kotak(0.76, 2.06, 0.02, x, 0.12, z, 'kaca');
    });
    a.tanaman(1.35, 0, 0.6, 0.9);
  },
  'dinding-batu-alam': (a) => {
    lahan(a, 3.2, 1.6, 'granit');
    a.kotak(2.9, 2.2, 0.16, 0, 0, 0, 'plester');
    tiap(11, (j) => {
      const g = a.grup(-0.35, j * 0.2, 0.12);
      let x = -1.1;
      tiap(5, (i) => {
        const w = 0.34 + ((i * 5 + j * 3) % 4) * 0.08;
        if (x + w > 1.15) return;
        g.kotak(
          w - 0.02,
          0.18,
          0.07 + ((i + j * 2) % 3) * 0.025,
          x + w / 2,
          0,
          0,
          (['batuTerang', 'abu', 'batu', 'catHangat'] as const)[(i * 3 + j) % 4]!,
        );
        x += w;
      });
    });
    a.tanaman(1.2, 0, 0.5, 0.75);
  },
  'pagar-tembok': (a) => {
    lahan(a, 4, 2);
    a.kotak(3.96, 0.02, 1.96, 0, 0, 0, 'rumput');
    for (const x of [-1.8, -0.55, 0.75, 1.8]) {
      a.kotak(0.3, 1.5, 0.3, x, 0, 0, 'batuAlam');
      a.kotak(0.38, 0.08, 0.38, x, 1.5, 0, 'cat');
    }
    for (const [x, w] of [
      [-1.17, 0.96],
      [1.28, 0.76],
    ] as const) {
      a.kotak(w, 0.75, 0.16, x, 0, 0, 'cat');
      tiap(Math.round(w / 0.14), (i) =>
        a.kotak(0.03, 0.55, 0.03, x - w / 2 + 0.07 + i * 0.14, 0.75, 0, 'hitam'),
      );
      a.kotak(w, 0.04, 0.04, x, 1.28, 0, 'hitam');
    }
    for (const y of [0.08, 1.2]) a.kotak(1, 0.05, 0.05, 0.1, y, 0, 'hitam');
    tiap(8, (i) => a.kotak(0.09, 1.1, 0.03, -0.35 + i * 0.128, 0.12, 0, 'kayu'));
    a.kotak(1, 0.03, 0.85, 0.1, 0, 0.55, 'paving');
  },

  /* Atap & plafon */
  'rangka-baja-ringan': (a) => rangkaAtap(a, 'baja', 0.035),
  'rangka-kayu': (a) => {
    rangkaAtap(a, 'kayu', 0.065, 3, 1.1);
    for (const s of [-1, 1])
      for (const k of [0.2, 0.55])
        a.batang(
          [s * 1.75 * (1 - k), 0.12 + 1.1 * k, -1.4],
          [s * 1.75 * (1 - k), 0.12 + 1.1 * k, 1.4],
          0.05,
          'kayuTua',
        );
    a.batang([0, 1.2, -1.4], [0, 1.2, 1.4], 0.06, 'kayuTua');
  },
  genteng: {
    az: 0.4,
    el: 0.5,
    buat: (a) => {
      const g = a.grup(0, 0, 0);
      g.g.rotation.x = 0.5;
      tiap(5, (i) => g.kotak(3.2, 0.05, 0.05, 0, 0.0, -1.1 + i * 0.5, 'kayu'));
      for (const x of [-1.4, 0, 1.4]) g.kotak(0.08, 0.1, 2.6, x, -0.1, 0, 'baja');
      tiap(6, (j) =>
        tiap(j < 2 ? 5 : 10, (i) => {
          const [x, z] = [-1.4 + i * 0.31, 1.1 - j * 0.38];
          const m = g.tabung(
            0.17,
            0.46,
            x,
            0.05 + 0.0,
            z,
            i % 3 ? 'bubungan' : 'gentengTua',
            0.155,
            12,
          );
          m.rotation.x = Math.PI / 2 + 0.07;
          m.position.z = z - 0.23;
          m.scale.z = 0.55;
        }),
      );
    },
  },
  'atap-metal': {
    az: 0.45,
    el: 0.5,
    buat: (a) => {
      const g = a.grup(0, 0, 0);
      g.g.rotation.x = 0.42;
      tiap(4, (i) => g.kotak(3.2, 0.07, 0.05, 0, -0.08, -1.05 + i * 0.7, 'baja'));
      tiap(4, (k) => {
        const x = -1.2 + k * 0.8;
        const d = k === 3 ? 1.4 : 2.5;
        g.kotak(0.8, 0.025, d, x, 0, k === 3 ? -0.55 : 0, 'metal');
        tiap(4, (i) =>
          g.kotak(0.06, 0.06, d, x - 0.3 + i * 0.2, 0.015, k === 3 ? -0.55 : 0, 'metal'),
        );
      });
    },
  },
  'atap-pelana': (a) => {
    alas(a, 3, 2.4);
    const g = a.grup();
    maket(g, 'cat', 'genteng', 1);
    g.g.scale.setScalar(1.4);
  },
  'atap-limasan': (a) => {
    alas(a, 3.2, 2.6);
    a.kotak(2.2, 0.8, 1.5, 0, 0, 0, 'cat');
    const [w, d, y, t] = [1.45, 1.1, 0.72, 0.8];
    a.bidang(
      [
        [-w, y, d],
        [w, y, d],
        [0.4, y + t, 0],
        [-0.4, y + t, 0],
      ],
      'genteng',
    );
    a.bidang(
      [
        [w, y, -d],
        [-w, y, -d],
        [-0.4, y + t, 0],
        [0.4, y + t, 0],
      ],
      'genteng',
    );
    a.bidang(
      [
        [w, y, d],
        [w, y, -d],
        [0.4, y + t, 0],
      ],
      'genteng',
    );
    a.bidang(
      [
        [-w, y, -d],
        [-w, y, d],
        [-0.4, y + t, 0],
      ],
      'genteng',
    );
    a.batang([-0.4, y + t, 0], [0.4, y + t, 0], 0.05, 'bubungan');
    for (const s of [-1, 1])
      for (const q of [-1, 1]) a.batang([s * 0.4, y + t, 0], [s * w, y, q * d], 0.045, 'bubungan');
    a.kotak(0.4, 0.55, 0.04, 0, 0, 0.75, 'kayu');
  },
  'talang-air': (a) => {
    a.kotak(2.6, 1.7, 0.16, 0, 0, -0.5, 'cat');
    lahan(a, 3, 2, 'paving');
    a.bidang(
      [
        [-1.45, 1.6, 0.25],
        [1.45, 1.6, 0.25],
        [1.45, 2.25, -0.85],
        [-1.45, 2.25, -0.85],
      ],
      'genteng',
    );
    a.kotak(2.95, 0.03, 0.2, 0, 1.42, 0.36, 'putih');
    for (const z of [0.26, 0.46]) a.kotak(2.95, 0.17, 0.02, 0, 1.42, z, 'putih');
    a.kotak(0.02, 0.17, 0.2, 1.47, 1.42, 0.36, 'putih');
    a.pipa(
      [
        [1.2, 1.44, 0.36],
        [1.2, 1.2, 0.3],
        [1.2, 1, -0.33],
        [1.2, 0.1, -0.33],
      ],
      0.055,
      'pipaPutih',
    );
  },
  bubungan: {
    az: 0.7,
    buat: (a) => {
      for (const s of [-1, 1])
        a.bidang(
          s > 0
            ? [
                [-1.5, 0, 1.3],
                [1.5, 0, 1.3],
                [1.5, 0.95, 0],
                [-1.5, 0.95, 0],
              ]
            : [
                [1.5, 0, -1.3],
                [-1.5, 0, -1.3],
                [-1.5, 0.95, 0],
                [1.5, 0.95, 0],
              ],
          'genteng',
        );
      tiap(6, (i) => {
        const m = a.tabung(0.19, 0.6, 0, 0, 0, 'bubungan', 0.165, 14);
        m.rotation.z = -Math.PI / 2;
        m.position.set(-1.55 + i * 0.5, 0.92, 0);
      });
      a.kotak(3, 0.1, 0.24, 0, 0.84, 0, 'plester');
    },
  },
  'aluminium-foil': {
    az: 0.45,
    el: 0.5,
    buat: (a) => {
      const g = a.grup();
      g.g.rotation.x = 0.45;
      for (const x of [-1.4, -0.45, 0.45, 1.4]) g.kotak(0.08, 0.12, 2.5, x, -0.12, 0, 'baja');
      g.kotak(3, 0.02, 1.9, 0, 0, 0.3, 'foil');
      const m = g.tabung(0.16, 3, 0, 0, 0, 'foil');
      m.rotation.z = Math.PI / 2;
      m.position.set(1.5, 0.14, -0.7);
      tiap(4, (i) => g.kotak(3, 0.05, 0.05, 0, 0.02, 1.1 - i * 0.38, 'kayu'));
      tiap(5, (i) => {
        const t = g.tabung(0.16, 0.4, 0, 0, 0, 'bubungan', 0.15, 12);
        t.rotation.x = Math.PI / 2;
        t.position.set(-1.3 + i * 0.3, 0.1, 0.8);
        t.scale.z = 0.55;
      });
    },
  },
  'plafon-gipsum': {
    az: 0.5,
    el: -0.42,
    buat: (a) => {
      a.kotak(3.4, 1, 0.12, 0, 1.3, -1.2, 'cat');
      a.kotak(0.12, 1, 2.4, -1.7, 1.3, 0, 'cat');
      a.kotak(2.1, 0.04, 2.3, -0.6, 2.25, 0, 'putih');
      tiap(5, (i) => a.kotak(0.06, 0.07, 2.4, -1.4 + i * 0.75, 2.3, 0, 'baja'));
      for (const z of [-1, -0.35, 0.35, 1]) a.kotak(3.3, 0.05, 0.05, 0, 2.37, z, 'baja');
      for (const x of [-1.1, -0.1])
        for (const z of [-0.5, 0.5]) a.tabung(0.11, 0.02, x, 2.235, z, 'lampu');
      a.kotak(2.2, 0.09, 0.09, -0.55, 2.16, -1.1, 'krem');
      a.kotak(0.09, 0.09, 2.2, -1.6, 2.16, 0, 'krem');
    },
  },
  'drop-ceiling': {
    az: 0.45,
    el: -0.42,
    buat: (a) => {
      a.kotak(3.6, 1.1, 0.12, 0, 1.45, -1.3, 'catHangat');
      a.kotak(0.12, 1.1, 2.6, -1.8, 1.45, 0, 'catHangat');
      a.kotak(3.6, 0.06, 2.6, 0, 2.5, 0, 'putih');
      for (const z of [-1.05, 1.05]) a.kotak(3.6, 0.12, 0.5, 0, 2.3, z, 'krem');
      for (const x of [-1.55, 1.55]) a.kotak(0.5, 0.12, 1.7, x, 2.3, 0, 'krem');
      for (const z of [-0.78, 0.78]) a.kotak(2.6, 0.03, 0.05, 0, 2.44, z, 'lampu');
      for (const x of [-1.27, 1.27]) a.kotak(0.05, 0.03, 1.6, x, 2.44, 0, 'lampu');
      for (const x of [-1.2, 0, 1.2])
        for (const z of [-1.05, 1.05]) a.tabung(0.09, 0.02, x, 2.285, z, 'lampu');
    },
  },
  'plafon-kayu': {
    az: 0.5,
    el: -0.42,
    buat: (a) => {
      a.kotak(3.4, 1, 0.12, 0, 1.35, -1.2, 'cat');
      a.kotak(0.12, 1, 2.4, -1.7, 1.35, 0, 'cat');
      tiap(14, (i) =>
        a.kotak(3.3, 0.05, 0.155, 0, 2.3, -1.1 + i * 0.17, i % 3 ? 'kayu' : 'kayuTerang'),
      );
      for (const x of [-0.8, 0.6]) {
        a.batang([x, 1.85, 0], [x, 2.3, 0], 0.01, 'hitam');
        a.bola(0.15, x, 1.74, 0, 'lampu', 2);
      }
    },
  },
  'kanopi-carport': (a) => {
    lahan(a, 3.8, 3, 'paving');
    for (const x of [-1.6, 1.6]) {
      a.kotak(0.1, 2, 0.1, x, 0, 1.2, 'hitam');
      a.kotak(0.1, 2.35, 0.1, x, 0, -1.2, 'hitam');
      a.batang([x, 2, 1.45], [x, 2.35, -1.4], 0.05, 'hitam');
    }
    tiap(6, (i) =>
      a.batang(
        [-1.7, 2.04 + i * 0.062, 1.35 - i * 0.52],
        [1.7, 2.04 + i * 0.062, 1.35 - i * 0.52],
        0.028,
        'hitam',
      ),
    );
    a.bidang(
      [
        [-1.8, 2.08, 1.5],
        [1.8, 2.08, 1.5],
        [1.8, 2.45, -1.45],
        [-1.8, 2.45, -1.45],
      ],
      'metal',
    );
    const g = a.grup(0, 0, 0);
    g.kotak(1.15, 0.34, 2.3, 0, 0.2, 0, 'cat');
    g.kotak(1, 0.32, 1.2, 0, 0.54, -0.1, 'jendela');
    g.kotak(0.96, 0.04, 1.05, 0, 0.86, -0.1, 'cat');
    for (const x of [-0.56, 0.56])
      for (const z of [-0.72, 0.72]) {
        const r = g.tabung(0.2, 0.12, x, 0.2, z, 'hitam');
        r.rotation.z = Math.PI / 2;
        r.position.x = x + 0.06;
      }
  },
  skylight: {
    az: 0.45,
    el: 0.5,
    buat: (a) => {
      const g = a.grup();
      g.g.rotation.x = 0.45;
      const k = (w: number, d: number, x: number, z: number) =>
        g.kotak(w, 0.08, d, x, 0, z, 'genteng');
      k(1, 2.6, -1.1, 0);
      k(1, 2.6, 1.1, 0);
      k(1.2, 0.7, 0, -0.95);
      k(1.2, 0.7, 0, 0.95);
      for (const s of [-1, 1]) {
        g.kotak(0.08, 0.16, 1.2, s * 0.6, 0.02, 0, 'hitam');
        g.kotak(1.28, 0.16, 0.08, 0, 0.02, s * 0.6, 'hitam');
      }
      g.kotak(0.05, 0.12, 1.2, 0, 0.05, 0, 'hitam');
      g.kotak(1.15, 0.03, 1.15, 0, 0.12, 0, 'kaca');
      g.kotak(1.1, 0.02, 1.1, 0, -0.05, 0, 'lampu');
    },
  },

  /* Lantai, air & listrik */
  'lantai-keramik': {
    el: 0.6,
    buat: (a) => {
      a.kotak(3, 0.18, 2.6, 0, -0.3, 0, 'pasir');
      a.kotak(3, 0.1, 2.6, 0, -0.12, 0, 'plester');
      tiap(5, (i) =>
        tiap(4, (j) => {
          if (i + j > 6 || (i === 4 && j > 1)) return;
          a.kotak(
            0.57,
            0.04,
            0.57,
            -1.2 + i * 0.6,
            0,
            -0.95 + j * 0.6,
            (i + j) % 2 ? 'putih' : 'krem',
          );
        }),
      );
      const m = a.kotak(0.57, 0.04, 0.57, 1.1, 0.18, 0.75, 'krem');
      m.rotation.z = 0.35;
      a.kotak(0.34, 0.03, 0.1, 0.4, 0.04, 1.05, 'krom');
    },
  },
  'lantai-granit': {
    el: 0.5,
    buat: (a) => {
      sudut(a, 'cat', 'granit', 3.4, 1.6, 2.6);
      a.kotak(3.4, 0.1, 0.03, 0, 0, -1.28, 'kayuTua');
      a.kotak(1.6, 0.36, 0.7, -0.4, 0.1, -0.8, 'kain');
      a.kotak(1.6, 0.4, 0.18, -0.4, 0.42, -1.06, 'kain');
      a.tanaman(1.2, 0, -0.85, 0.9);
    },
  },
  'lantai-vinyl': {
    el: 0.6,
    buat: (a) => {
      a.kotak(3, 0.12, 2.6, 0, -0.12, 0, 'plester');
      a.kotak(2.3, 0.02, 2.6, -0.35, 0, 0, 'foil');
      tiap(9, (j) => {
        const w = 2.2 - ((j * 5) % 4) * 0.3;
        a.kotak(
          w * 0.5 - 0.01,
          0.035,
          0.27,
          -1.5 + w * 0.25,
          0.02,
          -1.15 + j * 0.285,
          j % 2 ? 'kayu' : 'kayuTerang',
        );
        a.kotak(
          w * 0.5 - 0.01,
          0.035,
          0.27,
          -1.5 + w * 0.75,
          0.02,
          -1.15 + j * 0.285,
          j % 3 ? 'kayuTerang' : 'kayu',
        );
      });
      a.kotak(1.1, 0.035, 0.27, 0.95, 0.12, 0.6, 'kayu').rotation.y = 0.5;
    },
  },
  'paving-carport': {
    el: 0.55,
    buat: (a) => {
      a.kotak(3.2, 0.3, 2.6, 0, -0.42, 0, 'tanah');
      a.kotak(3.1, 0.1, 2.5, 0, -0.12, 0, 'pasir');
      for (const z of [-1.2, 1.2]) a.kotak(3.1, 0.2, 0.12, 0, -0.1, z, 'beton');
      tiap(9, (j) =>
        tiap(7, (i) => {
          const x = -1.35 + i * 0.4 + (j % 2 ? 0.2 : 0);
          if (x > 1.35 - Math.max(0, j - 3) * 0.28) return;
          a.kotak(
            0.385,
            0.09,
            0.235,
            x,
            -0.02,
            -1 + j * 0.25,
            (['abu', 'batuTerang', 'abu', 'plester'] as const)[(i * 3 + j) % 4]!,
          );
        }),
      );
    },
  },
  'dinding-kamar-mandi': (a) => {
    a.kotak(3, 0.1, 2.4, 0, -0.1, 0, 'keramik');
    a.kotak(3, 2.3, 0.14, 0, 0, -1.2, 'plester');
    a.kotak(0.14, 2.3, 2.4, -1.5, 0, 0, 'plester');
    a.kotak(2.9, 1.7, 0.03, 0, 0, -1.11, 'granit');
    a.kotak(0.03, 1.7, 2.3, -1.41, 0, 0, 'granit');
    a.kotak(0.7, 2.3, 0.05, 0.4, 0, -1.1, 'mosaik');
    a.kotak(0.55, 0.5, 0.06, 0.4, 1, -1.08, 'cat');
    a.kotak(0.12, 0.25, 0.1, 0.3, 1.03, -1.03, 'daunMuda');
  },
  'kloset-duduk': (a) => {
    const z = sudut(a, 'granit', 'keramik', 2, 1.7, 1.7);
    a.kotak(0.42, 0.4, 0.2, 0, 0.38, z + 0.12, 'porselen');
    a.kotak(0.45, 0.05, 0.23, 0, 0.78, z + 0.12, 'porselen');
    a.tabung(0.15, 0.36, 0, 0, z + 0.48, 'porselen', 0.21).scale.z = 1.25;
    a.tabung(0.24, 0.05, 0, 0.36, z + 0.48, 'porselen').scale.z = 1.3;
    a.tabung(0.235, 0.03, 0, 0.42, z + 0.48, 'putih').scale.z = 1.3;
    a.tabung(0.04, 0.02, 0, 0.83, z + 0.12, 'krom');
    a.batang([0.5, 0.5, z + 0.03], [0.5, 0.95, z + 0.06], 0.018, 'krom');
    a.kotak(0.14, 0.12, 0.1, -0.55, 0.7, z + 0.05, 'putih');
  },
  wastafel: (a) => {
    const z = sudut(a, 'cat', 'keramik', 2.4, 2.2, 1.5);
    a.kotak(1.5, 0.5, 0.5, 0, 0.3, z + 0.25, 'kayu');
    a.kotak(1.56, 0.05, 0.54, 0, 0.8, z + 0.27, 'marmer');
    a.tabung(0.18, 0.14, 0, 0.85, z + 0.28, 'porselen', 0.25);
    a.tabung(0.2, 0.01, 0, 0.98, z + 0.28, 'air');
    a.pipa(
      [
        [0, 0.85, z + 0.06],
        [0, 1.16, z + 0.06],
        [0, 1.16, z + 0.2],
      ],
      0.018,
      'krom',
    );
    const m = a.tabung(0.42, 0.03, 0, 0, 0, 'foil', 0.42, 48);
    m.rotation.x = Math.PI / 2;
    m.position.set(0, 1.65, z + 0.02);
    a.batang([-0.01, 0.35, z + 0.51], [-0.01, 0.75, z + 0.51], 0.008, 'hitam');
  },
  shower: (a) => {
    a.kotak(1.9, 0.1, 1.7, 0, -0.1, 0, 'keramik');
    a.kotak(1.9, 2.4, 0.1, 0, 0, -0.85, 'granit');
    a.kotak(0.1, 2.4, 1.7, -0.95, 0, 0, 'mosaik');
    a.kotak(0.02, 2, 1.3, 0.5, 0.05, -0.1, 'kaca');
    a.kotak(0.03, 0.03, 1.3, 0.5, 2.05, -0.1, 'hitam');
    a.pipa(
      [
        [-0.2, 0.95, -0.76],
        [-0.2, 2.15, -0.76],
        [-0.2, 2.15, -0.35],
      ],
      0.018,
      'krom',
    );
    a.tabung(0.16, 0.03, -0.2, 2.1, -0.35, 'krom');
    a.kotak(0.3, 0.07, 0.08, -0.2, 0.95, -0.75, 'krom');
    a.kotak(0.6, 0.01, 0.08, -0.2, 0.002, -0.6, 'krom');
  },
  'pipa-air-bersih': (a) => {
    a.kotak(3, 2, 0.14, 0, 0, -0.4, 'batako');
    lahan(a, 3.2, 1.6, 'beton');
    a.pipa(
      [
        [-1.3, 1.8, -0.28],
        [-1.3, 0.4, -0.28],
        [1.2, 0.4, -0.28],
        [1.2, 1.1, -0.28],
      ],
      0.045,
      'pipaBiru',
    );
    a.pipa(
      [
        [-0.3, 0.4, -0.28],
        [-0.3, 1.05, -0.28],
        [-0.3, 1.05, -0.12],
      ],
      0.04,
      'pipaBiru',
    );
    a.kotak(0.1, 0.1, 0.12, -0.3, 1, -0.08, 'krom');
    a.batang([-0.3, 1.02, 0], [-0.3, 0.9, 0.05], 0.03, 'krom', 12);
    a.tabung(0.05, 0.12, 0.45, 0.35, -0.28, 'krom');
    a.kotak(0.18, 0.03, 0.05, 0.45, 0.5, -0.28, 'oranye');
    a.batang([1.2, 1.1, -0.28], [1.2, 1.1, -0.1], 0.03, 'krom', 12);
  },
  'pipa-air-kotor': (a) => {
    a.kotak(3.2, 0.25, 2, 0, -1.05, 0, 'tanah');
    a.kotak(3.2, 0.8, 0.6, 0, -0.8, -0.7, 'tanah');
    a.kotak(3.2, 0.12, 0.9, 0, 0, -0.55, 'keramik');
    a.pipa(
      [
        [-1.1, 0.1, -0.2],
        [-1.1, -0.4, -0.2],
        [-0.9, -0.5, 0.1],
        [1.5, -0.62, 0.1],
      ],
      0.085,
      'pipaPutih',
    );
    a.pipa(
      [
        [0.1, 0.1, -0.2],
        [0.1, -0.35, -0.2],
        [0.3, -0.55, 0.1],
      ],
      0.06,
      'pipaPutih',
    );
    a.kotak(0.55, 0.55, 0.55, 1.2, -0.8, 0.4, 'beton');
    a.kotak(0.6, 0.06, 0.6, 1.2, -0.25, 0.4, 'beton');
    a.tabung(0.12, 0.01, 0.1, 0.12, -0.2, 'krom');
    a.tabung(0.12, 0.01, -1.1, 0.12, -0.2, 'krom');
  },
  'tandon-air': (a) => {
    lahan(a, 2.4, 2.2, 'beton');
    for (const x of [-0.7, 0.7])
      for (const z of [-0.7, 0.7]) a.kotak(0.09, 1.5, 0.09, x, 0, z, 'hitam');
    for (const s of [-1, 1]) {
      a.batang([-0.7, 0.1, s * 0.7], [0.7, 1.4, s * 0.7], 0.022, 'hitam');
      a.batang([s * 0.7, 0.1, -0.7], [s * 0.7, 1.4, 0.7], 0.022, 'hitam');
    }
    a.kotak(1.6, 0.08, 1.6, 0, 1.5, 0, 'hitam');
    a.tabung(0.68, 1.25, 0, 1.58, 0, 'oranye', 0.68, 40);
    tiap(4, (i) => a.tabung(0.71, 0.05, 0, 1.75 + i * 0.27, 0, 'oranye', 0.71, 40));
    a.tabung(0.68, 0.22, 0, 2.83, 0, 'oranye', 0.24, 40);
    a.tabung(0.24, 0.08, 0, 3.05, 0, 'hitam');
    a.pipa(
      [
        [0.68, 1.75, 0],
        [0.95, 1.75, 0],
        [0.95, 0, 0],
      ],
      0.04,
      'pipaBiru',
    );
  },
  'titik-lampu': (a) => {
    a.kotak(3, 2.4, 0.14, 0, 0, -0.6, 'batako');
    a.kotak(1.5, 2.4, 0.06, -0.75, 0, -0.52, 'cat');
    a.kotak(3, 0.08, 1.5, 0, 2.4, 0, 'putih');
    lahan(a, 3.2, 1.8, 'keramik');
    a.pipa(
      [
        [0.6, 1.1, -0.5],
        [0.6, 2.36, -0.5],
        [0.6, 2.36, 0.1],
        [0, 2.36, 0.1],
      ],
      0.022,
      'pipaPutih',
    );
    a.pipa(
      [
        [1.1, 0.4, -0.5],
        [1.1, 2.3, -0.5],
      ],
      0.022,
      'pipaPutih',
    );
    a.kotak(0.12, 0.17, 0.05, 0.6, 1, -0.51, 'oranye');
    a.kotak(0.12, 0.12, 0.05, 1.1, 0.35, -0.51, 'oranye');
    a.kotak(0.13, 0.19, 0.03, -0.3, 1, -0.48, 'putih');
    a.kotak(0.07, 0.1, 0.04, -0.3, 1.045, -0.47, 'krem');
    a.kotak(0.14, 0.14, 0.03, -1, 0.35, -0.48, 'putih');
    a.batang([0, 1.75, 0.1], [0, 2.4, 0.1], 0.01, 'hitam');
    a.tabung(0.24, 0.2, 0, 1.6, 0.1, 'kuning', 0.08);
    a.bola(0.1, 0, 1.58, 0.1, 'lampu', 2);
  },
  'panel-listrik': {
    az: 0.4,
    el: 0.15,
    buat: (a) => {
      a.kotak(1.8, 1.8, 0.12, 0, 0, -0.1, 'cat');
      a.kotak(0.95, 0.75, 0.14, 0, 0.5, 0.02, 'abu');
      a.kotak(0.86, 0.66, 0.02, 0, 0.545, 0.09, 'putih');
      for (const y of [0.92, 0.62]) {
        a.kotak(0.8, 0.03, 0.03, 0, y + 0.07, 0.1, 'krom');
        tiap(6, (i) => {
          a.kotak(0.11, 0.2, 0.07, -0.32 + i * 0.128, y - 0.02, 0.13, 'krem');
          a.kotak(
            0.04,
            0.06,
            0.05,
            -0.32 + i * 0.128,
            y + 0.06,
            0.18,
            i === 0 ? 'oranye' : 'hitam',
          );
        });
      }
      const g = a.grup(-0.47, 0.5, 0.09, -1.9);
      g.kotak(0.95, 0.75, 0.03, 0.47, 0, 0, 'abu');
      for (const x of [-0.25, 0, 0.25])
        a.batang([x, 1.25, 0.02], [x, 1.8, 0.02], 0.03, 'pipaPutih', 12);
    },
  },
  waterproofing: {
    el: 0.55,
    buat: (a) => {
      a.kotak(3, 0.2, 2.5, 0, -0.2, 0, 'beton');
      for (const z of [-1.2]) a.kotak(3, 0.5, 0.12, 0, 0, z, 'batako');
      a.kotak(0.12, 0.5, 2.5, -1.45, 0, 0, 'batako');
      a.kotak(1.9, 0.03, 2.4, -0.42, 0, 0.05, 'lapisan');
      a.kotak(1.9, 0.28, 0.03, -0.42, 0, -1.12, 'lapisan');
      a.kotak(0.03, 0.28, 2.3, -1.37, 0, 0.05, 'lapisan');
      const m = a.tabung(0.07, 0.42, 0, 0, 0, 'putih');
      m.rotation.x = Math.PI / 2;
      m.position.set(0.55, 0.1, 0.15);
      a.pipa(
        [
          [0.55, 0.1, 0.62],
          [0.7, 0.1, 0.62],
          [0.7, 0.1, 0.36],
          [1.15, 0.7, 0.36],
        ],
        0.018,
        'kayu',
      );
      a.tabung(0.2, 0.35, 1.1, 0, -0.6, 'putih', 0.22);
      a.tabung(0.2, 0.02, 1.1, 0.34, -0.6, 'lapisan');
    },
  },

  /* Finishing & interior */
  'cat-interior': (a) => {
    const z = sudut(a, 'cat', 'kayu', 3, 2.2, 1.8);
    a.kotak(1.7, 2.2, 0.02, -0.65, 0, z + 0.01, 'catHijau');
    a.kotak(0.4, 1.3, 0.02, 0.4, 0.3, z + 0.012, 'catHijau');
    const m = a.tabung(0.07, 0.4, 0, 0, 0, 'catHijau');
    m.rotation.z = Math.PI / 2;
    m.position.set(0.6, 1.62, z + 0.09);
    a.pipa(
      [
        [0.65, 1.62, z + 0.09],
        [0.65, 1.45, z + 0.12],
        [0.4, 1.4, z + 0.16],
        [0.4, 0.7, z + 0.5],
      ],
      0.018,
      'kayu',
    );
    a.tabung(0.2, 0.36, 0.9, 0, 0, 'putih');
    a.tabung(0.18, 0.02, 0.9, 0.35, 0, 'catHijau');
    a.kotak(0.45, 0.06, 0.35, -0.6, 0, 0.3, 'abu');
  },
  'cat-eksterior': (a) => {
    lahan(a, 3.4, 2.2);
    a.kotak(3.36, 0.02, 2.16, 0, 0, 0, 'rumput');
    const g = a.grup(0, 0, -0.5);
    dindingLubang(g, 3, 2.5, 0.2, 0.9, 0.9, 1.9, 'plester');
    kusenJendela(g, 0.9, 1, 0.9, 0);
    g.kotak(1.03, 2.5, 0.03, -0.98, 0, 0.11, 'catHangat');
    g.kotak(0.92, 0.6, 0.03, 0, 1.9, 0.11, 'catHangat');
    for (const x of [0.62, 1.18]) a.batang([x, 0, 0.55], [x, 2.1, -0.32], 0.03, 'kayu');
    tiap(6, (i) =>
      a.batang(
        [0.62, 0.3 + i * 0.32, 0.43 - i * 0.133],
        [1.18, 0.3 + i * 0.32, 0.43 - i * 0.133],
        0.022,
        'kayu',
      ),
    );
    a.tabung(0.16, 0.3, -0.3, 0.02, 0.5, 'putih');
    a.tabung(0.145, 0.02, -0.3, 0.31, 0.5, 'catHangat');
  },
  wardrobe: (a) => {
    const z = sudut(a, 'cat', 'kayuTerang', 3.2, 2.5, 1.8);
    a.kotak(2.6, 2.35, 0.05, 0, 0, z + 0.03, 'kayuTua');
    for (const x of [-1.28, -0.43, 0.43, 1.28]) a.kotak(0.05, 2.35, 0.6, x, 0, z + 0.32, 'kayu');
    for (const y of [0, 1.9, 2.32]) a.kotak(2.6, 0.05, 0.6, 0, y, z + 0.32, 'kayu');
    for (const y of [0.45, 0.85, 1.35]) a.kotak(0.82, 0.04, 0.56, 0, y, z + 0.32, 'kayu');
    a.batang([-1.26, 1.75, z + 0.32], [-0.45, 1.75, z + 0.32], 0.018, 'krom');
    (['krem', 'kain', 'kainTua', 'biru', 'catHangat', 'putih'] as const).forEach((b, i) =>
      a.kotak(0.05, 0.85, 0.42, -1.17 + i * 0.12, 0.88, z + 0.32, b),
    );
    a.kotak(0.5, 0.22, 0.4, 0, 0.05, z + 0.32, 'kain');
    a.kotak(0.45, 0.16, 0.38, 0, 0.49, z + 0.32, 'krem');
    a.kotak(0.84, 2.3, 0.04, 0.86, 0.03, z + 0.63, 'kayu');
    a.kotak(0.02, 0.5, 0.04, 0.55, 1, z + 0.66, 'krom');
  },
  'backdrop-tv': (a) => {
    const z = sudut(a, 'cat', 'granit', 3.6, 2.5, 2);
    a.kotak(1.8, 2.5, 0.06, 0, 0, z + 0.03, 'marmer');
    for (const s of [-1, 1])
      tiap(8, (i) => a.kotak(0.05, 2.5, 0.07, s * (0.96 + i * 0.105), 0, z + 0.03, 'kayu'));
    a.kotak(1.35, 0.78, 0.05, 0, 1, z + 0.1, 'hitam');
    a.kotak(2.6, 0.32, 0.42, 0, 0.18, z + 0.24, 'kayuTua');
    a.kotak(2.5, 0.02, 0.03, 0, 0.16, z + 0.42, 'lampu');
    a.tabung(0.08, 0.22, 1, 0.5, z + 0.24, 'krem', 0.05);
    a.bola(0.12, 1, 0.82, z + 0.24, 'daunMuda', 1);
  },
  'railing-tangga': {
    az: 0.7,
    buat: (a) => {
      lahan(a, 3.2, 1.8, 'granit');
      const [n, t, i0] = [8, 0.18, 0.28];
      tiap(n, (i) => {
        a.kotak(i0, t * (i + 1), 1, -1.1 + i * i0, 0, 0, 'cat');
        a.kotak(i0 + 0.03, 0.045, 1.04, -1.1 + i * i0, t * (i + 1), 0, 'kayu');
        for (const s of [-0.07, 0.07])
          a.batang(
            [-1.1 + i * i0 + s, t * (i + 1), 0.45],
            [-1.1 + i * i0 + s, t * (i + 1) + 0.86 + s * 0.6, 0.45],
            0.013,
            'hitam',
          );
      });
      a.batang(
        [-1.25, t + 0.78, 0.45],
        [-1.1 + (n - 1) * i0 + 0.15, n * t + 0.96, 0.45],
        0.04,
        'kayuTua',
        14,
      );
      a.kotak(0.08, 1.05, 0.08, -1.27, 0, 0.45, 'kayuTua');
    },
  },
  'ruang-tamu': (a) => {
    const z = sudut(a, 'cat', 'granit', 3.8, 2.3, 2.6);
    a.kotak(2.4, 0.02, 1.5, 0, 0, 0.1, 'krem');
    bantal(a, 2.1, 0.32, 0.8, 0, 0.12, z + 0.55, 'kain');
    bantal(a, 2.1, 0.42, 0.2, 0, 0.4, z + 0.22, 'kain');
    for (const x of [-1.05, 1.05]) bantal(a, 0.2, 0.5, 0.8, x, 0.12, z + 0.55, 'kain');
    a.kotak(0.4, 0.34, 0.12, -0.6, 0.5, z + 0.42, 'catHangat').rotation.x = -0.25;
    a.kotak(0.4, 0.34, 0.12, 0.62, 0.5, z + 0.42, 'krem').rotation.x = -0.25;
    a.tabung(0.42, 0.05, 0, 0.36, 0.35, 'kayu', 0.42, 40);
    tiap(3, (i) =>
      a.batang(
        [0.28 * Math.cos(i * 2.1), 0, 0.35 + 0.28 * Math.sin(i * 2.1)],
        [0.15 * Math.cos(i * 2.1), 0.36, 0.35 + 0.15 * Math.sin(i * 2.1)],
        0.02,
        'hitam',
      ),
    );
    for (const [x, b] of [
      [-0.55, 'catHijau'],
      [0.35, 'catCokelat'],
    ] as const) {
      a.kotak(0.62, 0.78, 0.04, x, 1.25, z + 0.02, 'kayuTua');
      a.kotak(0.52, 0.68, 0.05, x, 1.3, z + 0.02, 'putih');
      a.bola(0.17, x, 1.62, z + 0.04, b, 3).scale.z = 0.1;
    }
    a.tanaman(1.55, 0, z + 0.45, 1.15);
  },
  'tambah-lantai': (a) => {
    lahan(a, 3.6, 2.8);
    a.kotak(2.5, 1, 1.7, 0, 0, 0, 'cat');
    a.kotak(0.42, 0.72, 0.04, 0, 0, 0.86, 'kayu');
    for (const x of [-0.8, 0.8]) {
      a.kotak(0.6, 0.5, 0.04, x, 0.32, 0.86, 'kayuTua');
      a.kotak(0.5, 0.4, 0.04, x, 0.37, 0.87, 'jendela');
    }
    a.kotak(2.65, 0.1, 1.85, 0, 1, 0, 'beton');
    for (const x of [-1.18, 0, 1.18])
      for (const z of [-0.78, 0.78]) {
        a.kotak(0.12, 0.85, 0.12, x, 1.1, z, 'beton');
        a.tulangan('y', 0.35, 0.035, [x, 1.9, z], 0.12);
      }
    a.kotak(2.3, 0.6, 0.1, 0, 1.1, -0.78, 'batako');
    a.kotak(0.1, 0.45, 1.5, -1.18, 1.1, 0, 'batako');
    for (const x of [1.45, 1.75])
      for (const z of [-0.6, 0.6]) a.batang([x, 0, z], [x, 2.2, z], 0.03, 'kayu');
    for (const y of [1.05]) a.kotak(0.4, 0.04, 1.4, 1.6, y, 0, 'papan');
  },
};

export const SUDUT = { az: 0.62, el: 0.36 };
export function susun(slug: string, a: Alat) {
  const x = adegan[slug];
  if (!x) return null;
  const s = typeof x === 'function' ? { buat: x } : x;
  s.buat(a);
  return {
    ...SUDUT,
    ...('az' in s && s.az !== undefined ? { az: s.az } : {}),
    ...('el' in s && s.el !== undefined ? { el: s.el } : {}),
  };
}
