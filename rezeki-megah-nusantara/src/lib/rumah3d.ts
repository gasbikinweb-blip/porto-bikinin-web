// Model 3D sederhana BS House, disusun dari foto desainnya. Satuan meter, sisi depan di z = 0.
// Bidang potong bergerak dari kiri ke kanan: kirinya bangunan jadi, kanannya garis gambar kerja.
import {
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  EdgesGeometry,
  Float32BufferAttribute,
  Group,
  HemisphereLight,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshStandardMaterial,
  NeutralToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  Plane,
  PointLight,
  RepeatWrapping,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three';

const KIRI = -8.2;
const KANAN = 6.8;
const PUSAT = new Vector3(-0.75, 1.2, -2.4);
const RADIUS = 8.7;

function tekstur(
  gambar: (x: CanvasRenderingContext2D, n: number) => void,
  lebar: number,
  tinggi: number,
) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  gambar(c.getContext('2d')!, 256);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  t.repeat.set(1 / lebar, 1 / tinggi);
  t.anisotropy = 8;
  return t;
}
/** Kotak-kotak berjarak: ubin terakota tegak, paving, papan kayu */
const susun =
  (nat: string, warna: string[], kolom: number, baris: number, celah: number) =>
  (x: CanvasRenderingContext2D, n: number) => {
    x.fillStyle = nat;
    x.fillRect(0, 0, n, n);
    for (let b = 0; b < baris; b++)
      for (let k = 0; k < kolom; k++) {
        x.fillStyle = warna[(k * 7 + b * 5 + ((k * b) % 3)) % warna.length]!;
        x.fillRect((k * n) / kolom, (b * n) / baris, n / kolom - celah, n / baris - celah);
      }
  };

export class Rumah3D {
  private r: WebGLRenderer;
  private scene = new Scene();
  private cam = new PerspectiveCamera(30, 1, 0.5, 80);
  private padat = new Plane(new Vector3(-1, 0, 0), KIRI);
  private garis = new Plane(new Vector3(1, 0, 0), -KIRI);
  private bahan: Record<string, MeshStandardMaterial>;
  private mGaris: LineBasicMaterial;
  private bidang = new Group();
  private lampu: [PointLight, number, number][] = [];
  private kini = { az: 0.5, el: 0.2 };
  private tuju = { az: 0.5, el: 0.2 };
  private raf = 0;
  private lalu = 0;
  private lambat = 0;
  private w = 1;
  private h = 1;

  constructor(canvas: HTMLCanvasElement) {
    const r = (this.r = new WebGLRenderer({ canvas, antialias: true, alpha: true }));
    r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    r.toneMapping = NeutralToneMapping;
    r.localClippingEnabled = true;
    r.shadowMap.enabled = true;
    r.shadowMap.type = PCFShadowMap;

    const b = (o: ConstructorParameters<typeof MeshStandardMaterial>[0]) =>
      new MeshStandardMaterial({
        roughness: 0.9,
        side: DoubleSide,
        clippingPlanes: [this.padat],
        clipShadows: true,
        ...o,
      });
    const kayu = ['#8a4f2c', '#7c4526', '#935733', '#84492a'];
    this.bahan = {
      terakota: b({
        map: tekstur(
          susun('#4c3028', ['#95604c', '#8a5644', '#9d6853', '#8f5b48'], 8, 2, 4),
          1,
          1.1,
        ),
      }),
      gelap: b({ color: '#4a4b4f' }),
      roster: b({ color: '#2a2a2b', roughness: 0.75 }),
      krem: b({ color: '#cfc0a8' }),
      beton: b({ color: '#8d8a84', roughness: 0.6 }),
      atap: b({ color: '#5a5855' }),
      paving: b({
        map: tekstur(
          susun('#3f433a', ['#77736c', '#6c6962', '#827d75', '#716d66'], 5, 5, 5),
          1.4,
          1.4,
        ),
      }),
      kerikil: b({ color: '#5b554d' }),
      kayu: b({ map: tekstur(susun('#4c2a17', kayu, 8, 1, 3), 1, 1), roughness: 0.6 }),
      kaca: b({ color: '#ffd9a0', emissive: '#ffb45c', emissiveIntensity: 0.4, roughness: 0.2 }),
      nyala: b({ color: '#fff0cf', emissive: '#ffc36b', emissiveIntensity: 2.4 }),
      daun: b({ color: '#64854a', roughness: 0.7 }),
      batang: b({ color: '#a2957f' }),
    };
    this.mGaris = new LineBasicMaterial({
      color: '#d8b46c',
      transparent: true,
      opacity: 0.8,
      clippingPlanes: [this.garis],
    });

    const langit = new HemisphereLight('#dbe4f2', '#6b625a', 2);
    const senja = new DirectionalLight('#fff1e0', 2.1);
    senja.position.set(-7, 9, 11);
    senja.target.position.copy(PUSAT);
    senja.castShadow = true;
    senja.shadow.mapSize.set(2048, 2048);
    senja.shadow.normalBias = 0.04;
    Object.assign(senja.shadow.camera, {
      left: -11,
      right: 11,
      top: 9,
      bottom: -9,
      near: 1,
      far: 34,
    });
    this.scene.add(langit, senja, senja.target);
    this.bangun();
    this.geser(0);
  }

  private pasang(g: BufferGeometry, b: string, garis = true) {
    const m = new Mesh(g, this.bahan[b]);
    m.castShadow = b !== 'nyala' && b !== 'kaca';
    m.receiveShadow = true;
    this.scene.add(m);
    if (garis) this.scene.add(new LineSegments(new EdgesGeometry(g, 30), this.mGaris));
  }
  /** Balok dari titik (x, y, z) ke (x2, y2, z2); UV memakai ukuran nyata */
  private balok(
    b: string,
    x: number,
    x2: number,
    y: number,
    y2: number,
    z: number,
    z2: number,
    garis = true,
  ) {
    const g = new BoxGeometry(x2 - x, y2 - y, z2 - z);
    g.translate((x + x2) / 2, (y + y2) / 2, (z + z2) / 2);
    const [p, n, uv] = [g.attributes.position!, g.attributes.normal!, g.attributes.uv!];
    for (let i = 0; i < p.count; i++) {
      const datar = Math.abs(n.getY(i)) > 0.7;
      const samping = Math.abs(n.getX(i)) > 0.7;
      uv.setXY(i, samping ? p.getZ(i) : p.getX(i), datar ? p.getZ(i) : p.getY(i));
    }
    this.pasang(g, b, garis);
  }
  private roster(x: number, x2: number, y: number, y2: number, kolom: number, baris: number) {
    const t = 0.028;
    for (let i = 0; i <= kolom; i++) {
      const a = x + ((x2 - x) * i) / kolom;
      this.balok('roster', a - t, a + t, y, y2, -0.2, 0);
    }
    for (let i = 0; i <= baris; i++) {
      const a = y + ((y2 - y) * i) / baris;
      this.balok('roster', x, x2, a - t, a + t, -0.19, -0.01);
    }
  }
  private palem(x: number, z: number, tinggi: number, besar: number) {
    const batang = new CylinderGeometry(0.06, 0.1, tinggi, 10);
    batang.translate(x, tinggi / 2, z);
    this.pasang(batang, 'batang');
    const daun: number[] = [];
    const tulang: number[] = [];
    for (let i = 0; i < 13; i++) {
      const a = i * 2.4;
      const naik = 0.75 + ((i * 37) % 10) / 12;
      const titik = (t: number) =>
        new Vector3(
          x + Math.cos(a) * besar * t,
          tinggi + besar * (naik * t - 1.15 * t * t),
          z + Math.sin(a) * besar * t,
        );
      const sisi = new Vector3(-Math.sin(a), 0, Math.cos(a));
      for (let k = 0; k < 16; k++) {
        const t = 0.1 + (k / 16) * 0.9;
        const p = titik(t);
        const q = titik(t + 0.035);
        tulang.push(...titik(t).toArray(), ...titik(Math.min(1, t + 0.0563)).toArray());
        const lebar = besar * 0.42 * Math.sin(Math.PI * Math.min(0.97, t * 0.85 + 0.12));
        for (const s of [-1, 1]) {
          const u = titik(Math.min(1.12, t + 0.16)).addScaledVector(sisi, s * lebar);
          u.y -= lebar * 0.45;
          daun.push(...p.toArray(), ...q.toArray(), ...u.toArray());
        }
      }
    }
    const buat = (v: number[]) =>
      new BufferGeometry().setAttribute('position', new Float32BufferAttribute(v, 3));
    const g = buat(daun);
    g.computeVertexNormals();
    this.pasang(g, 'daun', false);
    this.scene.add(new LineSegments(buat(tulang), this.mGaris));
  }
  private bola(x: number, y: number, z: number, kuat: number, jauh: number) {
    const l = new PointLight('#ffc88c', kuat, jauh, 1.6);
    l.position.set(x, y, z);
    this.scene.add(l);
    this.lampu.push([l, x, kuat]);
  }

  private bangun() {
    const k = this.balok.bind(this);
    // Halaman
    k('paving', -8, 6.6, -0.12, 0, -8.6, 3.2);
    // Dinding depan kiri: plester gelap, jendela memanjang, terakota
    k('gelap', -7, -1.62, 0, 0.9, -0.25, 0);
    k('kaca', -6.9, -1.66, 0.94, 1.46, -0.16, -0.12);
    for (const x of [-7, -5.7, -4.35, -3, -1.7]) k('roster', x, x + 0.08, 0.9, 1.5, -0.2, -0.04);
    k('terakota', -7, -1.62, 1.5, 3.4, -0.25, 0.04);
    this.roster(-1.6, -0.5, 0.02, 3.3, 8, 14);
    // Pilar dan dinding samping terakota dengan lampu bundar
    k('terakota', -0.5, -0.2, 0, 3.6, -2.2, 0.06);
    const lampu = new CylinderGeometry(0.27, 0.27, 0.05, 32);
    lampu.rotateZ(Math.PI / 2);
    lampu.translate(-0.1, 2, -0.85);
    this.pasang(lampu, 'roster');
    const cahaya = new CylinderGeometry(0.31, 0.31, 0.03, 32);
    cahaya.rotateZ(Math.PI / 2);
    cahaya.translate(-0.17, 2, -0.85);
    this.pasang(cahaya, 'nyala', false);
    // Pintu masuk
    k('beton', -0.2, 3.4, 0, 0.12, -3.2, 0.9);
    k('krem', -0.5, -0.2, 0, 3, -3.2, -2.2);
    k('krem', -0.2, 3.4, 0.12, 3, -3.35, -3.2);
    k('kayu', 0.75, 1.75, 0.12, 2.35, -3.2, -3.13);
    k('roster', 1.6, 1.64, 1.05, 1.35, -3.13, -3.08);
    k('kayu', -0.2, 3.4, 2.72, 2.78, -3.2, -0.25);
    for (const x of [0.6, 1.9]) k('nyala', x, x + 0.12, 2.69, 2.72, -1.6, -1.48, false);
    this.roster(2.55, 3.35, 0.12, 2.72, 4, 11);
    k('gelap', 3.38, 5.6, 0, 2.75, -0.25, 0);
    k('gelap', -0.2, 5.6, 2.75, 3.35, -0.25, 0.02);
    // Taman dalam: kerikil, pijakan, dan pintu kaca ruang keluarga
    k('kerikil', -6.8, -0.5, 0, 0.05, -2.2, -0.25);
    for (const x of [-5.9, -4.6, -3.3, -2]) k('beton', x, x + 1, 0.05, 0.12, -1.6, -0.8);
    k('krem', -6.8, -5.6, 0, 3, -2.35, -2.2);
    k('kaca', -5.6, -1.6, 0.1, 2.5, -2.3, -2.26);
    for (const x of [-5.6, -4.3, -2.95, -1.68]) k('roster', x, x + 0.08, 0.05, 2.5, -2.33, -2.2);
    k('krem', -5.6, -1.6, 2.5, 3, -2.35, -2.2);
    k('krem', -1.6, -0.5, 0, 3, -2.35, -2.2);
    // Dinding samping, belakang, dan atap datar
    k('terakota', -7.02, -6.8, 0, 3.4, -2.2, -0.25);
    k('krem', -7, -6.8, 0, 3, -8, -2.2);
    k('gelap', 5.4, 5.6, 0, 3.35, -8, -0.25);
    k('krem', -7, 5.6, 0, 3, -8.2, -8);
    k('atap', -7, -0.2, 3, 3.18, -8.2, -2.05);
    k('atap', -0.2, 5.4, 3, 3.12, -8.2, -0.25);
    this.palem(-1.5, -1.25, 3.5, 1.7);
    this.palem(-5.4, -1.2, 3, 1.1);
    this.palem(-2.7, -1, 0.5, 0.62);
    this.palem(-4.4, -1, 0.45, 0.6);
    this.bola(0.35, 2, -0.7, 7, 4);
    this.bola(1.5, 2.3, -1.9, 9, 5);
    this.bola(-3.6, 1.7, -1.3, 9, 5);
    // Garis bidang potong
    const g = new BufferGeometry().setAttribute(
      'position',
      new Float32BufferAttribute(
        [
          0, 0, 3.4, 0, 4.2, 3.4, 0, 4.2, 3.4, 0, 4.2, -8.8, 0, 4.2, -8.8, 0, 0, -8.8, 0, 0, -8.8,
          0, 0, 3.4,
        ],
        3,
      ),
    );
    this.bidang.add(new LineSegments(g, new LineBasicMaterial({ color: '#f2efe8' })));
    this.scene.add(this.bidang);
  }

  /** 0 = seluruhnya gambar kerja, 1 = seluruhnya jadi */
  geser(n: number) {
    const x = KIRI + (KANAN - KIRI) * n;
    this.padat.constant = x;
    this.garis.constant = -x;
    this.bidang.position.x = x;
    this.bidang.visible = n > 0.01 && n < 0.99;
    for (const [l, lx, kuat] of this.lampu) l.intensity = lx < x ? kuat : 0;
    this.jalan();
  }
  putar(az: number, el: number) {
    this.tuju.az = Math.max(-1.25, Math.min(1.25, this.tuju.az + az));
    this.tuju.el = Math.max(0.05, Math.min(1.1, this.tuju.el + el));
    this.jalan();
  }
  ukuran(w: number, h: number) {
    if (w < 2 || h < 2) return;
    [this.w, this.h] = [w, h];
    this.r.setSize(w, h, false);
    this.jalan();
  }
  private jalan() {
    if (this.raf) return;
    this.lalu = performance.now();
    const f = (now: number) => {
      this.raf = 0;
      const dt = Math.min(80, now - this.lalu);
      this.lalu = now;
      // HP yang keberatan: turunkan ketajaman supaya tetap lancar
      if (dt > 45 && ++this.lambat === 12) this.r.setPixelRatio(1);
      const d = 1 - Math.exp(-dt / 120);
      const [k, t] = [this.kini, this.tuju];
      k.az += (t.az - k.az) * d;
      k.el += (t.el - k.el) * d;
      const c = this.cam;
      c.aspect = this.w / this.h;
      const tan = Math.tan((c.fov * Math.PI) / 360);
      const j = Math.max((RADIUS * 0.98) / (tan * c.aspect), (RADIUS * 0.52) / tan);
      c.position.set(
        PUSAT.x + Math.sin(k.az) * Math.cos(k.el) * j,
        PUSAT.y + Math.sin(k.el) * j,
        PUSAT.z + Math.cos(k.az) * Math.cos(k.el) * j,
      );
      c.far = j + 40;
      c.lookAt(PUSAT);
      c.updateProjectionMatrix();
      this.r.render(this.scene, c);
      if (Math.abs(t.az - k.az) + Math.abs(t.el - k.el) > 0.002)
        this.raf = requestAnimationFrame(f);
    };
    this.raf = requestAnimationFrame(f);
  }
  buang() {
    cancelAnimationFrame(this.raf);
    this.raf = -1;
    this.scene.traverse((o) => {
      if (o instanceof Mesh || o instanceof LineSegments) o.geometry.dispose();
    });
    for (const m of Object.values(this.bahan)) {
      m.map?.dispose();
      m.dispose();
    }
    this.r.dispose();
    this.r.forceContextLoss();
  }
}
