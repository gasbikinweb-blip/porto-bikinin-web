# Olah SEMUA aset Instagram Jagat Kitchenset Kudus ke public/ dan tulis data:
#   src/data/products.ts (karya + kategori), src/data/stories.ts (video), src/data/rooms.ts
# Sumber: "jagat_kitchenset_kudus/jagat_kitchenset_kudus/<tanggal>_<kode>/" (unduhan Instagram).
# Jalankan dari folder project:  python scripts/jagat-assets/build.py
# Nama pelanggan di caption ("pak ...", "ibu ...") sengaja TIDAK ditampilkan di website (privasi).
import os, re, shutil, subprocess
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw, ImageFont, ImageOps

SRC = 'jagat_kitchenset_kudus/jagat_kitchenset_kudus'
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
    ('lainnya', 'Meja & Interior Lain', 'Meja kerja, meja rias, dan interior toko.',
     'Furnitur custom lainnya, mulai dari meja kerja, meja rias, hingga interior toko, dibuat sesuai ukuran ruang.'),
]
CAT_NAME = {c[0]: c[1] for c in CATS}
STORY_TAG = {'kitchen-set': 'Kitchen Set', 'kamar-set': 'Kamar', 'kamar-anak': 'Kamar',
             'wardrobe': 'Lemari & Lainnya', 'backdrop-tv': 'Lemari & Lainnya', 'lainnya': 'Lemari & Lainnya'}

# Postingan foto tanpa keterangan jenis: dikelompokkan dari isi fotonya (dicek manual)
MANUAL = {
    'DOgDNiJj9_E': 'kamar-anak', 'DQG2pGFgE5r': 'lainnya', 'DRMyDNugeuK': 'wardrobe',
    'DYCPakfAcKM': 'backdrop-tv', 'DYj1GJJgbsT': 'backdrop-tv', 'DZSYYPNAWi1': 'kitchen-set',
    'DZ-BnGNgdgX': 'kitchen-set', 'Da2zAQfgdHF': 'backdrop-tv', 'DbItvCXAc7f': 'lainnya',
    'DbYL5P0gSiv': 'kamar-set', 'Dbifz-hidIF': 'kamar-set', 'Dbr7t2wgc0Z': 'kamar-anak',
    'Dbsku4wgSoF': 'backdrop-tv', 'DcH9KA_AWcw': 'backdrop-tv', 'DctI_RKgTi1': 'lainnya',
    'Ddyn5jiAZkU': 'wardrobe', 'De4EOffgQMy': 'kamar-set', 'DfMvrDsAaQa': 'wardrobe',
    'DgDB6gMAUsS': 'kitchen-set', 'DgSTcNbgVuD': 'kamar-anak',
}


def caption_head(d):
    p = f'{SRC}/{d}/caption.txt'
    if not os.path.exists(p):
        return ''
    b = open(p, encoding='utf8', errors='ignore').read().split('-' * 40)[-1]
    b = re.sub(r'#\S+', '', b)
    return re.split(r'(?i)monggo|terimakasih|terima kasih', b)[0].strip().lower()


def kind(d):
    code = d.split('_', 1)[1]
    if code in MANUAL:
        return MANUAL[code]
    h = caption_head(d)
    if re.search(r'kamar ?set anak|kamar anak|dipan tingkat', h):
        return 'kamar-anak'
    if 'kitchen' in h:
        return 'kitchen-set'
    if 'wardrobe' in h or 'lemari' in h:
        return 'wardrobe'
    if 'backdrop' in h:
        return 'backdrop-tv'
    if re.search(r'kamar ?set', h):
        return 'kamar-set'
    return 'lainnya'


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

    posts = sorted((d for d in os.listdir(SRC) if os.path.isdir(f'{SRC}/{d}')), reverse=True)  # terbaru dulu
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
            products.append((slug, name, k, int(d[:4]), len(jpgs)))
        for i, f in enumerate(mp4s, 1):
            s = f'{k}-{code}' + (f'-{i}' if len(mp4s) > 1 else '')
            jobs.append((f'{SRC}/{d}/{f}', s))
            stories.append((s, STORY_TAG[k], name + (f' #{i}' if len(mp4s) > 1 else ''), label(d)))
    print('karya foto:', len(products), 'foto:', sum(p[4] for p in products), 'video:', len(jobs))

    with ThreadPoolExecutor(max_workers=4) as ex:
        audio = dict(ex.map(encode, jobs))

    # ---------- products.ts
    featured = set()
    for c in CATS:  # 2 karya terbaru per kategori jadi unggulan
        featured.update([p[0] for p in products if p[2] == c[0]][:2])
    L = ['// DIBUAT OTOMATIS oleh scripts/jagat-assets/build.py — jangan diedit manual.',
         '// Sumber: foto & caption Instagram @jagat_kitchenset_kudus. Foto di public/projects/<slug>/.',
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
          "    alt: i === 0 ? `${name} buatan Jagat Kitchenset Kudus` : `${name}, foto ${i + 1}`,",
          '  }));', '  return [list[0]!, ...list.slice(1)] as const;', '}', '',
          '// [slug, nama, kategori, tahun, jumlah foto, unggulan] — urut dari karya terbaru',
          'const raw: readonly [string, string, CategorySlug, number, number, boolean][] = [']
    for slug, name, k, year, n in products:
        L.append(f'  [{ts_str(slug)}, {ts_str(name)}, {ts_str(k)}, {year}, {n}, {str(slug in featured).lower()}],')
    L += ['];', '',
          'const products: readonly Product[] = raw.map(([slug, name, category, year, n, featured]) => ({',
          '  slug,', '  name,', '  category,', '  year,', '  description: DESC[category],',
          '  images: gallery(slug, name, n),',
          "  specs: { material: 'Custom sesuai ukuran ruang', dimensions: 'Kudus & sekitarnya', colors: [categories.find((c) => c.slug === category)!.name] },",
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
    S = ['// DIBUAT OTOMATIS oleh scripts/jagat-assets/build.py — jangan diedit manual.',
         '// Semua video Instagram @jagat_kitchenset_kudus (maks. 25 detik) di public/stories/.', '',
         "export type StoryTag = 'Kitchen Set' | 'Kamar' | 'Lemari & Lainnya';", '',
         'export type Story = {', '  slug: string;', '  tag: StoryTag;', '  title: string;', '  place?: string;',
         '  video: boolean;', '  sound: boolean;', '  alt: string;', '};', '',
         'export const stories: readonly Story[] = [']
    for s, tag, title, when in stories:
        S.append(f'  {{ slug: {ts_str(s)}, tag: {ts_str(tag)}, title: {ts_str(title)}, place: {ts_str("Kudus · " + when)}, '
                 f'video: true, sound: {str(audio[s]).lower()}, alt: {ts_str("Video " + title + " oleh Jagat Kitchenset Kudus")} }},')
    S.append('];\n')
    open('src/data/stories.ts', 'w', encoding='utf8').write('\n'.join(S))

    # ---------- rooms.ts (pilih ruang): 5 karya terbaru per ruang
    rooms = [('dapur', 'Dapur', 'Rapi, lega, dan enak dipakai masak', ['kitchen-set']),
             ('kamar', 'Kamar Tidur', 'Tenang untuk istirahat yang nyenyak', ['kamar-set']),
             ('kamar-anak', 'Kamar Anak', 'Ceria, aman, dan banyak ruang simpan', ['kamar-anak']),
             ('ruang-keluarga', 'Ruang Keluarga', 'Hangat untuk bersantai bersama', ['backdrop-tv']),
             ('lemari', 'Lemari & Lainnya', 'Ruang simpan setinggi plafon', ['wardrobe', 'lainnya'])]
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
    r = re.sub(r'^// .*\n// .*\n', '// Pengelompokan karya per ruang untuk section "Pilih Ruang".\n// DIBUAT OTOMATIS oleh scripts/jagat-assets/build.py.\n', r, count=1)
    open('src/data/rooms.ts', 'w', encoding='utf8').write(r)

    # ---------- Logo (monogram "J"), favicon, gambar preview
    os.makedirs(f'{PUB}/brand', exist_ok=True)
    font = None
    for fp in ('C:/Windows/Fonts/georgiab.ttf', 'C:/Windows/Fonts/timesbd.ttf', 'C:/Windows/Fonts/arialbd.ttf'):
        if os.path.exists(fp):
            font = fp
            break
    mark = Image.new('RGBA', (256, 256), (0, 0, 0, 0))
    dr = ImageDraw.Draw(mark)
    dr.ellipse((8, 8, 248, 248), outline=(196, 154, 85, 255), width=10)
    f = ImageFont.truetype(font, 150)
    dr.text((128, 132), 'J', font=f, fill=(196, 154, 85, 255), anchor='mm')
    mark.save(f'{PUB}/brand/logo-mark.png')
    icon = Image.new('RGB', (512, 512), (22, 19, 15))
    dr = ImageDraw.Draw(icon)
    dr.ellipse((40, 40, 472, 472), outline=(196, 154, 85), width=18)
    dr.text((256, 266), 'J', font=ImageFont.truetype(font, 300), fill=(221, 184, 120), anchor='mm')
    icon.save('src/app/icon.png')
    icon.resize((180, 180), Image.LANCZOS).save('src/app/apple-icon.png')
    first = products[0][0]
    og = ImageOps.fit(Image.open(f'{PUB}/projects/{first}/01.webp').convert('RGB'), (1200, 630), Image.LANCZOS)
    og.save(f'{PUB}/og.jpg', 'JPEG', quality=82, optimize=True)

    # Ringkasan untuk menyusun hero
    for c in CATS:
        print(c[0], [p[0] for p in products if p[2] == c[0]][:3])
    print('selesai')


if __name__ == '__main__':
    main()
