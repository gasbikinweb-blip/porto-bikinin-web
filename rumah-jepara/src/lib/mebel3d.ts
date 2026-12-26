// Peraga 3D mebel: tiap batang dibuat dari ukuran, lalu dipasang satu per satu. Dimuat hanya di halaman Pesan.
import {
  BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  DoubleSide,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  HemisphereLight,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  MirroredRepeatWrapping,
  NeutralToneMapping,
  PCFShadowMap,
  PMREMGenerator,
  PerspectiveCamera,
  PlaneGeometry,
  RepeatWrapping,
  Scene,
  Shape,
  ShadowMaterial,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
  type Material,
  type Object3D,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { cariModel, kayu, type Mebel, type ModelId } from './mebel';

type Titik = readonly [number, number, number];
type Bagian = { benda: Object3D; dari: Vector3; putar: Titik; mulai: number };
type Bahan = Record<'kayu' | 'rotan' | 'kain' | 'tali' | 'lilit' | 'daun', Material>;

export type Peraga = {
  atur: (k: Mebel) => void;
  tahap: (t: number, cepat: number) => void;
  ukuran: (w: number, h: number) => void;
  putar: (rad: number) => void;
  hapus: () => void;
};

const v = (t: Titik) => new Vector3(...t);
const halus = (x: number) => x * x * (3 - 2 * x);
const jepit = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

/* ---------- Tekstur digambar di kanvas, jadi tidak ada berkas tambahan ---------- */

function acak(benih: number) {
  let s = benih;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}
/** Derau halus dua arah untuk serat kayu */
function derau(benih: number) {
  const r = acak(benih);
  const kisi = Array.from({ length: 4096 }, r);
  const di = (x: number, y: number) => kisi[(x & 63) + (y & 63) * 64]!;
  return (x: number, y: number) => {
    const i = Math.floor(x);
    const j = Math.floor(y);
    const a = halus(x - i);
    const b = halus(y - j);
    const atas = di(i, j) * (1 - a) + di(i + 1, j) * a;
    const bawah = di(i, j + 1) * (1 - a) + di(i + 1, j + 1) * a;
    return atas * (1 - b) + bawah * b;
  };
}

function kanvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!] as const;
}

function tekstur(c: HTMLCanvasElement, warna = true, cermin = false) {
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = cermin ? MirroredRepeatWrapping : RepeatWrapping;
  if (warna) t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function seratKayu() {
  const [c, g] = kanvas(512, 1024);
  const d = g.createImageData(512, 1024);
  const n = derau(77);
  for (let y = 0; y < 1024; y++)
    for (let x = 0; x < 512; x++) {
      const u = x / 512;
      const w = y / 1024;
      const lengkung = n(u * 3, w * 2.2) * 1.1 + n(u * 7 + 9, w * 5) * 0.22;
      const cincin = Math.pow(0.5 + 0.5 * Math.sin((u * 1.4 + lengkung) * 46), 2);
      const pori = n(u * 190, w * 11 + 4) > 0.76 ? 0.085 : 0;
      const gelap = cincin * 0.14 + n(u * 60, w * 3) * 0.08 + pori;
      const awan = n(u * 2 + 5, w * 3) * 0.1;
      const i = (y * 512 + x) * 4;
      d.data[i] = 255 * (1 - gelap * 0.8 - awan * 0.6);
      d.data[i + 1] = 255 * (1 - gelap * 1.05 - awan);
      d.data[i + 2] = 255 * (1 - gelap * 1.3 - awan * 1.3);
      d.data[i + 3] = 255;
    }
  g.putImageData(d, 0, 0);
  return tekstur(c, true, true);
}

/** Anyaman rotan mata delapan, sama seperti sandaran di foto dan videonya */
function mataRotan() {
  const N = 256;
  const [c, g] = kanvas(N, N);
  const bilah = (x1: number, y1: number, x2: number, y2: number, t: number) => {
    g.lineCap = 'butt';
    for (const [lebar, w] of [
      [t, '#8d6a38'],
      [t * 0.8, '#e3c58c'],
      [t * 0.3, '#f6e3b8'],
    ] as const) {
      g.strokeStyle = w;
      g.lineWidth = lebar;
      g.beginPath();
      g.moveTo(x1, y1);
      g.lineTo(x2, y2);
      g.stroke();
    }
  };
  const m = N / 2;
  for (const k of [-1, 0, 1]) {
    bilah(k * N - 20, -20, k * N + N + 20, N + 20, 25);
    bilah(k * N + N + 20, -20, k * N - 20, N + 20, 25);
  }
  for (const s of [-19, 19]) {
    for (const o of [0, N]) {
      bilah(o + s, 0, o + s, N, 27);
      bilah(0, o + s, N, o + s, 27);
    }
  }
  // Kedua serong bertemu di tengah; matanya dibuka supaya lubangnya bulat
  g.globalCompositeOperation = 'destination-out';
  g.beginPath();
  g.arc(m, m, 67, 0, 7);
  g.fill();
  return tekstur(c);
}

/** Anyaman tali: silang dua-dua, dengan pilinan di tiap helai */
function anyamTali() {
  const N = 256;
  const [c, g] = kanvas(N, N);
  g.fillStyle = '#4d4d4d';
  g.fillRect(0, 0, N, N);
  const s = N / 4;
  const helai = (x: number, y: number, w: number, h: number) => {
    const tegak = h > w;
    const k = tegak ? w / 2 : h / 2;
    for (let i = 0; i < 2; i++) {
      const X = tegak ? x + i * k : x;
      const Y = tegak ? y : y + i * k;
      const W = tegak ? k - 2 : w;
      const H = tegak ? h : k - 2;
      const l = tegak
        ? g.createLinearGradient(X, 0, X + W, 0)
        : g.createLinearGradient(0, Y, 0, Y + H);
      l.addColorStop(0, '#7c7c7c');
      l.addColorStop(0.45, '#ffffff');
      l.addColorStop(1, '#838383');
      g.fillStyle = l;
      g.beginPath();
      g.roundRect(X, Y, W, H, 9);
      g.fill();
      g.save();
      g.clip();
      g.strokeStyle = 'rgb(0 0 0 / 0.2)';
      g.lineWidth = 2;
      for (let q = -40; q < 300; q += 8) {
        g.beginPath();
        g.moveTo(X + (tegak ? 0 : q), Y + (tegak ? q : 0));
        g.lineTo(X + (tegak ? W : q + 9), Y + (tegak ? q + 9 : H));
        g.stroke();
      }
      g.restore();
    }
  };
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++)
      if ((i + j) % 2) helai(i * s + 2, j * s, s - 4, s);
      else helai(i * s, j * s + 2, s, s - 4);
  return c;
}

function lilitTali() {
  const [c, g] = kanvas(64, 64);
  const l = g.createLinearGradient(0, 0, 64, 0);
  l.addColorStop(0, '#5c5c5c');
  l.addColorStop(0.5, '#ffffff');
  l.addColorStop(1, '#5c5c5c');
  g.fillStyle = l;
  g.fillRect(0, 0, 64, 64);
  g.strokeStyle = 'rgb(0 0 0 / 0.18)';
  g.lineWidth = 5;
  for (const y of [-32, 0, 32, 64]) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(64, y + 32);
    g.stroke();
  }
  return c;
}

function uratMarmer() {
  const [c, g] = kanvas(512, 512);
  const d = g.createImageData(512, 512);
  const n = derau(31);
  for (let y = 0; y < 512; y++)
    for (let x = 0; x < 512; x++) {
      const u = x / 512;
      const w = y / 512;
      const liku = n(u * 4, w * 4) * 2.4 + n(u * 11, w * 11) * 0.7;
      const urat = Math.pow(1 - Math.abs(Math.sin((u + w * 0.6 + liku * 0.28) * 7)), 9);
      const abu = 236 - urat * 88 - n(u * 6 + 3, w * 6) * 20;
      d.data.set([abu, abu - 2, abu - 6, 255], (y * 512 + x) * 4);
    }
  g.putImageData(d, 0, 0);
  return tekstur(c, true, true);
}

/* ---------- Bentuk (satuan sentimeter, dikecilkan ke meter saat dipasang) ---------- */

function geometri(pos: number[], uv: number[], nor?: number[], idx?: number[]) {
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  if (idx) g.setIndex(idx);
  if (nor) g.setAttribute('normal', new Float32BufferAttribute(nor, 3));
  else g.computeVertexNormals();
  return g;
}

/**
 * Batang kayu mengikuti titik-titik. `acuan` menentukan arah sisi `lebar`; tepinya ditumpulkan.
 * `skala` mengubah tebal di sepanjang batang (0 = pangkal, 1 = ujung).
 */
function batang(
  titik: readonly Vector3[],
  lebar: number,
  tebal: number,
  acuan: Titik,
  skala: (s: number) => readonly [number, number] = () => [1, 1],
  tumpul = 0.55,
) {
  const pos: number[] = [];
  const uv: number[] = [];
  const nor: number[] = [];
  const n = titik.length;
  const A = v(acuan);
  const geser = [lebar * 3.7 + tebal, n * 1.31 + titik[0]!.y * 0.11 + titik[0]!.x * 0.07] as const;
  let jarak = 0;
  const cincin = titik.map((p, i) => {
    if (i) jarak += p.distanceTo(titik[i - 1]!);
    const T = titik[Math.min(n - 1, i + 1)]!.clone()
      .sub(titik[Math.max(0, i - 1)]!)
      .normalize();
    const S = A.clone().addScaledVector(T, -A.dot(T)).normalize();
    const N = T.clone().cross(S);
    const [a, b] = skala(i / (n - 1));
    const w = (lebar * a) / 2;
    const h = (tebal * b) / 2;
    const c = Math.min(tumpul, w * 0.45, h * 0.45);
    const sudut: [number, number][] = [
      [w, h - c],
      [w - c, h],
      [c - w, h],
      [-w, h - c],
      [-w, c - h],
      [c - w, -h],
      [w - c, -h],
      [w, c - h],
    ];
    return {
      p,
      T,
      j: jarak,
      s: sudut.map(([x, y]) => p.clone().addScaledVector(S, x).addScaledVector(N, y)),
      n: (k: number) => {
        const [x1, y1] = sudut[k]!;
        const [x2, y2] = sudut[(k + 1) % 8]!;
        return S.clone()
          .multiplyScalar(y2 - y1)
          .addScaledVector(N, x1 - x2)
          .normalize();
      },
      keliling: sudut.reduce<number[]>(
        (q, [x, y], k) => {
          const [x2, y2] = sudut[(k + 1) % 8]!;
          return [...q, q[k]! + Math.hypot(x2 - x, y2 - y)];
        },
        [0],
      ),
    };
  });
  const taruh = (p: Vector3, m: Vector3, a: number, b: number) => {
    pos.push(p.x, p.y, p.z);
    nor.push(m.x, m.y, m.z);
    uv.push(a / 14 + geser[0], b / 46 + geser[1]);
  };
  for (let i = 0; i < n - 1; i++) {
    const a = cincin[i]!;
    const b = cincin[i + 1]!;
    for (let k = 0; k < 8; k++) {
      const m = (k + 1) % 8;
      const na = a.n(k);
      const nb = b.n(k);
      const q = [
        [a.s[k]!, na, a.keliling[k]!, a.j],
        [a.s[m]!, na, a.keliling[k + 1]!, a.j],
        [b.s[m]!, nb, b.keliling[k + 1]!, b.j],
        [b.s[k]!, nb, b.keliling[k]!, b.j],
      ] as const;
      for (const z of [0, 1, 2, 0, 2, 3]) taruh(...(q[z] as [Vector3, Vector3, number, number]));
    }
  }
  for (const [c, arah] of [
    [cincin[0]!, -1],
    [cincin[n - 1]!, 1],
  ] as const) {
    const m = c.T.clone().multiplyScalar(arah);
    for (let k = 1; k < 7; k++)
      for (const z of arah > 0 ? [0, k, k + 1] : [0, k + 1, k]) taruh(c.s[z]!, m, z, z * 0.6);
  }
  return geometri(pos, uv, nor);
}

/** Papan kotak dengan serat mengikuti sisi terpanjangnya: titik tengah lalu ukuran x, y, z */
function papan(x: number, y: number, z: number, px: number, py: number, pz: number) {
  const m = Math.max(px, py, pz);
  if (px === m)
    return batang(
      lurus([x - px / 2, y, z], [x + px / 2, y, z]),
      py,
      pz,
      [0, 1, 0],
      undefined,
      0.35,
    );
  if (py === m)
    return batang(
      lurus([x, y - py / 2, z], [x, y + py / 2, z]),
      px,
      pz,
      [1, 0, 0],
      undefined,
      0.35,
    );
  return batang(lurus([x, y, z - pz / 2], [x, y, z + pz / 2]), px, py, [1, 0, 0], undefined, 0.35);
}

/** Bidang bebas dengan tebal; `rebah` untuk daun meja, tegak untuk punggung lemari */
function lempeng(titik: readonly (readonly [number, number])[], tebal: number, rebah: boolean) {
  const bentuk = new Shape();
  titik.forEach(([x, y], i) => (i ? bentuk.lineTo(x, y) : bentuk.moveTo(x, y)));
  const g = new ExtrudeGeometry(bentuk, {
    depth: tebal,
    bevelSize: rebah ? 0.5 : 0,
    bevelThickness: rebah ? 0.5 : 0,
    bevelEnabled: rebah,
    bevelSegments: 2,
  });
  if (rebah) g.rotateX(-Math.PI / 2);
  const p = g.getAttribute('position');
  const uv = g.getAttribute('uv');
  for (let i = 0; i < p.count; i++)
    if (rebah) uv.setXY(i, (p.getZ(i) + p.getY(i)) / 14, p.getX(i) / 46);
    else uv.setXY(i, p.getX(i) / 14, p.getY(i) / 46);
  return g;
}

const lurus = (a: Titik, b: Titik, bagi = 1) =>
  Array.from({ length: bagi + 1 }, (_, i) => v(a).lerp(v(b), i / bagi));

/** Lengkung tapal kuda dari sisi kanan, lewat belakang, ke sisi kiri */
function tapal(
  lebar: number,
  depan: number,
  dalam: number,
  y: (s: number) => number,
  mulai = 0,
  bagi = 44,
  siku = 0.78,
) {
  return Array.from({ length: bagi + 1 }, (_, i) => {
    const q = mulai + (Math.PI - 2 * mulai) * (i / bagi);
    const c = Math.cos(q);
    const s = Math.max(0, Math.sin(q));
    return new Vector3(
      Math.sign(c) * Math.pow(Math.abs(c), siku) * lebar,
      y(s),
      depan - Math.pow(s, siku) * dalam,
    );
  });
}

/** Lembar di antara dua lengkung (rotan sandaran) */
function lembar(atas: readonly Vector3[], bawah: readonly Vector3[], mata: number) {
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const tinggi = atas[atas.length >> 1]!.distanceTo(bawah[bawah.length >> 1]!);
  let j = 0;
  atas.forEach((p, i) => {
    const q = bawah[i]!;
    const t = p.clone().add(q).multiplyScalar(0.5);
    if (i)
      j += t.distanceTo(
        atas[i - 1]!.clone()
          .add(bawah[i - 1]!)
          .multiplyScalar(0.5),
      );
    pos.push(p.x, p.y, p.z, q.x, q.y, q.z);
    uv.push(j / mata, tinggi / mata, j / mata, 0);
    if (i) idx.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2, i * 2 - 1, i * 2 + 1);
  });
  return geometri(pos, uv, undefined, idx);
}

/** Bantalan empuk: menggembung di tengah, pinggirnya membulat */
function bantal(depan: number, belakang: number, dalam: number, tebal: number) {
  const N = 40;
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  for (const sisi of [1, -1]) {
    const awal = pos.length / 3;
    for (let j = 0; j <= N; j++)
      for (let i = 0; i <= N; i++) {
        // Titik dirapatkan ke pinggir supaya lengkungnya mulus
        const a = Math.sin(((i / N) * 2 - 1) * (Math.PI / 2));
        const b = Math.sin(((j / N) * 2 - 1) * (Math.PI / 2));
        const w = (belakang + ((depan - belakang) * (b + 1)) / 2) / 2;
        const x = a * w * (1 - 0.05 * b ** 6);
        const z = (b * dalam * (1 - 0.045 * a ** 6)) / 2;
        const isi = Math.pow(Math.max(0, (1 - a ** 8) * (1 - b ** 8)), 0.42);
        const y =
          sisi > 0 ? isi * tebal * (0.72 + 0.28 * (1 - a * a) * (1 - b * b)) : -isi * tebal * 0.42;
        pos.push(x, y - 0.7 * b ** 4 * (b > 0 ? 1 : 0), z);
        uv.push(x / 9, z / 9);
      }
    for (let j = 0; j < N; j++)
      for (let i = 0; i < N; i++) {
        const p = awal + j * (N + 1) + i;
        const q = p + N + 1;
        if (sisi > 0) idx.push(p, q, p + 1, p + 1, q, q + 1);
        else idx.push(p, p + 1, q, p + 1, q + 1, q);
      }
  }
  return geometri(pos, uv, undefined, idx);
}

/** Panel anyaman tali: permukaan anyam, pinggirnya dililit */
function panel(depan: number, belakang: number, dalam: number, tebal: number, cekung: number) {
  const N = 18;
  const w = (z: number) => (belakang + (depan - belakang) * z) / 2;
  const y = (a: number, z: number) =>
    -cekung * (1 - a ** 4) * (0.35 + 0.65 * Math.sin(Math.PI * z));
  const muka = (atas: boolean) => {
    const pos: number[] = [];
    const uv: number[] = [];
    const idx: number[] = [];
    for (let j = 0; j <= N; j++)
      for (let i = 0; i <= N; i++) {
        const a = (i / N) * 2 - 1;
        const z = j / N;
        const x = a * w(z);
        pos.push(x, atas ? y(a, z) : -tebal, z * dalam - dalam / 2);
        uv.push(x / 7.2, (z * dalam) / 7.2);
      }
    for (let j = 0; j < N; j++)
      for (let i = 0; i < N; i++) {
        const p = j * (N + 1) + i;
        const q = p + N + 1;
        if (atas) idx.push(p, q, p + 1, p + 1, q, q + 1);
        else idx.push(p, p + 1, q, p + 1, q + 1, q);
      }
    return geometri(pos, uv, undefined, idx);
  };
  // Tepi: potongan setengah bulat yang berjalan mengelilingi panel
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const r = tebal / 2;
  const keliling: [number, number, number, number, number][] = [];
  const L = 26;
  const D = dalam / 2;
  for (let i = 0; i <= L; i++) {
    const a = (i / L) * 2 - 1;
    keliling.push([a * w(1), D, 0, 1, y(a, 1)]);
  }
  for (let i = 0; i <= L; i++) {
    const z = 1 - i / L;
    keliling.push([w(z), z * dalam - D, 1, 0, y(1, z)]);
  }
  for (let i = 0; i <= L; i++) {
    const a = 1 - (i / L) * 2;
    keliling.push([a * w(0), -D, 0, -1, y(a, 0)]);
  }
  for (let i = 0; i <= L; i++) {
    const z = i / L;
    keliling.push([-w(z), z * dalam - D, -1, 0, y(-1, z)]);
  }
  keliling.push(keliling[0]!);
  let j = 0;
  const K = 8;
  keliling.forEach(([x, z, nx, nz, atas], i) => {
    if (i) j += Math.hypot(x - keliling[i - 1]![0], z - keliling[i - 1]![1]);
    for (let k = 0; k <= K; k++) {
      const q = (k / K) * Math.PI;
      const keluar = Math.sin(q) * Math.min(r, 1.3);
      pos.push(x + nx * keluar, atas * (1 - k / K) - r + Math.cos(q) * r, z + nz * keluar);
      uv.push(j / 0.85, (k / K) * tebal);
      if (i && k) {
        const p = i * (K + 1) + k;
        const s = p - K - 1;
        idx.push(s - 1, s, p - 1, p - 1, s, p);
      }
    }
  });
  return { atas: muka(true), bawah: muka(false), tepi: geometri(pos, uv, undefined, idx) };
}

/* ---------- Susunan tiap mebel ---------- */

type Tambah = (
  mulai: number,
  dari: Titik,
  putar: Titik,
  isi: readonly (readonly [BufferGeometry, keyof Bahan])[],
  letak?: { di?: Titik; miring?: number; hadap?: number },
) => void;

const kaki = (s: number) => [0.7 + 0.3 * s, 0.7 + 0.3 * s] as const;
const kiriKanan = (f: (x: 1 | -1) => void) => ([1, -1] as const).forEach(f);

const rancangan: Record<ModelId, (tambah: Tambah) => void> = {
  // Kaki huruf A, sandaran rotan melingkar, bantalan
  rotan(tambah) {
    kiriKanan((x) => {
      tambah(
        0,
        [x * 34, 4, 26],
        [0, 0, x * -0.16],
        [
          [
            batang(lurus([x * 27.5, 0, 27], [x * 26.4, 71, 5.5], 6), 3, 5.2, [1, 0, 0], kaki),
            'kayu',
          ],
        ],
      );
      tambah(
        0.12,
        [x * 40, 2, -22],
        [0, 0, x * -0.22],
        [
          [
            batang(lurus([x * 23.5, 0, -28], [x * 25.6, 69, 1.5], 6), 3, 4.8, [1, 0, 0], kaki),
            'kayu',
          ],
        ],
      );
      tambah(
        0.45,
        [x * 16, -14, 0],
        [0, 0, 0],
        [[batang(lurus([x * 24, 39.5, 14], [x * 22.6, 39.5, -12]), 2.2, 4.4, [1, 0, 0]), 'kayu']],
      );
    });
    tambah(
      0.35,
      [0, -8, 34],
      [0.3, 0, 0],
      [[batang(lurus([-26, 39.5, 15], [26, 39.5, 15]), 4.6, 2.4, [0, 1, 0]), 'kayu']],
    );
    tambah(
      0.4,
      [0, -8, -34],
      [-0.3, 0, 0],
      [[batang(lurus([-24, 39.5, -11.5], [24, 39.5, -11.5]), 4.6, 2.4, [0, 1, 0]), 'kayu']],
    );
    const y = (s: number) => 71 + 4.6 * s;
    tambah(
      1.05,
      [0, 20, -46],
      [-0.35, 0, 0],
      [
        [
          batang(
            tapal(24.6, -5, 23, () => 51.5),
            3.4,
            2.4,
            [0, 1, 0],
          ),
          'kayu',
        ],
      ],
    );
    tambah(
      1.3,
      [0, 34, -20],
      [0, 0, 0],
      [
        [
          lembar(
            tapal(25.4, -1.5, 27.5, (s) => y(s) - 1.4),
            tapal(24.6, -5, 23, () => 53),
            2.15,
          ),
          'rotan',
        ],
      ],
    );
    tambah(
      1.6,
      [0, 40, 0],
      [0.12, 0, 0],
      [
        [
          batang(
            [new Vector3(26.4, 71, 9), ...tapal(26.4, 4, 34, y), new Vector3(-26.4, 71, 9)],
            3.6,
            4.6,
            [0, 1, 0],
          ),
          'kayu',
        ],
      ],
    );
    tambah(2.2, [0, 44, 20], [0.4, 0, 0], [[bantal(48.5, 44.5, 49, 6.2), 'kain']], {
      di: [0, 43, 1.5],
      miring: 0.03,
    });
  },

  // Sandaran sekaligus lengan dari satu lengkung tebal, dudukan anyaman tali
  anyam(tambah) {
    kiriKanan((x) => {
      tambah(
        0,
        [x * 30, 2, 26],
        [0, 0, x * -0.14],
        [
          [
            batang(lurus([x * 26.5, 0, 25], [x * 25, 64.5, 19], 6), 3.8, 4, [1, 0, 0], kaki),
            'kayu',
          ],
        ],
      );
      tambah(
        0.12,
        [x * 34, 2, -24],
        [0, 0, x * -0.2],
        [
          [
            batang(lurus([x * 24, 0, -25], [x * 20.7, 71, -13], 6), 3.6, 3.8, [1, 0, 0], kaki),
            'kayu',
          ],
        ],
      );
      tambah(
        0.45,
        [x * 22, -8, 0],
        [0, 0, 0],
        [[batang(lurus([x * 26, 17, 23], [x * 24, 19, -21.5]), 1.9, 3.4, [1, 0, 0]), 'kayu']],
      );
      tambah(
        0.55,
        [x * 14, -10, 0],
        [0, 0, 0],
        [[batang(lurus([x * 21, 40.6, 19], [x * 19.8, 40.6, -17]), 2, 2.6, [1, 0, 0]), 'kayu']],
      );
    });
    tambah(
      0.35,
      [0, -8, 34],
      [0.3, 0, 0],
      [[batang(lurus([-25, 40.6, 19.6], [25, 40.6, 19.6]), 2.6, 2.2, [0, 1, 0]), 'kayu']],
    );
    tambah(
      0.4,
      [0, -8, -34],
      [-0.3, 0, 0],
      [[batang(lurus([-22, 41, -17], [22, 41, -17]), 2.6, 2.2, [0, 1, 0]), 'kayu']],
    );
    tambah(
      1.25,
      [0, 40, -12],
      [0.2, 0, 0],
      [
        [
          batang(
            [
              new Vector3(25, 64.6, 22),
              ...tapal(25.4, 16, 42, (s) => 65.2 + 10.8 * halus(s), 0, 52, 0.84),
              new Vector3(-25, 64.6, 22),
            ],
            3.4,
            4.2,
            [0, 1, 0],
            (s) => {
              const b = Math.pow(Math.sin(Math.PI * s), 3);
              return [1 + 1.05 * b, 1 - 0.18 * b];
            },
            1,
          ),
          'kayu',
        ],
      ],
    );
    const p = panel(45, 42, 40, 6.6, 1.6);
    tambah(
      2.2,
      [0, 46, 16],
      [0.4, 0, 0],
      [
        [p.atas, 'tali'],
        [p.bawah, 'tali'],
        [p.tepi, 'lilit'],
      ],
      { di: [0, 44, 1.4], miring: 0.05 },
    );
  },

  // Kursi santai rendah: 68 x 78 cm, dudukan 40 cm
  santai(tambah) {
    const sandar = 0.3;
    kiriKanan((x) => {
      tambah(
        0,
        [x * 30, 2, 24],
        [0, 0, x * -0.14],
        [[batang(lurus([x * 29, 0, 33], [x * 29, 38, 31], 4), 4, 5, [1, 0, 0], kaki), 'kayu']],
      );
      tambah(
        0.12,
        [x * 34, 2, -20],
        [0, 0, x * -0.18],
        [
          [
            batang(
              [
                ...lurus([x * 31.8, 0, -22], [x * 31.8, 34, -20], 4),
                ...lurus([x * 31.8, 38, -20.6], [x * 31.8, 81, -34], 6),
              ],
              3.2,
              4.6,
              [1, 0, 0],
              (s) => [0.86 + 0.14 * s, s < 0.45 ? 0.72 + 0.6 * s : 1.25 - 0.55 * s],
            ),
            'kayu',
          ],
        ],
      );
      tambah(
        0.5,
        [x * 20, 12, 0],
        [0, 0, x * -0.1],
        [[batang(lurus([x * 28.6, 39.8, 41], [x * 28.6, 33.4, -23]), 3.4, 4.6, [1, 0, 0]), 'kayu']],
      );
    });
    tambah(
      0.35,
      [0, -10, 34],
      [0.3, 0, 0],
      [[batang(lurus([-29, 19, 32], [29, 19, 32]), 3.4, 2.2, [0, 1, 0]), 'kayu']],
    );
    tambah(
      0.4,
      [0, -6, -34],
      [-0.3, 0, 0],
      [[batang(lurus([-31, 23, -20.7], [31, 23, -20.7]), 3.4, 2.2, [0, 1, 0]), 'kayu']],
    );
    const isi = (q: ReturnType<typeof panel>) =>
      [
        [q.atas, 'tali'],
        [q.bawah, 'tali'],
        [q.tepi, 'lilit'],
      ] as const;
    tambah(1.3, [0, 24, -42], [-0.4, 0, 0], isi(panel(60.6, 60.6, 38, 2.6, 0.5)), {
      di: [0, 60, -26.2],
      miring: Math.PI / 2 - sandar,
    });
    tambah(2.15, [0, 44, 18], [0.35, 0, 0], isi(panel(54, 54, 59, 2.8, 0.9)), {
      di: [0, 39.2, 10],
      miring: 0.1,
    });
  },

  // Meja makan ujung bulat dengan kaki mengecil, seperti di video pengerjaan
  meja(tambah) {
    for (const [x, z] of [
      [1, 1],
      [-1, 1],
      [1, -1],
      [-1, -1],
    ] as const)
      tambah(
        z > 0 ? 0 : 0.12,
        [x * 24, 0, z * 20],
        [z * 0.12, 0, x * -0.14],
        [
          [
            batang(
              lurus([x * 66, 0, z * 31], [x * 62, 71, z * 28], 6),
              7.5,
              7.5,
              [1, 0, 0],
              (s) => [0.56 + 0.44 * s, 0.56 + 0.44 * s],
              2.2,
            ),
            'kayu',
          ],
        ],
      );
    for (const z of [1, -1])
      tambah(1.1, [0, 14, z * 30], [0, 0, 0], [[papan(0, 66, z * 28, 122, 8, 2.4), 'kayu']]);
    kiriKanan((x) =>
      tambah(1.3, [x * 34, 14, 0], [0, 0, 0], [[papan(x * 62, 66, 0, 2.4, 8, 54), 'kayu']]),
    );
    const R = 40;
    const tepi = [
      [1, 1],
      [-1, 1],
      [-1, -1],
      [1, -1],
    ].flatMap(([x, y], k) =>
      Array.from({ length: 15 }, (_, i) => {
        const q = (k + i / 14) * (Math.PI / 2);
        return [x! * (90 - R) + Math.cos(q) * R, y! * (45 - R) + Math.sin(q) * R] as const;
      }),
    );
    tambah(
      2.2,
      [0, 42, 0],
      [0.12, 0, 0],
      [[lempeng(tepi, 3.2, true).translate(0, 71.4, 0), 'daun']],
    );
  },

  // Buffet rotan 180 x 45 x 80 cm dengan empat pintu
  buffet(tambah) {
    for (const x of [1, -1])
      for (const z of [1, -1])
        tambah(0, [x * 14, -4, z * 16], [0, 0, 0], [[papan(x * 78, 5, z * 16, 7, 10, 5), 'kayu']]);
    tambah(0.1, [0, -2, 0], [0, 0, 0], [[papan(0, 11.5, 0, 178, 3, 43), 'kayu']]);
    kiriKanan((x) =>
      tambah(
        0.25,
        [x * 42, 4, 0],
        [0, 0, x * -0.12],
        [[papan(x * 88.5, 44.5, 0, 3, 65, 43), 'kayu']],
      ),
    );
    tambah(0.4, [0, 10, -46], [-0.15, 0, 0], [[papan(0, 45, -20.8, 174, 63, 1.4), 'kayu']]);
    for (const x of [-43.5, 0, 43.5])
      tambah(1.05, [x * 0.3, 30, 0], [0, 0, 0], [[papan(x, 45, 0, 2, 63, 39), 'kayu']]);
    for (const x of [-65, -21.7, 21.7, 65])
      tambah(1.3, [x * 0.35, 14, 26], [0, 0, 0], [[papan(x, 45, -1, 41, 2, 36), 'kayu']]);
    tambah(1.7, [0, 38, 0], [0.06, 0, 0], [[papan(0, 78.5, 0, 180, 3, 45), 'kayu']]);
    [-65.4, -21.8, 21.8, 65.4].forEach((x, i) => {
      const w = 42.6;
      const pegang = x + (i % 2 ? -1 : 1) * (w / 2 - 2.6);
      tambah(
        2.1 + (i === 1 || i === 2 ? 0.12 : 0),
        [x * 0.3, 2, 44],
        [0, i < 2 ? 0.3 : -0.3, 0],
        [
          [
            lembar(
              lurus([x - 17, 71, 21.4], [x + 17, 71, 21.4], 2),
              lurus([x - 17, 19, 21.4], [x + 17, 19, 21.4], 2),
              2.15,
            ),
            'rotan',
          ],
          [papan(x - w / 2 + 2.6, 45, 21.6, 5, 62.5, 2.2), 'kayu'],
          [papan(x + w / 2 - 2.6, 45, 21.6, 5, 62.5, 2.2), 'kayu'],
          [papan(x, 73.7, 21.6, 32.6, 5, 2.2), 'kayu'],
          [papan(x, 16.3, 21.6, 32.6, 5, 2.2), 'kayu'],
          [papan(pegang, 45, 23.6, 2, 15, 2.2), 'kayu'],
        ],
      );
    });
  },

  // Lemari puncak lengkung dari video di Beranda
  lemari(tambah) {
    const w = 53;
    const naik = 148;
    const busur = Array.from({ length: 41 }, (_, i) => {
      const q = (i / 40) * Math.PI;
      return [Math.cos(q) * w, naik + Math.sin(q) * 60] as const;
    });
    const di = (z: number) => busur.map(([x, y]) => new Vector3(x, y, z));
    tambah(
      0,
      [0, -4, 0],
      [0, 0, 0],
      [
        [papan(0, 8, 0, 103, 3, 50), 'kayu'],
        [papan(0, 3.4, 23, 103, 6.8, 2.4), 'kayu'],
      ],
    );
    kiriKanan((x) =>
      tambah(
        0.12,
        [x * 40, 2, 0],
        [0, 0, x * -0.1],
        [[papan(x * w, naik / 2, 0, 3, naik, 54), 'kayu']],
      ),
    );
    tambah(
      0.4,
      [0, 6, -56],
      [-0.12, 0, 0],
      [[lempeng([[-51.5, 9], [51.5, 9], ...busur], 1.4, false).translate(0, 0, -26.5), 'kayu']],
    );
    tambah(1.05, [0, 34, 24], [0, 0, 0], [[papan(0, 107, 0, 2.4, 195, 48), 'kayu']]);
    (
      [
        [-1, 58],
        [1, 46],
        [-1, 104],
        [1, 92],
        [-1, 150],
        [1, 140],
      ] as const
    ).forEach(([x, y], i) =>
      tambah(
        1.25 + i * 0.06,
        [x * 30, 6, 40],
        [0, 0, 0],
        [
          [papan(x * 26.3, y, 0, 50, 2, 46), 'kayu'],
          [papan(x * 26.3, y - 2.6, 22, 50, 3.4, 2), 'kayu'],
        ],
      ),
    );
    tambah(
      2.1,
      [0, 40, 0],
      [0.1, 0, 0],
      [[batang(di(0), 54, 3, [0, 0, 1], undefined, 0.3), 'kayu']],
    );
    tambah(
      2.25,
      [0, 12, 48],
      [0.25, 0, 0],
      [
        [batang(di(27.4), 2.6, 7, [0, 0, 1], undefined, 0.6), 'kayu'],
        [papan(w, naik / 2, 27.4, 7, naik, 2.6), 'kayu'],
        [papan(-w, naik / 2, 27.4, 7, naik, 2.6), 'kayu'],
      ],
    );
  },

  // Tempat tidur dengan rangka rapat dan sandaran membulat
  ranjang(tambah) {
    const x0 = 88;
    for (const x of [1, -1])
      for (const z of [1, -1])
        tambah(
          0,
          [x * 26, 0, z * 26],
          [0, 0, 0],
          [[papan(x * (x0 - 4), 18, z * 100, 9, 36, 9), 'kayu']],
        );
    kiriKanan((x) =>
      tambah(
        0.2,
        [x * 46, 4, 0],
        [0, 0, x * -0.14],
        [
          [papan(x * x0, 27, 0, 3, 17, 204), 'kayu'],
          [papan(x * x0, 9.6, 0, 3, 17, 204), 'kayu'],
        ],
      ),
    );
    tambah(
      0.35,
      [0, 4, 46],
      [0.14, 0, 0],
      [
        [papan(0, 27, 104, 179, 17, 3), 'kayu'],
        [papan(0, 9.6, 104, 179, 17, 3), 'kayu'],
      ],
    );
    tambah(1, [0, 20, 0], [0, 0, 0], [[papan(0, 24, 0, 6, 7, 200), 'kayu']]);
    for (let i = 0; i < 11; i++)
      tambah(
        1.1 + i * 0.05,
        [i % 2 ? 24 : -24, 40 + i * 1.5, 0],
        [0, 0, 0],
        [[papan(0, 29, -90 + i * 18, 173, 2.4, 7), 'kayu']],
      );
    const R = 16;
    const puncak = 104;
    const topi = [
      new Vector3(x0, 36, -104),
      ...Array.from({ length: 9 }, (_, i) => {
        const q = (i / 8) * (Math.PI / 2);
        return new Vector3(x0 - R + Math.cos(q) * R, puncak - R + Math.sin(q) * R, -104);
      }),
      ...Array.from({ length: 9 }, (_, i) => {
        const q = (1 + i / 8) * (Math.PI / 2);
        return new Vector3(R - x0 + Math.cos(q) * R, puncak - R + Math.sin(q) * R, -104);
      }),
      new Vector3(-x0, 36, -104),
    ];
    tambah(
      2.05,
      [0, 36, -30],
      [-0.2, 0, 0],
      [
        [papan(0, 28, -104, 174, 16, 4), 'kayu'],
        [papan(0, 11, -104, 174, 18, 4), 'kayu'],
        [papan(0, 46, -105, 174, 20, 3), 'kayu'],
        [papan(0, 66, -105, 174, 20, 3), 'kayu'],
        [papan(0, 86, -105, 172, 20, 3), 'kayu'],
        [papan(0, 98.5, -105, 150, 6, 3), 'kayu'],
      ],
    );
    tambah(
      2.25,
      [0, 48, -10],
      [0, 0, 0],
      [[batang(topi, 13, 3, [0, 0, 1], undefined, 0.6), 'kayu']],
    );
  },

  // Sofa sudut 300 x 180 cm, dudukan 45 cm
  sofa(tambah) {
    const g = -46;
    tambah(
      0,
      [40, -2, 0],
      [0, 0, 0],
      [
        [papan(43, 21, g, 214, 4, 84), 'kayu'],
        [papan(43, 11, g + 40, 214, 16, 4), 'kayu'],
        [papan(43, 11, g - 38, 214, 16, 4), 'kayu'],
        [papan(148, 11, g, 4, 16, 76), 'kayu'],
      ],
    );
    tambah(
      0.2,
      [-40, -2, 34],
      [0, 0, 0],
      [
        [papan(-107, 21, g + 47, 86, 4, 178), 'kayu'],
        [papan(-66, 11, g + 88, 4, 16, 94), 'kayu'],
        [papan(-148, 11, g + 47, 4, 16, 178), 'kayu'],
        [papan(-107, 11, g + 134, 80, 16, 4), 'kayu'],
      ],
    );
    tambah(
      0.55,
      [0, 26, -44],
      [-0.2, 0, 0],
      [
        [papan(0, 42, g - 41, 300, 18, 4), 'kayu'],
        [papan(0, 61, g - 41, 300, 18, 4), 'kayu'],
      ],
    );
    tambah(
      0.6,
      [-46, 26, 0],
      [0, 0, 0.2],
      [
        [papan(-149, 42, g + 47, 4, 18, 178), 'kayu'],
        [papan(-149, 61, g + 47, 4, 18, 178), 'kayu'],
      ],
    );
    const duduk = (x: number, z: number, w: number, d: number, m: number) =>
      tambah(m, [x * 0.16, 42, 14], [0.2, 0, 0], [[bantal(w, w, d, 13), 'kain']], {
        di: [x, 28.5, z],
      });
    duduk(-20, g + 3, 86, 80, 1.05);
    duduk(108, g + 3, 82, 80, 1.15);
    duduk(44.5, g + 3, 44, 80, 1.1);
    duduk(-105, g + 3, 82, 80, 1.2);
    duduk(-105, g + 89, 82, 88, 1.25);
    const sandar = (x: number, z: number, w: number, m: number, samping = false) =>
      tambah(m, [x * 0.2, 62, samping ? 0 : -14], [0, 0, 0], [[bantal(w, w, 42, 11), 'kain']], {
        di: [x, 60, z],
        miring: Math.PI / 2 - 0.22,
        hadap: samping ? Math.PI / 2 : 0,
      });
    sandar(114, g - 28, 66, 2.05);
    sandar(46, g - 28, 66, 2.1);
    sandar(-22, g - 28, 66, 2.15);
    sandar(-90, g - 28, 66, 2.2);
    sandar(-136, g + 30, 66, 2.22, true);
    sandar(-136, g + 98, 66, 2.25, true);
  },
};

/** Sudut pandang dari atas; barang rendah dan lebar dilihat lebih tinggi */
const pandang: Partial<Record<ModelId, number>> = {
  meja: 0.3,
  ranjang: 0.42,
  sofa: 0.46,
  buffet: 0.22,
  lemari: 0.12,
};

/* ---------- Panggung ---------- */

export function buatPeraga(
  el: HTMLCanvasElement,
  kabar: { siap: () => void; tahap: (t: number) => void },
): Peraga {
  const gl = new WebGLRenderer({ canvas: el, antialias: true, alpha: true });
  const kecil = matchMedia('(max-width: 700px)').matches;
  const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gl.toneMapping = NeutralToneMapping;
  gl.toneMappingExposure = 1.05;
  gl.shadowMap.enabled = true;
  gl.shadowMap.type = PCFShadowMap;

  const adegan = new Scene();
  const pm = new PMREMGenerator(gl);
  const ruang = new RoomEnvironment();
  const cahaya = pm.fromScene(ruang, 0.04);
  adegan.environment = cahaya.texture;
  adegan.environmentIntensity = 0.42;
  ruang.dispose();
  pm.dispose();
  adegan.add(new HemisphereLight('#f4f7f2', '#7d7466', 0.8));
  const matahari = new DirectionalLight('#fff1dc', 2.9);
  matahari.position.set(-1.7, 2.9, 2.1);
  matahari.castShadow = true;
  matahari.shadow.mapSize.setScalar(kecil ? 1024 : 2048);
  Object.assign(matahari.shadow.camera, {
    left: -1.5,
    right: 1.5,
    top: 1.7,
    bottom: -1.2,
    near: 0.5,
    far: 8,
  });
  matahari.shadow.bias = -0.0004;
  matahari.shadow.normalBias = 0.012;
  matahari.shadow.radius = 4;
  adegan.add(matahari);
  const lantai = new Mesh(new PlaneGeometry(9, 9), new ShadowMaterial({ opacity: 0.42 }));
  lantai.rotation.x = -Math.PI / 2;
  lantai.receiveShadow = true;
  adegan.add(lantai);

  const petaMarmer = uratMarmer();
  const petaKayu = seratKayu();
  const petaRotan = mataRotan();
  const kTali = anyamTali();
  const kLilit = lilitTali();
  const petaTali = tekstur(kTali);
  const petaLilit = tekstur(kLilit);
  const bahan = {
    kayu: new MeshPhysicalMaterial({
      map: petaKayu,
      roughness: 0.5,
      clearcoat: 0.22,
      clearcoatRoughness: 0.45,
    }),
    daun: new MeshPhysicalMaterial({ map: petaKayu, clearcoat: 0.3, clearcoatRoughness: 0.4 }),
    rotan: new MeshStandardMaterial({
      map: petaRotan,
      roughness: 0.62,
      side: DoubleSide,
      transparent: true,
      alphaTest: 0.3,
    }),
    kain: new MeshStandardMaterial({ roughness: 0.72 }),
    tali: new MeshStandardMaterial({
      map: petaTali,
      bumpMap: tekstur(kTali, false),
      bumpScale: 2.2,
      roughness: 0.86,
    }),
    lilit: new MeshStandardMaterial({
      map: petaLilit,
      bumpMap: tekstur(kLilit, false),
      bumpScale: 1.6,
      roughness: 0.86,
      side: DoubleSide,
    }),
  };

  const mebel = new Group();
  adegan.add(mebel);
  type Jadi = { grup: Group; bagian: Bagian[]; bingkai: [number, number, number][] };
  const jadi = new Map<ModelId, Jadi>();
  const bangun = (m: ModelId) => {
    const ada = jadi.get(m);
    if (ada) return ada;
    const grup = new Group();
    grup.scale.setScalar(0.01);
    const bagian: Bagian[] = [];
    rancangan[m]((mulai, dari, putar, isi, letak) => {
      // Poros di tengah bagian, supaya saat terbang ia berputar di tempat
      const luar = new Group();
      const tengah = new Vector3();
      if (letak?.di) tengah.set(...letak.di);
      else {
        isi[0]![0].computeBoundingBox();
        isi[0]![0].boundingBox!.getCenter(tengah);
        for (const [g] of isi) g.translate(-tengah.x, -tengah.y, -tengah.z);
      }
      for (const [g, b] of isi) {
        const mesh = new Mesh(g, bahan[b]);
        mesh.castShadow = mesh.receiveShadow = true;
        mesh.rotation.set(letak?.miring ?? 0, letak?.hadap ?? 0, 0, 'YXZ');
        luar.add(mesh);
      }
      luar.userData.rumah = tengah;
      grup.add(luar);
      bagian.push({ benda: luar, dari: v(dari), putar, mulai });
    });
    const x: Jadi = { grup, bagian, bingkai: [] };
    // Jari-jari, dasar, dan puncak barang di tiap tahap, supaya kamera selalu memuat semuanya
    const sudut = bagian.flatMap(({ benda }) =>
      benda.children.map((c) => {
        const g = (c as Mesh).geometry as BufferGeometry;
        g.computeBoundingBox();
        const { min, max } = g.boundingBox!;
        return [
          c,
          [0, 1, 2, 3, 4, 5, 6, 7].map(
            (q) => new Vector3(q & 1 ? max.x : min.x, q & 2 ? max.y : min.y, q & 4 ? max.z : min.z),
          ),
        ] as const;
      }),
    );
    for (let i = 0; i <= 12; i++) {
      pasang(x, i / 4);
      grup.updateMatrixWorld(true);
      let r = 0;
      let bawah = 0;
      let atas = 0;
      for (const [c, titik] of sudut)
        for (const t of titik) {
          const w = t.clone().applyMatrix4(c.matrixWorld);
          r = Math.max(r, Math.hypot(w.x, w.z));
          bawah = Math.min(bawah, w.y);
          atas = Math.max(atas, w.y);
        }
      x.bingkai.push([r, bawah, atas]);
    }
    jadi.set(m, x);
    mebel.add(grup);
    return x;
  };

  const kamera = new PerspectiveCamera(26, 1, 0.1, 30);
  let kini: Jadi | null = null;
  let tuju = 0;
  let t = 0;
  let laju = 1;
  let arah = -0.62;
  let arahTuju = -0.62;
  let tinggi = 0.2;
  let tinggiTuju = 0.2;
  let otomatis = !tenang;
  let tampak = true;
  let bingkai = 0;
  let lalu = 0;
  let pertama = true;
  let hilang = false;

  const pasang = (x: Jadi, t: number) => {
    for (const { benda, dari, putar, mulai } of x.bagian) {
      const k = halus(jepit((t - mulai) / 0.75));
      const sisa = 1 - k;
      const r = benda.userData.rumah as Vector3;
      benda.position.set(
        r.x + dari.x * sisa,
        r.y + dari.y * sisa + Math.sin(k * Math.PI) * 5,
        r.z + dari.z * sisa,
      );
      benda.rotation.set(putar[0] * sisa, putar[1] * sisa, putar[2] * sisa);
    }
  };
  const bidik = () => {
    const f = kini!.bingkai;
    const i = Math.min(11, Math.floor(t * 4));
    const [r, bawah, atas] = f[i]!.map((x, k) => x + (f[i + 1]![k]! - x) * (t * 4 - i)) as [
      number,
      number,
      number,
    ];
    const y = (bawah + atas) / 2;
    const setengah = Math.tan((kamera.fov * Math.PI) / 360);
    // Tinggi yang terlihat bertambah saat dilihat dari atas
    const tegak = ((atas - bawah) / 2) * Math.cos(tinggi) + r * Math.sin(tinggi);
    const jauh = Math.max(tegak, (r * 0.93) / kamera.aspect) / setengah / 0.88 + r * 0.55;
    kamera.position.set(
      Math.sin(arah) * Math.cos(tinggi) * jauh,
      y + Math.sin(tinggi) * jauh,
      Math.cos(arah) * Math.cos(tinggi) * jauh,
    );
    kamera.lookAt(0, y, 0);
  };
  const gambar = (w: number) => {
    bingkai = 0;
    if (hilang || !tampak || !kini) return;
    const dt = Math.min(0.12, (w - (lalu || w)) / 1000);
    lalu = w;
    const sblm = t;
    if (tenang) t = tuju;
    else t += jepit(tuju - t, -laju * dt, laju * dt);
    if (otomatis && t === tuju) arahTuju += dt * 0.22;
    const k = tenang ? 1 : 1 - Math.exp(-dt * 9);
    arah += (arahTuju - arah) * k;
    tinggi += (tinggiTuju - tinggi) * k;
    pasang(kini, t);
    bidik();
    gl.render(adegan, kamera);
    if (pertama) {
      pertama = false;
      kabar.siap();
    }
    if (t !== sblm) kabar.tahap(t);
    if (
      otomatis ||
      t !== tuju ||
      Math.abs(arahTuju - arah) + Math.abs(tinggiTuju - tinggi) > 0.0005
    )
      jalan();
    else lalu = 0;
  };
  const jalan = () => {
    bingkai ||= requestAnimationFrame(gambar);
  };

  /* Putar dengan jari atau mouse; geser tegak di HP tetap menggulir halaman */
  let pegang: { id: number; x: number; y: number } | null = null;
  const turun = (e: PointerEvent) => {
    pegang = { id: e.pointerId, x: e.clientX, y: e.clientY };
    otomatis = false;
    el.setPointerCapture(e.pointerId);
  };
  const gerak = (e: PointerEvent) => {
    if (pegang?.id !== e.pointerId) return;
    arahTuju -= (e.clientX - pegang.x) * 0.0085;
    if (e.pointerType === 'mouse')
      tinggiTuju = jepit(tinggiTuju + (e.clientY - pegang.y) * 0.005, 0.02, 1.15);
    pegang.x = e.clientX;
    pegang.y = e.clientY;
    jalan();
  };
  const lepas = () => (pegang = null);
  const mati = (e: Event) => e.preventDefault();
  const hidup = () => jalan();
  el.addEventListener('pointerdown', turun);
  el.addEventListener('pointermove', gerak);
  el.addEventListener('pointerup', lepas);
  el.addEventListener('pointercancel', lepas);
  el.addEventListener('webglcontextlost', mati);
  el.addEventListener('webglcontextrestored', hidup);
  const lihat = new IntersectionObserver(([e]) => {
    tampak = !!e?.isIntersecting;
    lalu = 0;
    if (tampak) jalan();
  });
  lihat.observe(el);

  return {
    atur(k) {
      const lama = kini;
      kini = bangun(k.model);
      if (kini !== lama) {
        tinggiTuju = pandang[k.model] ?? 0.2;
        if (!lama) tinggi = tinggiTuju;
        // Ganti barang: bagian atasnya dipasang ulang supaya terlihat susunannya
        else if (t === 3 && !tenang) t = 1.6;
        const jangkau = Math.max(1.5, kini.bingkai[0]![0] * 1.25, kini.bingkai[0]![2] * 1.1);
        matahari.position.set(-1.7, 2.9, 2.1).multiplyScalar(Math.max(1, jangkau * 0.8));
        Object.assign(matahari.shadow.camera, {
          left: -jangkau,
          right: jangkau,
          top: jangkau,
          bottom: -jangkau,
          far: 6 + jangkau * 5,
        });
        matahari.shadow.camera.updateProjectionMatrix();
        lantai.scale.setScalar(Math.max(1, jangkau / 1.5));
      }
      for (const x of jadi.values()) x.grup.visible = x === kini;
      const w = kayu.find((x) => x.id === k.kayu)!.hex;
      const a = cariModel(k.model).alas.find((x) => x.id === k.alas)?.hex ?? w;
      bahan.kayu.color.set(w);
      const marmer = k.alas === 'marmer';
      bahan.daun.map = marmer ? petaMarmer : petaKayu;
      bahan.daun.color.set(marmer ? '#ffffff' : w);
      bahan.daun.roughness = marmer ? 0.22 : 0.5;
      bahan.kain.color.set(a);
      // Peta tali abu-abu menggelapkan warnanya, jadi dinaikkan sedikit
      const cerah = new Color(a).multiplyScalar(1.35);
      bahan.tali.color.copy(cerah);
      bahan.lilit.color.copy(cerah);
      jalan();
    },
    tahap(x, cepat) {
      tuju = jepit(x, 0, 3);
      laju = cepat;
      jalan();
    },
    ukuran(w, h) {
      if (!w || !h) return;
      // Layar sangat besar: kerapatan dibatasi supaya kartu grafis tetap ringan
      const batas = kecil ? 2.2e6 : 6e6;
      gl.setPixelRatio(Math.min(devicePixelRatio || 1, 2, Math.sqrt(batas / (w * h))));
      gl.setSize(w, h, false);
      kamera.aspect = w / h;
      kamera.updateProjectionMatrix();
      jalan();
    },
    putar(r) {
      otomatis = false;
      arahTuju += r;
      jalan();
    },
    hapus() {
      hilang = true;
      cancelAnimationFrame(bingkai);
      lihat.disconnect();
      el.removeEventListener('pointerdown', turun);
      el.removeEventListener('pointermove', gerak);
      el.removeEventListener('pointerup', lepas);
      el.removeEventListener('pointercancel', lepas);
      el.removeEventListener('webglcontextlost', mati);
      el.removeEventListener('webglcontextrestored', hidup);
      adegan.traverse((o) => o instanceof Mesh && (o.geometry as BufferGeometry).dispose());
      for (const b of Object.values(bahan)) b.dispose();
      for (const x of [petaMarmer, petaKayu, petaRotan, petaTali, petaLilit]) x.dispose();
      bahan.tali.bumpMap?.dispose();
      bahan.lilit.bumpMap?.dispose();
      cahaya.dispose();
      gl.dispose();
    },
  };
}
