// Panggung 3D Beranda: gelondong jati dibelah jadi papan, papan jadi daun pintu, diukir, lalu dipasang di kusen.
// Satuan meter. Digambar hanya saat ada gerakan atau perubahan.
import {
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  CircleGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  HemisphereLight,
  InstancedMesh,
  LinearFilter,
  LinearMipmapLinearFilter,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  Object3D,
  PCFShadowMap,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  PMREMGenerator,
  Quaternion,
  Raycaster,
  RepeatWrapping,
  Scene,
  SRGBColorSpace,
  Vector2,
  Vector3,
  WebGLRenderer,
  type Texture,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { lukisGores, lukisMotif, type Goresan } from './motif';
import { cariKusen, cariWarna, type Pintu } from './pintu';

/** Kotak kosong di kanvas untuk benda, dalam piksel CSS */
export type Tata = { x: number; y: number; w: number; h: number };
type Aksi = {
  siap: () => void;
  tahap: (t: number) => void;
  arahkan: (bisa: boolean) => void;
  gores: (n: number) => void;
  buka: (b: boolean) => void;
};

const NATURAL = new Color('#d3a878');
const KULIT = new Color('#6f5a47');
const R = 0.34; // jari-jari gelondong
const TEBAL = 0.04;
const jepit = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const halus = (a: number, b: number, n: number) => {
  const t = jepit((n - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const campur = (a: number, b: number, t: number) => a + (b - a) * t;

/* ---------- Tekstur ---------- */
const kanvas = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!] as const;
};
const acakan = (n: number) => () => (n = (n * 16807) % 2147483647) / 2147483647;
const jadikan = (c: HTMLCanvasElement, warna = true) => {
  const t = new CanvasTexture(c);
  if (warna) t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  t.anisotropy = 8;
  return t;
};
/** Derau halus yang bersambung di tepi */
function derau(p: number, q: number, benih: number) {
  const r = acakan(benih);
  const g = Array.from({ length: p * q }, r);
  return (u: number, v: number) => {
    const x = u * p;
    const y = v * q;
    const i = Math.floor(x);
    const j = Math.floor(y);
    const a = halus(0, 1, x - i);
    const b = halus(0, 1, y - j);
    const at = (m: number, n: number) => g[(((n % q) + q) % q) * p + (((m % p) + p) % p)]!;
    return campur(campur(at(i, j), at(i + 1, j), a), campur(at(i, j + 1), at(i + 1, j + 1), a), b);
  };
}
/** Serat jati dengan lengkung tahun; terang, supaya warna kayu diatur dari bahan */
function teksturSerat() {
  const [W, H] = [384, 1024];
  const [c, x] = kanvas(W, H);
  const g = x.createImageData(W, H);
  const besar = derau(3, 4, 7);
  const sedang = derau(6, 9, 21);
  const bulu = derau(96, 24, 5);
  for (let j = 0, i = 0; j < H; j++)
    for (let k = 0; k < W; k++, i += 4) {
      const u = k / W;
      const v = j / H;
      // Kerucut batang yang teriris: lengkung di tengah, lurus di pinggir
      const s = u - 0.5 + 0.07 * (sedang(u, v) - 0.5);
      const r = Math.sqrt(s * s * 9 + 0.05) + 0.42 * besar(u, v) + 0.1 * Math.sin(v * 6.283);
      const f = r * 11;
      const p = f - Math.floor(f);
      const tua = Math.pow(p, 3.2) * (1 - halus(0.93, 1, p));
      const b = bulu(u, v);
      const l = 1 - 0.2 * tua - 0.13 * b * b - 0.08 * besar(u + 0.3, v);
      g.data[i] = 255 * Math.min(1, l * 1.03);
      g.data[i + 1] = 255 * (l * 0.985 - 0.02 * tua);
      g.data[i + 2] = 255 * (l * 0.96 - 0.05 * tua);
      g.data[i + 3] = 255;
    }
  x.putImageData(g, 0, 0);
  return jadikan(c);
}
/** Penampang gelondong: lingkar tahun, retak, dan tanda silang putih seperti di foto workshop */
function teksturPenampang() {
  const [c, x] = kanvas(768, 768);
  const g = x.createImageData(768, 768);
  const n = derau(5, 5, 3);
  const m = derau(60, 60, 9);
  for (let j = 0, i = 0; j < 768; j++)
    for (let k = 0; k < 768; k++, i += 4) {
      const a = k / 384 - 1;
      const b = j / 384 - 1;
      const r = Math.hypot(a, b) + 0.09 * (n(k / 768, j / 768) - 0.5);
      const f = r * 19;
      const p = Math.pow(f - Math.floor(f), 2.4);
      const gubal = halus(0.86, 0.92, r); // kayu gubal lebih pucat di luar
      const l = 1 - 0.24 * p - 0.1 * m(k / 768, j / 768) - 0.12 * (1 - r);
      g.data[i] = l * campur(204, 226, gubal);
      g.data[i + 1] = l * campur(128, 186, gubal);
      g.data[i + 2] = l * campur(74, 134, gubal);
      g.data[i + 3] = 255;
    }
  x.putImageData(g, 0, 0);
  const r = acakan(17);
  x.strokeStyle = 'rgb(70 38 18 / .55)';
  x.lineCap = 'round';
  for (let i = 0; i < 7; i++) {
    const a = r() * 6.283;
    const l = 90 + r() * 150;
    x.lineWidth = 1.5 + r() * 2;
    x.beginPath();
    x.moveTo(384, 384);
    x.lineTo(384 + Math.cos(a) * l * 0.5, 384 + Math.sin(a) * l * 0.5 + 6);
    x.lineTo(384 + Math.cos(a) * l, 384 + Math.sin(a) * l);
    x.stroke();
  }
  x.lineCap = 'butt';
  for (let s = 0; s < 26; s++) {
    x.strokeStyle = `rgb(246 243 236 / ${0.18 + r() * 0.2})`;
    x.lineWidth = 6 + r() * 12;
    const o = (r() - 0.5) * 22;
    x.beginPath();
    if (s % 2) {
      x.moveTo(118 + r() * 26, 150 + o);
      x.lineTo(640 - r() * 26, 624 + o);
    } else {
      x.moveTo(636 - r() * 26, 138 + o);
      x.lineTo(128 + r() * 26, 630 + o);
    }
    x.stroke();
  }
  return jadikan(c);
}
function teksturKulit() {
  const [c, x] = kanvas(512, 512);
  x.fillStyle = '#d9cfc4';
  x.fillRect(0, 0, 512, 512);
  const r = acakan(23);
  for (let i = 0; i < 620; i++) {
    const px = r() * 512;
    const py = r() * 512;
    const l = 30 + r() * 120;
    x.strokeStyle = r() < 0.62 ? `rgb(52 38 28 / ${0.15 + r() * 0.5})` : 'rgb(255 250 240 / .3)';
    x.lineWidth = 1 + r() * 5;
    for (const o of [0, -512]) {
      x.beginPath();
      x.moveTo(px, py + o);
      x.quadraticCurveTo(px + (r() - 0.5) * 18, py + o + l / 2, px + (r() - 0.5) * 12, py + o + l);
      x.stroke();
    }
  }
  return jadikan(c);
}
/** Dinding bata yang plesterannya belum penuh; 1 tekstur = 1,2 meter */
function teksturBata() {
  const N = 768;
  const [c, x] = kanvas(N, N);
  const [d, y] = kanvas(N, N);
  const r = acakan(31);
  x.fillStyle = '#b9b2a8';
  x.fillRect(0, 0, N, N);
  y.fillStyle = '#4a4a4a';
  y.fillRect(0, 0, N, N);
  const baris = 16;
  const t = N / baris;
  const l = N / 6;
  for (let b = 0; b < baris; b++)
    for (let k = -1; k < 6; k++) {
      const s = r();
      const h = 9 + s * 9;
      const g = `hsl(${h} ${24 + r() * 13}% ${41 + r() * 12}%)`;
      const px = k * l + (b % 2) * (l / 2) + 3;
      for (const o of [0, N]) {
        x.fillStyle = g;
        x.fillRect(px + o, b * t + 4, l - 7, t - 8);
        y.fillStyle = `hsl(0 0% ${70 + s * 22}%)`;
        y.fillRect(px + o, b * t + 4, l - 7, t - 8);
      }
    }
  const n = derau(90, 90, 41);
  const g = x.getImageData(0, 0, N, N);
  for (let i = 0; i < N * N; i++) {
    const e = (n((i % N) / N, Math.floor(i / N) / N) - 0.5) * 42 + (r() - 0.5) * 16;
    for (let k = 0; k < 3; k++) g.data[i * 4 + k]! += e;
  }
  x.putImageData(g, 0, 0);
  return [jadikan(c), jadikan(d, false)] as const;
}
/** Lantai semen workshop */
function teksturSemen() {
  const N = 512;
  const [c, x] = kanvas(N, N);
  const g = x.createImageData(N, N);
  const a = derau(4, 4, 51);
  const b = derau(24, 90, 52);
  const r = acakan(53);
  for (let i = 0; i < N * N; i++) {
    const u = (i % N) / N;
    const v = Math.floor(i / N) / N;
    const l = 176 + 34 * a(u, v) + 20 * b(u, v) + r() * 9;
    g.data[i * 4] = l;
    g.data[i * 4 + 1] = l * 0.975;
    g.data[i * 4 + 2] = l * 0.93;
    g.data[i * 4 + 3] = 255;
  }
  x.putImageData(g, 0, 0);
  return jadikan(c);
}
/** Halaman hijau yang kabur di balik pintu */
function teksturHalaman() {
  const [c, x] = kanvas(512, 640);
  const l = x.createLinearGradient(0, 0, 0, 640);
  l.addColorStop(0, '#fff3d3');
  l.addColorStop(0.42, '#fbe5ae');
  l.addColorStop(0.62, '#b9c27c');
  l.addColorStop(0.8, '#d9c69c');
  l.addColorStop(1, '#c7ad84');
  x.fillStyle = l;
  x.fillRect(0, 0, 512, 640);
  const r = acakan(61);
  for (let i = 0; i < 260; i++) {
    const px = r() * 512;
    const tepi = Math.abs(px / 512 - 0.5) * 2;
    const py = 470 - r() * (110 + tepi * 330);
    const s = 14 + r() * 38;
    const g = x.createRadialGradient(px, py, 0, px, py, s);
    const w = `${88 + r() * 40} ${34 + r() * 24}% ${28 + r() * 36}%`;
    g.addColorStop(0, `hsl(${w} / .5)`);
    g.addColorStop(0.7, `hsl(${w} / .28)`);
    g.addColorStop(1, `hsl(${w} / 0)`);
    x.fillStyle = g;
    x.fillRect(px - s, py - s, s * 2, s * 2);
  }
  return jadikan(c);
}
function teksturBulat(dalam: number, luar: number) {
  const [c, x] = kanvas(256, 256);
  const g = x.createRadialGradient(128, 128, 128 * dalam, 128, 128, 128 * luar);
  g.addColorStop(0, '#fff');
  g.addColorStop(0.5, '#777');
  g.addColorStop(1, '#000');
  x.fillStyle = g;
  x.fillRect(0, 0, 256, 256);
  return jadikan(c, false);
}

/* ---------- Papan: penampang irisan gelondong yang bisa berubah jadi balok rapi ---------- */
const RUAS = 6;
class Papan {
  mesh: Mesh;
  private letak: Float32BufferAttribute;
  private uv: Float32BufferAttribute;
  z0: number;
  z1: number;
  constructor(
    readonly i: number,
    readonly n: number,
    bahan: MeshStandardMaterial[],
  ) {
    this.z0 = R * ((2 * i) / n - 1) * 0.985;
    this.z1 = R * ((2 * (i + 1)) / n - 1) * 0.985;
    const g = new BufferGeometry();
    // 2 muka lebar, 2 sisi kulit, 2 ujung
    const jumlah = 12 + RUAS * 12 + (RUAS * 2 + 2 - 2) * 3 * 2;
    this.letak = new Float32BufferAttribute(new Float32Array(jumlah * 3), 3);
    this.uv = new Float32BufferAttribute(new Float32Array(jumlah * 2), 2);
    g.setAttribute('position', this.letak);
    g.setAttribute('uv', this.uv);
    g.addGroup(0, 12, 0);
    g.addGroup(12, RUAS * 12, 1);
    g.addGroup(12 + RUAS * 12, jumlah - 12 - RUAS * 12, 2);
    this.mesh = new Mesh(g, bahan);
    this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
  }
  /** rapi 0 = irisan gelondong, 1 = bilah pintu */
  bentuk(rapi: number, panjang: number, lebar: number, x0: number) {
    const zc = (this.z0 + this.z1) / 2;
    const kanan: [number, number][] = [];
    for (let k = 0; k <= RUAS; k++) {
      const z = campur(this.z0, this.z1, k / RUAS);
      kanan.push([
        campur(Math.sqrt(Math.max(0, R * R - z * z)), lebar / 2, rapi),
        campur(z - zc, TEBAL * (k / RUAS - 0.5), rapi),
      ]);
    }
    const y = panjang / 2;
    const p = this.letak.array as Float32Array;
    const u = this.uv.array as Float32Array;
    let a = 0;
    const titik = (x: number, yy: number, z: number, s: number, t: number) => {
      p[a * 3] = x;
      p[a * 3 + 1] = yy;
      p[a * 3 + 2] = z;
      u[a * 2] = s;
      u[a * 2 + 1] = t;
      a++;
    };
    const muka = (x: number, z: number, b: number) =>
      titik(x, b * y, z, ...uvSerat(this.i, x + x0, b * y + panjang / 2));
    const [xa, za] = kanan[0]!;
    const [xb, zb] = kanan[RUAS]!;
    for (const [s, b] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, -1],
      [1, 1],
      [-1, 1],
    ] as const)
      muka(s * xb, zb, b);
    for (const [s, b] of [
      [1, -1],
      [-1, -1],
      [-1, 1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ] as const)
      muka(s * xa, za, b);
    for (const s of [1, -1])
      for (let k = 0; k < RUAS; k++) {
        const [x1, z1] = kanan[k]!;
        const [x2, z2] = kanan[k + 1]!;
        const v1 = (this.i + k / RUAS) * 0.13;
        const v2 = (this.i + (k + 1) / RUAS) * 0.13;
        const q = [
          [x1, -y, z1, v1],
          [x1, y, z1, v1],
          [x2, y, z2, v2],
          [x2, -y, z2, v2],
        ] as const;
        for (const m of s > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]) {
          const [x, yy, z, v] = q[m]!;
          titik(s * x, yy, z, v + (s > 0 ? 0 : 0.5), yy * 0.8);
        }
      }
    // Ujung: uv memakai letak di gelondong supaya lingkar tahunnya menyambung antarpapan
    const keliling = [...kanan, ...kanan.map(([x, z]) => [-x, z] as [number, number]).reverse()];
    const ujung = ([x, z]: [number, number], b: number) =>
      titik(x, b * y, z, 0.5 + x / (2.02 * R), 0.5 + (z + zc) / (2.02 * R));
    for (const b of [1, -1])
      for (let k = 1; k < keliling.length - 1; k++) {
        ujung(keliling[0]!, b);
        ujung(keliling[b > 0 ? k + 1 : k]!, b);
        ujung(keliling[b > 0 ? k : k + 1]!, b);
      }
    this.letak.needsUpdate = this.uv.needsUpdate = true;
    this.mesh.geometry.computeVertexNormals();
  }
}
/** Tiap bilah mengambil bagian serat yang berbeda */
const uvSerat = (i: number, x: number, y: number): [number, number] => [
  x * 1.9 + ((i * 0.37) % 1),
  y * 0.42 + ((i * 0.61) % 1),
];

/** Balok kayu dengan serat mengikuti sisi panjang */
function balokKayu(w: number, h: number, d: number, benih: number) {
  const g = new BoxGeometry(w, h, d);
  const p = g.attributes.position!;
  const n = g.attributes.normal!;
  const uv = g.attributes.uv!;
  const datar = w > h;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const lintang = datar ? y : x;
    const [a, b] = uvSerat(
      benih,
      Math.abs(n.getZ(i)) > 0.5 ? lintang : z + 0.3,
      (datar ? x : y) + 3,
    );
    uv.setXY(i, a, b);
  }
  return g;
}

/* ---------- Panggung ---------- */
export function buatBengkel(el: HTMLCanvasElement, aksi: Aksi) {
  const gl = new WebGLRenderer({ canvas: el, antialias: true, alpha: true });
  gl.toneMapping = NeutralToneMapping;
  gl.toneMappingExposure = 1.02;
  gl.shadowMap.enabled = true;
  gl.shadowMap.type = PCFShadowMap;
  gl.shadowMap.autoUpdate = false;
  gl.localClippingEnabled = true;
  const hp = Math.min(screen.width, screen.height) < 700;

  const scene = new Scene();
  const pm = new PMREMGenerator(gl);
  const ruang = new RoomEnvironment();
  const env = pm.fromScene(ruang, 0.04);
  ruang.dispose();
  pm.dispose();
  scene.environment = env.texture;
  scene.environmentIntensity = 0.42;
  const cam = new PerspectiveCamera(27, 1, 0.1, 60);
  const langit = new HemisphereLight('#fff8ec', '#8a7864', 0.7);
  const matahari = new DirectionalLight('#fff0d8', 2.7);
  // Cahaya menyerong dari kiri supaya cekungan ukiran terlihat
  matahari.position.set(-4.2, 4.6, 3.1);
  matahari.target.position.set(0, 0.9, 0);
  matahari.castShadow = true;
  matahari.shadow.mapSize.set(hp ? 1024 : 2048, hp ? 1024 : 2048);
  Object.assign(matahari.shadow.camera, {
    left: -3,
    right: 3,
    top: 3,
    bottom: -2.4,
    near: 1,
    far: 13,
  });
  matahari.shadow.bias = -0.0004;
  matahari.shadow.normalBias = 0.018;
  matahari.shadow.radius = 3;
  scene.add(langit, matahari, matahari.target);

  const serat = teksturSerat();
  const penampang = teksturPenampang();
  const kulit = teksturKulit();
  const [bata, timbulBata] = teksturBata();
  const semen = teksturSemen();
  semen.repeat.set(5, 5);
  const halaman = teksturHalaman();
  const pudar = teksturBulat(0.12, 1);
  const sinarTex = teksturBulat(0, 1);
  const kosongTex: Texture[] = [
    serat,
    penampang,
    kulit,
    bata,
    timbulBata,
    semen,
    halaman,
    pudar,
    sinarTex,
  ];

  const potong = new Plane(new Vector3(0, -1, 0), 0);
  const m = {
    papan: new MeshStandardMaterial({ map: serat, color: NATURAL, roughness: 0.68 }),
    kulit: new MeshStandardMaterial({ map: kulit, color: KULIT, roughness: 0.95 }),
    ujung: new MeshStandardMaterial({ map: penampang, roughness: 0.8 }),
    kusen: new MeshStandardMaterial({ map: serat, color: NATURAL, roughness: 0.6 }),
    ganjal: new MeshStandardMaterial({ map: serat, color: '#8d6e4e', roughness: 0.9 }),
    lantai: new MeshStandardMaterial({
      map: semen,
      alphaMap: pudar,
      transparent: true,
      roughness: 0.95,
      depthWrite: false,
    }),
    bata: new MeshStandardMaterial({
      map: bata,
      bumpMap: timbulBata,
      bumpScale: 2.2,
      roughness: 0.95,
      clippingPlanes: [potong],
      clipShadows: true,
    }),
    besi: new MeshStandardMaterial({ color: '#2b2725', roughness: 0.38, metalness: 0.75 }),
    halaman: new MeshBasicMaterial({ map: halaman, toneMapped: false }),
    sinar: new MeshBasicMaterial({
      color: '#ffd68f',
      alphaMap: sinarTex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    }),
    tatal: new MeshStandardMaterial({ color: '#e6c08d', roughness: 0.8, side: DoubleSide }),
  };

  /* ---------- Bahan daun pintu dengan ukiran ---------- */
  const [ukirKanvas] = kanvas(16, 16);
  let ukirTex = new CanvasTexture(ukirKanvas);
  const u = {
    uUkir: { value: ukirTex as Texture },
    uMaju: { value: 0 },
    uLuas: { value: new Vector2(1, 1) },
    uTitik: { value: new Vector2(1, 1) },
    uKuat: { value: 1 },
  };
  const daunBahan = new MeshStandardMaterial({
    map: serat,
    color: NATURAL,
    roughness: 0.6,
    vertexColors: true,
  });
  daunBahan.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        attribute vec3 aPintu;
        varying vec3 vPintu; varying vec3 vTx; varying vec3 vTy; varying vec3 vTz;`,
      )
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
        vPintu = aPintu;
        vTx = normalMatrix * vec3(1.,0.,0.); vTy = normalMatrix * vec3(0.,1.,0.); vTz = normalMatrix * vec3(0.,0.,objectNormal.z);`,
      );
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform sampler2D uUkir; uniform float uMaju; uniform vec2 uLuas; uniform vec2 uTitik; uniform float uKuat;
        varying vec3 vPintu; varying vec3 vTx; varying vec3 vTy; varying vec3 vTz;
        float gSudah(vec2 p){ return smoothstep(1. - uMaju * 1.03 - .004, 1. - uMaju * 1.03 + .004, p.y + .006 * sin(p.x * 34.)); }
        float gDalam(vec2 p){ return texture2D(uUkir, p).r; }`,
      )
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        vec2 gP = vPintu.xy / uLuas;
        float gMuka = vPintu.z * gSudah(gP);
        float gD = gDalam(gP) * gMuka;
        float gRata = textureLod(uUkir, gP, 4.).r * gMuka;
        diffuseColor.rgb *= 1. - .34 * gD - .5 * max(0., gD - gRata) + .1 * max(0., gRata - gD);`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        if (gMuka > .01) {
          vec2 gA = vec2(uTitik.x, 0.), gB = vec2(0., uTitik.y);
          vec2 gG = vec2(gDalam(gP + gA) - gDalam(gP - gA), gDalam(gP + gB) - gDalam(gP - gB)) * uKuat * gMuka;
          normal = normalize(vTx * gG.x + vTy * gG.y + vTz);
        }`,
      );
  };

  /* ---------- Benda tetap ---------- */
  const lantai = new Mesh(new CircleGeometry(4.6, 48), m.lantai);
  lantai.rotation.x = -Math.PI / 2;
  lantai.receiveShadow = true;
  lantai.renderOrder = -2;
  scene.add(lantai);
  const ganjal = new Group();
  for (const x of [-0.72, 0.72]) {
    const b = new Mesh(balokKayu(0.14, 0.1, 1.05, 3), m.ganjal);
    b.position.set(x, 0.05, 0);
    b.castShadow = b.receiveShadow = true;
    ganjal.add(b);
  }
  scene.add(ganjal);
  const bidangHalaman = new Mesh(new PlaneGeometry(1, 1), m.halaman);
  scene.add(bidangHalaman);
  const sinar = new Mesh(new PlaneGeometry(1, 1), m.sinar);
  sinar.rotation.x = -Math.PI / 2;
  sinar.position.y = 0.004;
  sinar.renderOrder = -1;
  scene.add(sinar);

  /* ---------- Tatal (serutan kayu) ---------- */
  const TATAL = hp ? 70 : 130;
  const lengkung = new CylinderGeometry(0.016, 0.02, 0.011, 9, 1, true, 0, 4.4);
  const tatal = new InstancedMesh(lengkung, m.tatal, TATAL);
  tatal.frustumCulled = false;
  tatal.castShadow = true;
  scene.add(tatal);
  type Serpih = { p: Vector3; v: Vector3; r: Vector3; s: number; umur: number };
  const serpih: Serpih[] = Array.from({ length: TATAL }, () => ({
    p: new Vector3(0, -5, 0),
    v: new Vector3(),
    r: new Vector3(),
    s: 0,
    umur: 99,
  }));
  let giliran = 0;
  const boneka = new Object3D();
  const sebar = (x: number, y: number, z: number, n: number, kuat = 1) => {
    if (pelan.matches) return;
    for (let i = 0; i < n; i++) {
      const s = serpih[giliran++ % TATAL]!;
      s.p.set(x + (Math.random() - 0.5) * 0.03, y, z);
      s.v.set(
        (Math.random() - 0.5) * 0.9 * kuat,
        0.3 + Math.random() * 0.9 * kuat,
        0.35 + Math.random() * 0.9 * kuat,
      );
      s.r.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      s.s = 0.6 + Math.random() * 1.2;
      s.umur = 0;
    }
  };
  const gerakTatal = (dt: number) => {
    let hidup = false;
    serpih.forEach((s, i) => {
      if (s.umur < 5) {
        hidup = true;
        s.umur += dt;
        if (s.p.y > 0.012) {
          s.v.y -= 5.5 * dt;
          s.v.multiplyScalar(1 - 1.2 * dt);
          s.p.addScaledVector(s.v, dt);
          s.r.x += dt * 5;
          s.r.y += dt * 3;
          if (s.p.y < 0.012) s.p.y = 0.012;
        }
      }
      const b = s.umur < 5 ? s.s * (1 - halus(4, 5, s.umur)) : 0;
      boneka.position.copy(s.p);
      boneka.rotation.set(s.r.x, s.r.y, s.r.z);
      boneka.scale.setScalar(b);
      boneka.updateMatrix();
      tatal.setMatrixAt(i, boneka.matrix);
    });
    tatal.instanceMatrix.needsUpdate = true;
    return hidup;
  };

  /* ---------- Benda yang mengikuti ukuran ---------- */
  let pintu: Pintu | null = null;
  let papan: Papan[] = [];
  let kayu: MeshStandardMaterial[] = [];
  const rakit = new Group();
  scene.add(rakit);
  let daun: { g: Group; arah: number }[] = [];
  let tiang: { o: Mesh; di: Vector3; dari: Vector3 }[] = [];
  let tembok: Mesh[] = [];
  let W = 1.6;
  let H = 2.2;
  let muka = 0.06;
  let dalam = 0.15;
  const gores: Goresan[] = [];
  const buangGeo = () => {
    rakit.traverse((o) => o instanceof Mesh && (o.geometry as BufferGeometry).dispose());
    rakit.clear();
  };

  const lukis = () => {
    if (!pintu) return;
    const r = hp ? 5 : 7;
    const w = Math.round(pintu.lebar * r);
    const h = Math.round(pintu.tinggi * r);
    if (ukirKanvas.width !== w || ukirKanvas.height !== h) {
      ukirKanvas.width = w;
      ukirKanvas.height = h;
      ukirTex.dispose();
      ukirTex = new CanvasTexture(ukirKanvas);
      ukirTex.minFilter = LinearMipmapLinearFilter;
      ukirTex.magFilter = LinearFilter;
      ukirTex.anisotropy = 8;
      u.uUkir.value = ukirTex;
      u.uTitik.value.set(1 / w, 1 / h);
      // Alur sedalam kira-kira 1 cm; selisih diambil dari dua titik bersebelahan
      u.uKuat.value = (r * 1.05) / 2;
    }
    lukisMotif(ukirKanvas, pintu.motif, pintu.daun, pintu.lebar, pintu.tinggi, gores);
    ukirTex.needsUpdate = true;
  };

  const bangun = () => {
    if (!pintu) return;
    buangGeo();
    W = pintu.lebar / 100;
    H = pintu.tinggi / 100;
    const k = cariKusen(pintu.kusen)!;
    muka = k.muka / 100;
    dalam = k.dalam / 100;
    u.uLuas.value.set(W, H);

    const n = pintu.daun === 2 ? 8 : 7;
    kayu = [m.papan, m.kulit, m.ujung];
    papan = Array.from({ length: n }, (_, i) => new Papan(i, n, kayu));
    papan.forEach((p) => rakit.add(p.mesh));

    // Daun pintu: bilah yang sama, sekarang menyatu
    daun = [];
    const per = n / pintu.daun;
    const lb = W / n;
    const celah = 0.0015;
    for (let d = 0; d < pintu.daun; d++) {
      const pos: number[] = [];
      const nor: number[] = [];
      const uv: number[] = [];
      const tuju: number[] = [];
      const rona: number[] = [];
      const lw = W / pintu.daun;
      // Engsel: daun kiri di kiri, daun kanan di kanan
      const engsel = d === 0 ? 0 : W;
      for (let i = d * per; i < (d + 1) * per; i++) {
        const x0 = i * lb + (i === d * per ? celah : 0);
        const x1 = (i + 1) * lb - (i === (d + 1) * per - 1 ? celah : 0);
        const g = new BoxGeometry(x1 - x0, H - 0.006, TEBAL).toNonIndexed();
        const p = g.attributes.position!;
        const q = g.attributes.normal!;
        const t = 0.965 + ((i * 0.43) % 1) * 0.07;
        for (let v = 0; v < p.count; v++) {
          const x = p.getX(v) + (x0 + x1) / 2;
          const y = p.getY(v) + H / 2;
          pos.push(x - engsel, y, p.getZ(v));
          nor.push(q.getX(v), q.getY(v), q.getZ(v));
          uv.push(...uvSerat(i, x - (i + 0.5) * lb + (i + 0.5) * lb, y));
          tuju.push(x, y, Math.abs(q.getZ(v)) > 0.5 ? 1 : 0);
          rona.push(t, t, t);
        }
        g.dispose();
      }
      const g = new BufferGeometry();
      g.setAttribute('position', new Float32BufferAttribute(pos, 3));
      g.setAttribute('normal', new Float32BufferAttribute(nor, 3));
      g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
      g.setAttribute('aPintu', new Float32BufferAttribute(tuju, 3));
      g.setAttribute('color', new Float32BufferAttribute(rona, 3));
      const mesh = new Mesh(g, daunBahan);
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.name = 'daun';
      const grup = new Group();
      grup.add(mesh);
      // Gagang di sisi pertemuan
      const s = d === 0 ? 1 : -1;
      const gx = s * (lw - 0.075);
      const pj = pintu.daun === 2 ? Math.min(1.1, H * 0.46) : 0.34;
      for (const zz of [1, -1]) {
        const batang = new Mesh(new CylinderGeometry(0.0125, 0.0125, pj, 14), m.besi);
        batang.position.set(gx, H * 0.47, zz * 0.062);
        batang.castShadow = true;
        grup.add(batang);
        for (const yy of [-0.4, 0.4]) {
          const kaki = new Mesh(new CylinderGeometry(0.008, 0.008, 0.045, 10), m.besi);
          kaki.rotation.x = Math.PI / 2;
          kaki.position.set(gx, H * 0.47 + yy * pj, zz * 0.04);
          grup.add(kaki);
        }
      }
      grup.children.slice(1).forEach((o) => (o.name = 'gagang'));
      rakit.add(grup);
      daun.push({ g: grup, arah: s });
    }

    // Kusen: dua tiang dan satu ambang
    tiang = [];
    const pasang = (
      w: number,
      h: number,
      x: number,
      y: number,
      dx: number,
      dy: number,
      b: number,
    ) => {
      const o = new Mesh(balokKayu(w, h, dalam, b), m.kusen);
      o.castShadow = o.receiveShadow = true;
      rakit.add(o);
      tiang.push({ o, di: new Vector3(x, y, 0), dari: new Vector3(x + dx, y + dy, 0.5) });
    };
    pasang(muka, H + 0.004, -W / 2 - muka / 2, H / 2, -1.5, 0, 11);
    pasang(muka, H + 0.004, W / 2 + muka / 2, H / 2, 1.5, 0, 14);
    pasang(W + 2 * muka + 0.16, muka, 0, H + muka / 2 + 0.002, 0, 1.3, 17);

    // Tembok bata mengelilingi lubang pintu
    tembok = [];
    const sisi = 0.72;
    const atas = 0.42;
    const t = 0.13;
    const lubang = W + 2 * muka;
    const tb = (w: number, h: number, x: number, y: number) => {
      const g = new BoxGeometry(w, h, t);
      const p = g.attributes.position!;
      const q = g.attributes.normal!;
      for (let i = 0; i < p.count; i++) {
        const px = p.getX(i) + x;
        const py = p.getY(i) + y;
        const pz = p.getZ(i);
        g.attributes.uv!.setXY(
          i,
          (Math.abs(q.getX(i)) > 0.5 ? pz + px : px) / 1.2,
          (Math.abs(q.getY(i)) > 0.5 ? pz + py : py) / 1.2,
        );
      }
      const o = new Mesh(g, m.bata);
      o.position.set(x, y, 0);
      o.castShadow = o.receiveShadow = true;
      rakit.add(o);
      tembok.push(o);
    };
    const tl = H + muka;
    tb(sisi, tl, -lubang / 2 - sisi / 2, tl / 2);
    tb(sisi, tl, lubang / 2 + sisi / 2, tl / 2);
    tb(lubang + 2 * sisi, atas, 0, tl + atas / 2);
    bidangHalaman.scale.set(W + 0.9, H + 0.9, 1);
    lukis();
  };

  /* ---------- Keadaan ---------- */
  const pelan = window.matchMedia('(prefers-reduced-motion: reduce)');
  const nilai = { t: 0, buka: 0, yaw: 0, pitch: 0, ukir: 0, pahat: 1 };
  const tuju = { t: 0, buka: 0, yaw: 0, pitch: 0, ukir: 0 };
  let laju = 3; // tahap per detik
  let modeUkir = false;
  let cermin = true;
  let mata = 2.2;
  let Lw = 1;
  let Lh = 1;
  let tata: Tata = { x: 0, y: 0, w: 1, h: 1 };
  let tampak = true;
  let bayangan = true;
  let kotor = false;
  let raf = 0;
  let lalu = 0;
  let buang = false;

  const qBaring = new Quaternion().setFromRotationMatrix(
    new Matrix4().makeBasis(new Vector3(0, 0, 1), new Vector3(1, 0, 0), new Vector3(0, 1, 0)),
  );
  const qTegak = new Quaternion();
  const vA = new Vector3();
  const vB = new Vector3();
  const warnaJadi = new Color();

  const terapkan = () => {
    if (!pintu) return;
    const t = nilai.t;
    const n = papan.length;
    const lb = W / n;
    const jadi = t >= 1.66;
    const P = Math.max(2.1, H);

    /* Papan */
    const belah = halus(0.08, 1, t);
    for (const p of papan) {
      p.mesh.visible = !jadi;
      if (jadi) continue;
      const urut = p.i / n;
      const s = halus(1.02 + urut * 0.22, 1.36 + urut * 0.26, t);
      const rapi = Math.max(0.18 * halus(0.6, 1, t), s);
      p.bentuk(rapi, campur(P, H - 0.006, s), lb, (p.i + 0.5) * lb);
      const zc = (p.z0 + p.z1) / 2;
      const y = 0.1 + R + zc + belah * (p.i * 0.115 + 0.03);
      vA.set((p.i % 2 ? 0.07 : -0.07) * belah, y, (p.i % 3 ? 0.03 : -0.05) * belah);
      vB.set(-W / 2 + (p.i + 0.5) * lb, H / 2, 0);
      // Papan terangkat dari tumpukan lalu berdiri
      p.mesh.position.lerpVectors(vA, vB, s);
      p.mesh.position.z += Math.sin(s * Math.PI) * 0.25;
      p.mesh.position.x += (1 - s) * s * (p.i - (n - 1) / 2) * 0.3;
      p.mesh.quaternion.slerpQuaternions(qBaring, qTegak, s);
    }
    m.kulit.color.lerpColors(KULIT, NATURAL, halus(0.75, 1.15, t));
    const peta = t > 1.05 ? serat : kulit;
    if (m.kulit.map !== peta) m.kulit.map = peta;
    ganjal.visible = t < 1.5;
    ganjal.scale.setScalar(1 - halus(1.2, 1.5, t) || 0.001);

    /* Daun pintu */
    u.uMaju.value = Math.min(jepit((t - 1.68) / 0.32), nilai.pahat);
    const poles = halus(2.02, 2.4, t);
    warnaJadi.set(cariWarna(pintu.warna)!.hex);
    daunBahan.color.lerpColors(NATURAL, warnaJadi, poles);
    m.kusen.color.copy(daunBahan.color);
    daunBahan.roughness = pintu.warna === 'natural' ? 0.6 : campur(0.6, 0.4, poles);
    m.kusen.roughness = daunBahan.roughness;
    const masuk = halus(2.2, 2.75, t);
    const zd = campur(0, -dalam / 2 + TEBAL / 2 + 0.012, masuk);
    daun.forEach((d, i) => {
      d.g.visible = jadi;
      d.g.position.set(i ? W / 2 : -W / 2, 0.003, zd);
      d.g.rotation.y = d.arah * nilai.buka * 1.38;
      for (const o of d.g.children) if (o.name === 'gagang') o.visible = t > 2.55;
    });

    /* Kusen dan tembok */
    tiang.forEach((k, i) => {
      const s = halus(2.05 + i * 0.13, 2.4 + i * 0.13, t);
      k.o.visible = s > 0.001;
      k.o.position.lerpVectors(k.dari, k.di, s);
      k.o.rotation.z = (1 - s) * [0.35, -0.35, 0.12][i]!;
    });
    const naik = halus(2.35, 3, t);
    // Tembok turun selama mengukir supaya tidak menutupi judul
    potong.constant = naik * (1 - nilai.ukir) * (H + muka + 0.43);
    tembok.forEach((o) => (o.visible = naik > 0.001 && nilai.ukir < 0.999));
    bidangHalaman.visible = nilai.buka > 0.002 && t > 2.9;
    const y = arahYaw();
    bidangHalaman.position.set(-Math.sin(y) * 1.5, H / 2 - 0.05, -1.5);
    m.sinar.opacity = nilai.buka * 0.62;
    sinar.visible = nilai.buka > 0.002;
    sinar.scale.set(W * 1.7, 2.6, 1);
    sinar.position.z = 0.75;
  };

  /* ---------- Kamera: tiap tahap punya sudut sendiri ---------- */
  const sudut = () => {
    const P = Math.max(2.1, H);
    return [
      { yaw: 0.74, pitch: 0.26, y: 0.4, w: P * 0.98, h: 1.15 },
      { yaw: 0.6, pitch: 0.2, y: 0.72, w: P * 1.06, h: 1.75 },
      { yaw: -0.3, pitch: 0.05, y: H / 2, w: W + 0.7, h: H + 0.32 },
      { yaw: -0.26, pitch: 0.06, y: (H + 0.46) / 2, w: W + 1.72, h: H + 0.72 },
    ];
  };
  const kini = { yaw: 0, pitch: 0, y: 1, w: 2, h: 2 };
  const hitungSudut = () => {
    const s = sudut();
    const i = Math.min(2, Math.floor(nilai.t));
    const f = i === 1 ? halus(0, 0.3, nilai.t - 1) : halus(0.05, 0.95, nilai.t - i);
    const a = s[i]!;
    const b = s[i + 1]!;
    // Mundur sebentar saat papan sedang berdiri
    const lega = 1 + 0.38 * halus(1.02, 1.18, nilai.t) * (1 - halus(1.45, 1.75, nilai.t));
    for (const k of ['yaw', 'pitch', 'y', 'w', 'h'] as const) {
      kini[k] = campur(a[k], b[k], f) * (k === 'w' || k === 'h' ? lega : 1);
      const dekat = { yaw: 0, pitch: 0.01, y: H / 2, w: W + 0.24, h: H + 0.16 };
      kini[k] = campur(kini[k], dekat[k], halus(0, 1, nilai.ukir));
    }
  };
  const arahYaw = () => kini.yaw + nilai.yaw;
  const kamera = () => {
    hitungSudut();
    const tan = Math.tan((cam.fov * Math.PI) / 360);
    const jauh =
      Math.max(kini.w / (2 * tan * (tata.w / Lh)), kini.h / (2 * tan * (tata.h / Lh))) + 0.25;
    mata = jauh;
    const y = arahYaw();
    const p = Math.max(0.005, kini.pitch + nilai.pitch);
    cam.aspect = Lw / Lh;
    cam.position.set(
      Math.sin(y) * Math.cos(p) * jauh,
      kini.y + Math.sin(p) * jauh,
      Math.cos(y) * Math.cos(p) * jauh,
    );
    cam.lookAt(0, kini.y, 0);
    cam.setViewOffset(
      Lw,
      Lh,
      -(tata.x + tata.w / 2 - Lw / 2),
      -(tata.y + tata.h / 2 - Lh / 2),
      Lw,
      Lh,
    );
    cam.updateMatrixWorld();
  };

  const gambar = () => {
    gl.shadowMap.needsUpdate = bayangan;
    bayangan = false;
    gl.render(scene, cam);
  };

  let laporT = -1;
  const putar = (w: number) => {
    raf = 0;
    if (buang || !pintu) return;
    if (kotor) {
      kotor = false;
      bangun();
      bayangan = true;
    }
    const dt = Math.min(0.05, lalu ? (w - lalu) / 1000 : 0.016);
    lalu = w;
    let aktif = false;
    const dekati = (a: number, b: number, l: number) => {
      if (Math.abs(b - a) < 0.0006) return b;
      aktif = true;
      return pelan.matches ? b : a + (b - a) * (1 - Math.exp(-dt * l));
    };
    const t0 = nilai.t;
    if (nilai.t !== tuju.t) {
      const d = tuju.t - nilai.t;
      const langkah = laju * dt;
      nilai.t = pelan.matches || Math.abs(d) <= langkah ? tuju.t : nilai.t + Math.sign(d) * langkah;
      aktif = true;
      bayangan = true;
    }
    // Serutan keluar selama kayu dibelah dan diukir
    if (nilai.t > t0 && nilai.t - t0 < 0.2) {
      if (nilai.t < 0.7 && Math.random() < 0.7)
        sebar((Math.random() - 0.5) * 2, 0.2 + Math.random() * 0.5, R * 0.9, 2, 0.6);
      if (nilai.t > 1.68 && nilai.t < 2) {
        const y = H * (1 - (nilai.t - 1.68) / 0.32);
        for (let i = 0; i < 4; i++) sebar((Math.random() - 0.5) * W, y, 0.03, 1, 0.8);
      }
    }
    if (nilai.pahat < 1) {
      nilai.pahat = Math.min(1, nilai.pahat + dt / 1.5);
      aktif = true;
      if (nilai.t > 2 && nilai.buka < 0.1)
        for (let i = 0; i < 3; i++)
          sebar((Math.random() - 0.5) * W, H * (1 - nilai.pahat), 0.04 - dalam / 2, 1, 0.7);
    }
    const b0 = nilai.buka;
    nilai.buka = dekati(nilai.buka, nilai.t > 2.9 ? tuju.buka : 0, 3.2);
    if (nilai.buka !== b0) bayangan = true;
    nilai.yaw = dekati(nilai.yaw, tuju.yaw, 8);
    nilai.pitch = dekati(nilai.pitch, tuju.pitch, 8);
    nilai.ukir = dekati(nilai.ukir, tuju.ukir, 4);
    if (gerakTatal(dt)) aktif = bayangan = true;
    kamera();
    terapkan();
    gambar();
    if (nilai.t !== laporT) aksi.tahap((laporT = nilai.t));
    if (aktif && tampak) raf = requestAnimationFrame(putar);
    else lalu = 0;
  };
  const minta = () => {
    if (!raf && tampak && !buang) raf = requestAnimationFrame(putar);
  };

  /* ---------- Sentuhan ---------- */
  const penunjuk = new Raycaster();
  const kena = (cx: number, cy: number) => {
    if (nilai.t < 2) return null;
    const r = el.getBoundingClientRect();
    penunjuk.setFromCamera(
      new Vector2(((cx - r.left) / r.width) * 2 - 1, 1 - ((cy - r.top) / r.height) * 2),
      cam,
    );
    return (
      penunjuk.intersectObjects(
        daun.map((d) => d.g),
        true,
      )[0] ?? null
    );
  };
  /** Titik di daun pintu, dalam pecahan lebar & tinggi */
  const diPintu = (cx: number, cy: number): [number, number] | null => {
    const h = kena(cx, cy);
    if (!h) return null;
    return [jepit((h.point.x + W / 2) / W), jepit(1 - h.point.y / H)];
  };
  let tarik: { id: number; x: number; y: number; yaw: number; pitch: number; jauh: number } | null =
    null;
  let pahat: { id: number; g: Goresan[] } | null = null;
  const pahatKe = (e: PointerEvent) => {
    const p = diPintu(e.clientX, e.clientY);
    if (!pahat || !p || !pintu) return;
    pahat.g.forEach((g, i) => {
      const q: [number, number] = i ? [1 - p[0], p[1]] : p;
      const a = g.titik[g.titik.length - 1];
      if (a && Math.hypot((a[0] - q[0]) * W, (a[1] - q[1]) * H) < 0.004) return;
      g.titik.push(q);
      lukisGores(ukirKanvas, pintu!.lebar, pintu!.tinggi, g, g.titik.length - 1);
      sebar((q[0] - 0.5) * W, (1 - q[1]) * H, 0.04 - dalam / 2, 1, 0.5);
    });
    ukirTex.needsUpdate = true;
    minta();
  };
  const turun = (e: PointerEvent) => {
    if (e.button || tarik || pahat) return;
    if (modeUkir) {
      if (nilai.ukir < 0.9 || nilai.buka > 0.02 || !diPintu(e.clientX, e.clientY)) return;
      el.setPointerCapture(e.pointerId);
      const cm = 2.2;
      pahat = {
        id: e.pointerId,
        g: Array.from({ length: cermin ? 2 : 1 }, () => ({ titik: [], cm })),
      };
      gores.push(...pahat.g);
      pahatKe(e);
      return;
    }
    tarik = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      yaw: tuju.yaw,
      pitch: tuju.pitch,
      jauh: 0,
    };
  };
  const geser = (e: PointerEvent) => {
    if (pahat) {
      if (e.pointerId === pahat.id)
        for (const k of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) pahatKe(k);
      return;
    }
    if (!tarik) {
      if (e.pointerType === 'mouse') aksi.arahkan(nilai.t > 2.9 && !!kena(e.clientX, e.clientY));
      return;
    }
    if (e.pointerId !== tarik.id) return;
    const dx = e.clientX - tarik.x;
    const dy = e.clientY - tarik.y;
    tarik.jauh = Math.max(tarik.jauh, Math.hypot(dx, dy));
    if (tarik.jauh < 6) return;
    if (!el.hasPointerCapture(e.pointerId)) el.setPointerCapture(e.pointerId);
    tuju.yaw = jepit(
      tarik.yaw - (dx / Math.max(320, tata.w)) * 1.5,
      -0.42 - kini.yaw * 0.6,
      0.62 - kini.yaw * 0.6,
    );
    // Dengan jari, gerak tegak dipakai untuk menggulir halaman
    if (e.pointerType === 'mouse') tuju.pitch = jepit(tarik.pitch + (dy / Lh) * 0.8, -0.05, 0.4);
    minta();
  };
  const lepas = (e: PointerEvent) => {
    if (pahat && e.pointerId === pahat.id) {
      pahat = null;
      gores.splice(0, gores.length, ...gores.filter((g) => g.titik.length));
      aksi.gores(gores.length);
      return;
    }
    if (!tarik || e.pointerId !== tarik.id) return;
    const ketuk = tarik.jauh < 6 && e.type === 'pointerup' && nilai.t > 2.9;
    tarik = null;
    if (!ketuk || !kena(e.clientX, e.clientY)) return;
    tuju.buka = tuju.buka ? 0 : 1;
    aksi.buka(!!tuju.buka);
    minta();
  };
  el.addEventListener('pointerdown', turun);
  el.addEventListener('pointermove', geser);
  el.addEventListener('pointerup', lepas);
  el.addEventListener('pointercancel', lepas);
  const pantau = new IntersectionObserver(([e]) => {
    tampak = !!e?.isIntersecting;
    minta();
  });
  pantau.observe(el);

  let pertama = true;
  return {
    atur(p: Pintu) {
      const lama = pintu;
      pintu = p;
      if (
        !lama ||
        lama.daun !== p.daun ||
        lama.lebar !== p.lebar ||
        lama.tinggi !== p.tinggi ||
        lama.kusen !== p.kusen
      )
        kotor = true;
      else if (lama.motif !== p.motif) {
        lukis();
        bayangan = true;
        // Motif baru diukir dari atas ke bawah
        if (!pelan.matches) nilai.pahat = 0;
      }
      if (pertama) {
        pertama = false;
        kotor = false;
        bangun();
        gerakTatal(0);
        kamera();
        terapkan();
        gambar();
        aksi.siap();
      }
      minta();
    },
    tahap(t: number, cepat: number) {
      tuju.t = jepit(t, 0, 3);
      laju = cepat;
      if (t < 2.95 && tuju.buka) {
        tuju.buka = 0;
        aksi.buka(false);
      }
      tuju.yaw = tuju.pitch = 0;
      minta();
    },
    buka(b: boolean) {
      tuju.buka = b ? 1 : 0;
      minta();
    },
    modeUkir(b: boolean) {
      modeUkir = b;
      tuju.ukir = b ? 1 : 0;
      if (b) {
        tuju.buka = tuju.yaw = tuju.pitch = 0;
        aksi.buka(false);
      }
      minta();
    },
    cermin(b: boolean) {
      cermin = b;
    },
    urung(semua: boolean) {
      if (semua) gores.length = 0;
      else {
        const a = gores.pop();
        // Goresan cermin dihapus sepasang
        const b = gores[gores.length - 1];
        if (
          a &&
          b &&
          a.titik.length === b.titik.length &&
          a.titik.every(
            (p, i) => Math.abs(p[0] + b.titik[i]![0] - 1) < 1e-6 && p[1] === b.titik[i]![1],
          )
        )
          gores.pop();
      }
      lukis();
      aksi.gores(gores.length);
      minta();
    },
    /** Gambar pintu untuk dikirim lewat WhatsApp */
    async foto(judul: string, ket: string) {
      const [w, h] = [1080, 1350];
      const simpan = { ...tata, Lw, Lh, ...nilai };
      const dpr = gl.getPixelRatio();
      Object.assign(nilai, {
        t: 3,
        buka: 0,
        yaw: 0,
        pitch: 0,
        ukir: gores.length ? 1 : 0,
        pahat: 1,
      });
      Lw = w;
      Lh = h;
      tata = { x: 60, y: 60, w: w - 120, h: h - 280 };
      gl.setPixelRatio(1);
      gl.setSize(w, h, false);
      bayangan = true;
      kamera();
      terapkan();
      gambar();
      const [c, x] = kanvas(w, h);
      x.fillStyle = '#e6e4de';
      x.fillRect(0, 0, w, h);
      x.drawImage(el, 0, 0);
      x.fillStyle = '#211c17';
      x.fillRect(0, h - 170, w, 170);
      x.fillStyle = '#f4efe7';
      x.font = `600 46px ${getComputedStyle(document.querySelector('h1') ?? document.body).fontFamily}`;
      x.fillText(judul, 60, h - 98, w - 120);
      x.fillStyle = '#d9cfc2';
      x.font = `500 29px ${getComputedStyle(document.body).fontFamily}`;
      x.fillText(ket, 60, h - 48, w - 120);
      ({ Lw, Lh } = simpan);
      tata = { x: simpan.x, y: simpan.y, w: simpan.w, h: simpan.h };
      for (const k of ['t', 'buka', 'yaw', 'pitch', 'ukir', 'pahat'] as const) nilai[k] = simpan[k];
      gl.setPixelRatio(dpr);
      gl.setSize(Lw, Lh, false);
      bayangan = true;
      kamera();
      terapkan();
      gambar();
      return new Promise<Blob | null>((r) => c.toBlob(r, 'image/jpeg', 0.9));
    },
    ukuran(w: number, h: number, t: Tata) {
      Lw = Math.max(1, w);
      Lh = Math.max(1, h);
      tata = { ...t, w: Math.max(40, t.w), h: Math.max(40, t.h) };
      // Paling banyak sekitar 3,4 juta piksel supaya tetap ringan di layar besar
      gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3.4e6 / (Lw * Lh))));
      gl.setSize(Lw, Lh, false);
      if (!pintu || pertama) return;
      kamera();
      terapkan();
      gambar();
    },
    /** Untuk pengujian */
    keadaan: () => ({ ...nilai, gores: gores.length, mata, segitiga: gl.info.render.triangles }),
    hapus() {
      buang = true;
      cancelAnimationFrame(raf);
      pantau.disconnect();
      el.removeEventListener('pointerdown', turun);
      el.removeEventListener('pointermove', geser);
      el.removeEventListener('pointerup', lepas);
      el.removeEventListener('pointercancel', lepas);
      scene.traverse((o) => o instanceof Mesh && (o.geometry as BufferGeometry).dispose());
      tatal.dispose();
      Object.values(m).forEach((x) => x.dispose());
      daunBahan.dispose();
      kosongTex.forEach((x) => x.dispose());
      ukirTex.dispose();
      env.dispose();
      gl.dispose();
    },
  };
}
export type Bengkel = ReturnType<typeof buatBengkel>;
