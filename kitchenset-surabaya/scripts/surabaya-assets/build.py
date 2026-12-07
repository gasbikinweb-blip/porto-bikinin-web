# Olah SEMUA aset Instagram Kitchenset Surabaya (@kitchenset.surabayaaa) ke public/ dan tulis data:
#   src/data/products.ts (karya + kategori), src/data/stories.ts (video), src/data/rooms.ts
# Sumber: "assets kitchenset-surabayaaa/kitchenset-surabayaaa/<tanggal>_<kode>/" (unduhan Instagram)
# + video sorotan "Pengerjaan" dan "Workshop".
# Sorotan "Testimoni" TIDAK dipakai: berisi tangkapan layar chat dengan nama/akun pelanggan.
# Caption akun ini seragam (promo), jadi jenis karya ditentukan manual dari isi foto/videonya (MANUAL).
# Jalankan dari folder project:  python scripts/surabaya-assets/build.py
import os, re, shutil, subprocess
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw, ImageFont, ImageOps

SRC = 'assets kitchenset-surabayaaa/kitchenset-surabayaaa'
PUB = 'public'
BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']

CATS = [
    ('kitchen-set', 'Kitchen Set', 'Kitchen set custom sesuai ukuran dan bentuk dapur.',
     'Kitchen set custom yang dibuat sesuai ukuran dapur: kabinet atas dan bawah rapi, banyak ruang simpan, dan dipasang langsung di rumah pelanggan.'),
    ('kamar-set', 'Kamar Set', 'Dipan, headboard, lemari, dan nakas yang serasi.',
     'Kamar set custom dengan dipan, headboard, dan lemari yang dibuat serasi agar kamar terasa rapi dan nyaman untuk beristirahat.'),
    ('kamar-anak', 'Kamar Anak', 'Kamar set anak dengan tema dan warna favorit.',
     'Kamar set anak dengan desain ceria, ruang simpan mainan dan pakaian, serta ukuran yang pas dengan kamar.'),
    ('wardrobe', 'Wardrobe & Lemari', 'Lemari pakaian dan lemari display setinggi plafon.',
     'Wardrobe dan lemari custom setinggi plafon dengan pembagian rak, gantungan, dan laci sesuai kebutuhan.'),
    ('backdrop-tv', 'Backdrop TV', 'Backdrop TV dan rak display ruang keluarga.',
     'Backdrop TV custom yang merapikan kabel dan perangkat, dilengkapi rak display dan pencahayaan agar ruang keluarga terasa hidup.'),
    ('kantor', 'Interior Kantor', 'Meja resepsionis, lemari, dan panel dinding kantor.',
     'Interior kantor custom: meja resepsionis, lemari arsip, dan panel dinding yang rapi dan sesuai identitas perusahaan.'),
]
CAT_NAME = {c[0]: c[1] for c in CATS}
STORY_TAG = {'kitchen-set': 'Kitchen Set', 'kamar-set': 'Kamar', 'kamar-anak': 'Kamar',
             'wardrobe': 'Lemari & Lainnya', 'backdrop-tv': 'Lemari & Lainnya', 'kantor': 'Lemari & Lainnya'}

# Jenis karya tiap postingan (dicek manual dari foto/video; caption akun ini seragam)
MANUAL = {
    'DMkEM_PhHot': 'kitchen-set', 'DOmxp93k49J': 'wardrobe', 'DSDjOsME-sR': 'kitchen-set', 'DdAwq9BTp14': 'kitchen-set',
    'DdNNO5KEyWq': 'kamar-set', 'DdNNYKekwAH': 'kitchen-set', 'DdNNh9TE_2k': 'wardrobe', 'DdVOiyKk16I': 'kitchen-set',
    'DdVPpkzTsSB': 'kitchen-set', 'DdVT6X0zbvR': 'kitchen-set', 'Ddq5svqk3cV': 'kitchen-set', 'Ddq7Mj9zPAx': 'kitchen-set',
    'Ddq8MzUzEnr': 'kitchen-set', 'Dd0aUnKE6qp': 'backdrop-tv', 'Dd0biJmTe4v': 'backdrop-tv', 'Dd0htv_z-tQ': 'backdrop-tv',
    'Dd17gG8E6cV': 'kitchen-set', 'Dd17yxLE_O4': 'kitchen-set', 'Dd18hPBk7JL': 'wardrobe', 'Dd3NBVfE7qT': 'wardrobe',
    'Dd3NV-3Tb3a': 'wardrobe', 'Dd3NgGkz3Np': 'wardrobe', 'Dd5el9Pk_Lq': 'kamar-set', 'Dd5mzXszUtm': 'kamar-set',
    'Dd5vleTzcKW': 'kamar-set', 'Dd_N418kwxo': 'kamar-anak', 'Dd_SQgaz-7C': 'kamar-anak', 'Dd_YqsXTiaB': 'kamar-anak',
    'DeTZwYwE8Qc': 'kantor', 'DeTbWqgTWJT': 'kantor', 'DeTdftbzElT': 'kantor', 'DfB-YLHTkpX': 'kitchen-set',
    'DfB7fMvkx7x': 'kitchen-set', 'DfB7qjJzk-H': 'kitchen-set', 'DfoGljxk_4Y': 'kitchen-set', 'DfoJ0uik-uz': 'kitchen-set',
    'DfoJ8UGz8oE': 'kitchen-set', 'DfoJSDdTMJs': 'kitchen-set', 'DfoJdXVkx_a': 'kitchen-set', 'DfoKP8Rza4y': 'kitchen-set',
    'DfxJ6zKE3z3': 'kitchen-set', 'DfxKEqJT1AU': 'kitchen-set', 'DfxKe2uzXRt': 'kitchen-set', 'Dfzc423zens': 'kamar-anak',
    'Dfzctnpk8p5': 'kamar-anak', 'DfzdG5_z89S': 'kamar-anak', 'Df1SQ_9k_Zq': 'backdrop-tv', 'Df1ShUezeuU': 'backdrop-tv',
    'Df1SpxiT0vf': 'backdrop-tv', 'Df6Du6gE0AE': 'kitchen-set', 'Df6FzMFzj9q': 'kitchen-set', 'Df6KQ9QTV-C': 'kitchen-set',
    'DgFaU5iE5my': 'kamar-anak', 'DgFahD4zXPI': 'kamar-anak', 'DgFaul9TxVH': 'kamar-anak',
}
HIGHLIGHTS = [('sorotan_PENGERJAAN_18085901650268117', 'Pengerjaan', 'Proses Pengerjaan'),
              ('sorotan_WORKSHOP_17958006160434002', 'Workshop', 'Workshop Kami')]

def caption(d):
    p = f'{SRC}/{d}/caption.txt'
    if not os.path.exists(p):
        return ''
    return open(p, encoding='utf8', errors='ignore').read().split('-' * 40)[-1]


def caption_head(d):
    """Bagian caption sebelum daftar material (tanpa hashtag)."""
    b = re.sub(r'#\S+', '', caption(d))
    return re.split(r'(?i)material\s*:|no📱', b)[0].lower()


def area(d):
    """Caption tidak memuat alamat; dipakai area layanan umum."""
    return 'Surabaya & sekitarnya'


def kind(d):
    code = d.split('_', 1)[1]
    if code not in MANUAL:
        raise SystemExit(f'Postingan baru belum dikelompokkan: {d} (tambahkan ke MANUAL)')
    return MANUAL[code]


def webp(src, dst, w=1200):
    im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
    if im.width > w:
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(dst, 'WEBP', quality=78, method=6)


def has_audio(src):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=codec_name',
                        '-of', 'csv=p=0', src], capture_output=True, text=True)
    return bool(r.stdout.strip())


def encode(job):
    src, slug = job
    out = f'{PUB}/stories/{slug}'
    audio = has_audio(src)
    cmd = ['ffmpeg', '-v', 'error', '-y', '-i', src, '-t', '25', '-vf', "scale='min(540,iw)':-2,fps=30",
           '-c:v', 'libx264', '-crf', '29', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart']
    cmd += ['-c:a', 'aac', '-b:a', '64k'] if audio else ['-an']
    subprocess.run(cmd + [f'{out}.mp4'], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '1', '-i', src, '-frames:v', '1',
                    '-vf', "scale='min(540,iw)':-2", f'{out}.png'], check=True)
    Image.open(f'{out}.png').save(f'{out}.webp', 'WEBP', quality=72)
    os.remove(f'{out}.png')
    return slug, audio


def label(d):
    y, m = int(d[:4]), int(d[5:7])
    return f'{BULAN[m - 1]} {y}'


def ts_str(s):
    return "'" + s.replace('\\', '\\\\').replace("'", "\\'") + "'"


def main():
    for d in ('projects', 'stories'):
        shutil.rmtree(f'{PUB}/{d}', ignore_errors=True)
        os.makedirs(f'{PUB}/{d}')

    # Hanya folder postingan (<tanggal>_<kode>); folder lain di bahan mentah diabaikan
    posts = sorted((d for d in os.listdir(SRC) if re.match(r'\d{4}-\d\d-\d\d_', d)), reverse=True)  # terbaru dulu
    products, jobs, stories = [], [], []
    seen = {}
    for d in posts:
        k = kind(d)
        jpgs = sorted(f for f in os.listdir(f'{SRC}/{d}') if f.endswith('.jpg'))
        mp4s = sorted(f for f in os.listdir(f'{SRC}/{d}') if f.endswith('.mp4'))
        base = f'{CAT_NAME[k]} · {label(d)}'
        seen[base] = seen.get(base, 0) + 1
        name = base if seen[base] == 1 else f'{base} ({seen[base]})'
        code = d.split('_', 1)[1].lower().replace('_', '-')
        if jpgs:
            slug = f'{k}-{code}'
            os.makedirs(f'{PUB}/projects/{slug}')
            for i, f in enumerate(jpgs, 1):
                webp(f'{SRC}/{d}/{f}', f'{PUB}/projects/{slug}/{i:02}.webp')
            products.append((slug, name, k, int(d[:4]), len(jpgs), area(d)))
        for i, f in enumerate(mp4s, 1):
            s = f'{k}-{code}' + (f'-{i}' if len(mp4s) > 1 else '')
            jobs.append((f'{SRC}/{d}/{f}', s))
            stories.append((s, STORY_TAG[k], name + (f' #{i}' if len(mp4s) > 1 else ''), f'{area(d)} · {label(d)}'))
    # Sorotan Pengerjaan & Workshop (video saja)
    for folder, tag, title in HIGHLIGHTS:
        hl = f'{SRC}/{folder}'
        for i, f in enumerate(sorted(x for x in os.listdir(hl) if x.endswith('.mp4')), 1):
            s = f'{tag.lower()}-{i:02}'
            jobs.append((f'{hl}/{f}', s))
            stories.append((s, tag, f'{title} #{i}', 'Surabaya & sekitarnya'))
    print('karya foto:', len(products), 'foto:', sum(p[4] for p in products), 'video:', len(jobs))

    with ThreadPoolExecutor(max_workers=4) as ex:
        audio = dict(ex.map(encode, jobs))

    # ---------- products.ts
    featured = set()
    for c in CATS:  # 2 karya terbaru per kategori jadi unggulan
        featured.update([p[0] for p in products if p[2] == c[0]][:2])
    L = ['// DIBUAT OTOMATIS oleh scripts/surabaya-assets/build.py — jangan diedit manual.',
         '// Sumber: foto & caption Instagram @kitchenset.surabayaaa. Foto di public/projects/<slug>/.',
         '// specs.material = Pengerjaan, specs.dimensions = Lokasi, specs.colors = Jenis.',
         '',
         'export type CategorySlug = ' + ' | '.join(f"'{c[0]}'" for c in CATS) + ';',
         '',
         'export interface Category {', '  slug: CategorySlug;', '  name: string;', '  description: string;', '}',
         '', 'export interface ProductImage {', '  src: string;', '  alt: string;', '}', '',
         'export interface Product {', '  slug: string;', '  name: string;', '  category: CategorySlug;',
         '  year: number;', '  description: string;', '  images: readonly [ProductImage, ...ProductImage[]];',
         '  specs: { material: string; dimensions: string; colors: readonly string[] };',
         '  /** Tidak dipakai: harga sesuai ukuran */', '  price?: number;', '  featured: boolean;', '}', '',
         'export const categories: readonly Category[] = [']
    for slug, name, desc, _ in CATS:
        L.append(f'  {{ slug: {ts_str(slug)}, name: {ts_str(name)}, description: {ts_str(desc)} }},')
    L += ['];', '', 'const DESC: Record<CategorySlug, string> = {']
    for slug, _, _, long in CATS:
        L.append(f'  {ts_str(slug)}: {ts_str(long)},')
    L += ['};', '',
          'function gallery(slug: string, name: string, n: number) {',
          '  const list = Array.from({ length: n }, (_, i) => ({',
          "    src: `/projects/${slug}/${String(i + 1).padStart(2, '0')}.webp`,",
          "    alt: i === 0 ? `${name} buatan Kitchenset Surabaya` : `${name}, foto ${i + 1}`,",
          '  }));', '  return [list[0]!, ...list.slice(1)] as const;', '}', '',
          '// [slug, nama, kategori, tahun, jumlah foto, unggulan, lokasi] — urut dari karya terbaru',
          'const raw: readonly [string, string, CategorySlug, number, number, boolean, string][] = [']
    for slug, name, k, year, n, where in products:
        L.append(f'  [{ts_str(slug)}, {ts_str(name)}, {ts_str(k)}, {year}, {n}, {str(slug in featured).lower()}, {ts_str(where)}],')
    L += ['];', '',
          'const products: readonly Product[] = raw.map(([slug, name, category, year, n, featured, where]) => ({',
          '  slug,', '  name,', '  category,', '  year,', '  description: DESC[category],',
          '  images: gallery(slug, name, n),',
          "  specs: { material: 'Custom sesuai ukuran ruang', dimensions: where, colors: [categories.find((c) => c.slug === category)!.name] },",
          '  featured,', '}));', '',
          'export function getAllProducts(): readonly Product[] {', '  return products;', '}', '',
          'export function getProductBySlug(slug: string): Product | undefined {',
          '  return products.find((p) => p.slug === slug);', '}', '',
          'export function getFeaturedProducts(): readonly Product[] {',
          '  return products.filter((p) => p.featured);', '}', '',
          '/** Kategori yang memiliki minimal satu karya */',
          'export function getCategories(): readonly Category[] {',
          '  return categories.filter((c) => products.some((p) => p.category === c.slug));', '}', '',
          'export function getCategory(slug: CategorySlug): Category {',
          '  return categories.find((c) => c.slug === slug)!;', '}', '']
    open('src/data/products.ts', 'w', encoding='utf8').write('\n'.join(L))

    # ---------- stories.ts
    S = ['// DIBUAT OTOMATIS oleh scripts/surabaya-assets/build.py — jangan diedit manual.',
         '// Semua video Instagram @kitchenset.surabayaaa + sorotan Pengerjaan & Workshop (maks. 25 detik) di public/stories/.', '',
         "export type StoryTag = 'Kitchen Set' | 'Kamar' | 'Lemari & Lainnya' | 'Pengerjaan' | 'Workshop';", '',
         'export type Story = {', '  slug: string;', '  tag: StoryTag;', '  title: string;', '  place?: string;',
         '  video: boolean;', '  sound: boolean;', '  alt: string;', '};', '',
         'export const stories: readonly Story[] = [']
    for s, tag, title, when in stories:
        S.append(f'  {{ slug: {ts_str(s)}, tag: {ts_str(tag)}, title: {ts_str(title)}, place: {ts_str(when)}, '
                 f'video: true, sound: {str(audio[s]).lower()}, alt: {ts_str("Video " + title + " oleh Kitchenset Surabaya")} }},')
    S.append('];\n')
    open('src/data/stories.ts', 'w', encoding='utf8').write('\n'.join(S))

    # ---------- rooms.ts (pilih ruang): 5 karya terbaru per ruang
    rooms = [('dapur', 'Dapur', 'Rapi, lega, dan enak dipakai masak', ['kitchen-set']),
             ('kamar', 'Kamar Tidur', 'Tenang untuk istirahat yang nyenyak', ['kamar-set']),
             ('kamar-anak', 'Kamar Anak', 'Ceria, aman, dan banyak ruang simpan', ['kamar-anak']),
             ('ruang-keluarga', 'Ruang Keluarga', 'Hangat untuk bersantai bersama', ['backdrop-tv']),
             ('lemari', 'Lemari & Kantor', 'Ruang simpan yang tertata rapi', ['wardrobe', 'kantor'])]
    r = open('src/data/rooms.ts', encoding='utf8').read()
    a = r.index('const roomConfigs')
    b = r.index('export type RoomItem')
    block = ['const roomConfigs: readonly RoomConfig[] = [']
    for rid, rname, tag, cats in rooms:
        picks = [p[0] for p in products if p[2] in cats][:5]
        block.append(f'  {{\n    id: {ts_str(rid)},\n    name: {ts_str(rname)},\n    tagline: {ts_str(tag)},\n'
                     f'    products: [{", ".join(ts_str(x) for x in picks)}],\n  }},')
    block.append('];\n\n')
    r = r[:a] + '\n'.join(block) + r[b:]
    r = re.sub(r'^// .*\n// .*\n', '// Pengelompokan karya per ruang untuk section "Pilih Ruang".\n// DIBUAT OTOMATIS oleh scripts/surabaya-assets/build.py.\n', r, count=1)
    open('src/data/rooms.ts', 'w', encoding='utf8').write(r)

    # ---------- Logo & favicon dari logo resmi klien (assets .../logo.jpg)
    logo_assets()
    first = products[0][0]
    og = ImageOps.fit(Image.open(f'{PUB}/projects/{first}/01.webp').convert('RGB'), (1200, 630), Image.LANCZOS)
    og.save(f'{PUB}/og.jpg', 'JPEG', quality=82, optimize=True)

    # Ringkasan untuk menyusun hero
    for c in CATS:
        print(c[0], [p[0] for p in products if p[2] == c[0]][:3])
    print('selesai')


def logo_assets():
    """Ikon (rumah + dapur) dari logo kotak cokelat: versi putih & cokelat transparan untuk navbar + favicon."""
    import numpy as np
    src = np.asarray(Image.open('assets kitchenset-surabayaaa/logo.jpg').convert('RGB')).astype(float)
    bg = np.array([135, 110, 87], dtype=float)  # cokelat latar logo
    # putih = 1, cokelat latar = 0
    a = np.clip((src.mean(axis=2) - bg.mean()) / (255 - bg.mean()), 0, 1)
    icon = a[120:490, 230:600]  # area ikon rumah + kitchen set (tanpa tulisan)
    m = icon > 0.5
    rows, cols = np.where(m.sum(1) > 2)[0], np.where(m.sum(0) > 2)[0]
    icon = icon[rows.min():rows.max() + 1, cols.min():cols.max() + 1]
    os.makedirs(f'{PUB}/brand', exist_ok=True)
    for name, rgb in (('logo-on-dark.png', (255, 255, 255)), ('logo-on-light.png', (116, 88, 62))):
        arr = np.dstack([np.full(icon.shape, c) for c in rgb] + [icon * 255]).astype(np.uint8)
        im = Image.fromarray(arr, 'RGBA')
        im.resize((round(im.width * 160 / im.height), 160), Image.LANCZOS).save(f'{PUB}/brand/{name}', optimize=True)
    fav = Image.open('assets kitchenset-surabayaaa/logo.jpg').convert('RGB').crop((186, 80, 636, 530))
    fav.resize((512, 512), Image.LANCZOS).save('src/app/icon.png')
    fav.resize((180, 180), Image.LANCZOS).save('src/app/apple-icon.png')


if __name__ == '__main__':
    main()
