# Menyusun katalog 100 karya dari katalog.txt: satu model = satu karya, tanpa foto kembar.
#   foto  : "assets ud-karunia_jati/<tanggal>_<kode>/" -> public/karya/<slug>.webp (besar) dan <slug>-k.webp (kartu)
#   data  : src/data/products.ts, dan src/data/stories.ts (video di public/stories/ hasil build.py)
# Jalankan dari folder project: python scripts/karunia-assets/katalog.py
import io, os, re, shutil, subprocess
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps
import numpy as np

SRC, OUT, SINI = 'assets ud-karunia_jati', 'public/karya', 'scripts/karunia-assets'
CATS = [('panel', 'Pintu Panel', 'Panel klasik, tunggal sampai lipat.'),
        ('garis', 'Pintu Minimalis', 'Solid polos, salur, dan garis.'),
        ('ukir', 'Pintu Ukir & Motif', 'Sulur, ombak, matahari, anyam.'),
        ('kaca', 'Pintu Kaca & Jendela', 'Rangka jati dengan kaca.'),
        ('kusen', 'Kusen', '6x12, 6x15, 8x15, atau sesuai pesanan.'),
        ('bahan', 'Kayu & Papan', 'Dari gelondong sampai papan siap olah.')]
q = lambda s: "'" + s.replace("'", "\\'") + "'"
folder = {d.split('_', 1)[1].lower().replace('_', '-'): f'{SRC}/{d}' for d in os.listdir(SRC) if os.path.isdir(f'{SRC}/{d}')}


def tajam(im):
    """Buang pita polos di tepi tangkapan layar video"""
    a = np.asarray(im.convert('L'), float)
    b, k = np.where(a.std(1) > 9)[0], np.where(a.std(0) > 9)[0]
    h, w = a.shape
    if len(b) and len(k) and (b[0] > h * .04 or b[-1] < h * .96 or k[0] > w * .03 or k[-1] < w * .97):
        im = im.crop((int(k[0]), int(b[0]) + 3, int(k[-1]) + 1, int(b[-1]) - 2))
    return im


def ambil(ref):
    kode, n = ref.rsplit('/', 1)
    fs = sorted(os.listdir(folder[kode]))
    jpg = [f for f in fs if f.endswith('.jpg')]
    if jpg:
        return Image.open(f'{folder[kode]}/{jpg[int(n) - 1]}')
    v = [f for f in fs if f.endswith('.mp4')][0]  # postingan tanpa foto: ambil satu gambar dari videonya
    b = subprocess.run(['ffmpeg', '-loglevel', 'error', '-ss', '2', '-i', f'{folder[kode]}/{v}', '-frames:v', '1',
                        '-f', 'image2pipe', '-c:v', 'png', '-'], capture_output=True).stdout
    return Image.open(io.BytesIO(b))


def foto(job):
    ref, dst = job
    im = tajam(ImageOps.exif_transpose(ambil(ref)).convert('RGB'))
    besar, kecil = im.copy(), im
    besar.thumbnail((1200, 1200), Image.LANCZOS)
    besar.save(dst + '.webp', quality=74, method=6)
    kecil.thumbnail((560, 700), Image.LANCZOS)
    kecil.save(dst + '-k.webp', quality=72, method=6)
    return besar.size


def main():
    shutil.rmtree(OUT, ignore_errors=True)
    os.makedirs(OUT)
    ada = {f[:-4].split('-', 1)[1]: f[:-4] for f in os.listdir('public/stories') if f.endswith('.mp4')}
    baris, jobs, vid, asal = [], [], [], {}
    for l in open(f'{SINI}/katalog.txt', encoding='utf8'):
        if l.startswith('#') or not l.strip():
            continue
        cat, slug, nama, f, v, ket = [x.strip() for x in l.split('|')]
        f, v = f.split(), v.split()
        for r in f:
            asal.setdefault(r.rsplit('/', 1)[0], slug)
        for x in v:
            vid.append((ada[x], slug, cat, nama))
            asal.setdefault(x if x in folder else re.sub(r'-\d$', '', x), slug)
        nama_foto = [f'{OUT}/{slug}' + (f'-{i + 1}' if i else '') for i in range(len(f))]
        jobs += zip(f, nama_foto)
        tahun = os.path.basename(folder[f[0].rsplit('/', 1)[0]])[:4]
        baris.append((slug, nama, cat, tahun, ket, nama_foto))
    for isi in ([b[0] for b in baris], [b[1] for b in baris], [j[0] for j in jobs], [v[0] for v in vid]):
        assert len(set(isi)) == len(isi), 'ada yang kembar'
    assert len(baris) == 100, len(baris)
    with ThreadPoolExecutor(6) as ex:
        ukur = dict(zip([j[1] for j in jobs], ex.map(foto, jobs)))

    # slug-lama.txt: slug katalog lama, dan tujuannya kalau tidak bisa ditebak dari kode postingan
    lama = {}
    for l in open(f'{SINI}/slug-lama.txt', encoding='utf8'):
        o, *ke = l.split()
        lama[o] = ke[0] if ke else asal.get(o.split('-', 1)[1])
    assert set(lama.values()) <= {b[0] for b in baris}, 'link lama tanpa tujuan'
    rows = '\n'.join(
        f"  {{ slug: {q(s)}, name: {q(n)}, category: {q(c)}, year: {t}, text: {q(k)}, "
        f"photos: [{', '.join(str(list(ukur[x])) for x in fs)}] }}," for s, n, c, t, k, fs in baris)
    kat = '\n'.join(f'  {{ slug: {q(a)}, name: {q(b)}, text: {q(c)} }},' for a, b, c in CATS)
    alih = '\n'.join(f'  {q(o)}: {q(b)},' for o, b in lama.items())
    open('src/data/products.ts', 'w', encoding='utf8', newline='\n').write(f"""// 100 karya UD Karunia Jati, satu model = satu karya. Dibuat oleh scripts/karunia-assets/katalog.py;
// ubah isinya di katalog.txt, bukan di sini. Foto: /karya/<slug>.webp (besar) dan /karya/<slug>-k.webp (kartu).
export type CategorySlug = {' | '.join(q(c[0]) for c in CATS)};
export type Category = {{ slug: CategorySlug; name: string; text: string }};
export type Product = {{
  slug: string;
  name: string;
  category: CategorySlug;
  /** Tahun posting Instagram */
  year: number;
  text: string;
  /** Ukuran piksel tiap foto; foto pertama = sampul */
  photos: readonly (readonly [number, number])[];
}};

export const categories: readonly Category[] = [
{kat}
];

export const products: readonly Product[] = [
{rows}
];

/** Slug katalog lama ke slug sekarang, supaya link yang sudah dibagikan tetap terbuka */
export const slugLama: Readonly<Record<string, string>> = {{
{alih}
}};

export const fotoKarya = (slug: string, i = 0, kecil = false) =>
  `/karya/${{slug}}${{i ? `-${{i + 1}}` : ''}}${{kecil ? '-k' : ''}}.webp`;
export const getProduct = (slug: string) => products.find((p) => p.slug === (slugLama[slug] ?? slug));
export const getCategory = (slug: CategorySlug) => categories.find((c) => c.slug === slug)!;
""")
    bunyi = lambda v: 'true' if subprocess.run(
        ['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0',
         f'public/stories/{v}.mp4'], capture_output=True, text=True).stdout.strip() else 'false'
    with ThreadPoolExecutor(8) as ex:
        suara = list(ex.map(lambda v: bunyi(v[0]), vid))
    isi = '\n'.join(f'  {{ slug: {q(v)}, product: {q(s)}, category: {q(c)}, title: {q(n)}, sound: {b} }},'
                    for (v, s, c, n), b in zip(vid, suara))
    open('src/data/stories.ts', 'w', encoding='utf8', newline='\n').write(f"""// Video Instagram @ud.karunia_jati tanpa yang kembar: /stories/<slug>.mp4, poster /stories/<slug>.webp.
// Dibuat oleh scripts/karunia-assets/katalog.py.
import type {{ CategorySlug }} from './products';

export type Story = {{
  slug: string;
  product: string;
  category: CategorySlug;
  title: string;
  /** true = video punya suara */
  sound: boolean;
}};

export const stories: readonly Story[] = [
{isi}
];
""")
    print(len(baris), 'karya,', len(jobs), 'foto,', len(vid), 'video; slug lama tanpa tujuan:', [o for o, b in lama.items() if not b])


if __name__ == '__main__':
    main()
