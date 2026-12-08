# Olah SEMUA aset Instagram UD Karunia Jati (@ud.karunia_jati) ke public/ dan tulis data:
#   src/data/products.ts (karya per postingan), src/data/stories.ts (semua video)
# Sumber: "assets ud-karunia_jati/<tanggal>_<kode>/" (unduhan Instagram).
# Caption akun ini seragam (promo), jadi jenis & nama karya ditentukan manual dari isi foto/videonya (MANUAL).
# Postingan tanpa foto memakai frame video sebagai foto karya.
# Jalankan dari folder project:  python scripts/karunia-assets/build.py
import os, shutil, subprocess
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps

SRC = 'assets ud-karunia_jati'
PHOTO_OUT, VIDEO_OUT = 'public/projects', 'public/stories'

CATS = [
    ('pintu', 'Pintu Jati', 'Pintu solid, panel, ukir, kupu tarung, dan pintu kaca.',
     'Pintu jati solid buatan sendiri: model minimalis, panel klasik, ukir, kupu tarung, sampai pintu kaca.'),
    ('kusen', 'Kusen Jati', 'Kusen pintu & jendela berbagai ukuran.',
     'Kusen jati perhutani ukuran 6x12, 6x15, hingga 8x15, dikerjakan presisi di workshop kami.'),
    ('jendela', 'Jendela', 'Jendela dan pintu kaca kayu jati.',
     'Jendela kayu jati dengan kaca, termasuk kaca one way, sesuai ukuran bangunan Anda.'),
    ('bahan', 'Bahan & Workshop', 'Kayu jati perhutani dan proses pengerjaan.',
     'Kayu jati asli perhutani dari gelondongan sampai papan siap olah, beserta proses pengerjaan di workshop Boyolali.'),
]
TAG = {'pintu': 'Pintu', 'kusen': 'Kusen', 'jendela': 'Jendela', 'bahan': 'Workshop'}

# Indeks postingan (urut nama folder) -> (kategori, nama). Yang tidak tercantum = 'Pintu Jati Solid'.
SPECIAL = {
    4: 'Pintu Jati Motif Ukir', 20: 'Pintu Solid Pivot', 39: 'Pintu Jati Motif Anyam', 42: 'Pintu Ukir Gerbang',
    45: 'Pintu Panel Klasik', 47: 'Pintu Jati Motif Anyam', 49: 'Pintu Panel Klasik', 51: 'Pintu Ukir Alur',
    52: 'Pintu Ukir Alur', 53: 'Pintu Ukir Alur', 59: 'Pintu Utama Terpasang', 60: 'Pintu Ukir Alur',
    64: 'Pintu Jati Finishing', 67: 'Pintu Ukir Klasik', 68: 'Pintu Minimalis Motif Belah Ketupat',
    73: 'Pintu Solid Minimalis 4 cm', 77: 'Pemasangan Plat Besi Pintu', 78: 'Pintu Ukir Alur', 79: 'Pemasangan Plat Besi Pintu',
    88: 'Pintu Kaca Minimalis', 93: 'Pintu Slide', 94: 'Pintu Slide', 99: 'Pintu Jati Motif Ukir',
    100: 'Pintu Ukir Klasik', 104: 'Pintu Kupu Tarung', 106: 'Pintu Solid Minimalis', 113: 'Pintu Jati Motif Ukir',
    115: 'Pintu Kaca Garis', 116: 'Pintu Kupu Tarung', 119: 'Pintu Motif Chevron', 27: 'Pintu Panel Klasik',
    7: 'Pintu Panel Kupu Tarung', 32: 'Pintu Jati Finishing', 13: 'Pintu Jati Terpasang', 56: 'Pintu Jati Finishing',
    36: 'Pintu Ukir Kupu Tarung', 37: 'Pintu Jati Motif Ukir',
}
KUSEN = {5: 'Kusen Pintu Jati', 10: 'Kusen Jati', 12: 'Kusen Jati', 19: 'Kusen Jati', 21: 'Kusen Jati', 35: 'Kusen Jati',
         43: 'Kusen Jati 6x12', 44: 'Kusen Jati 6x12', 48: 'Kusen Jati', 71: 'Kusen Jati 6x12', 74: 'Kusen Jati',
         75: 'Kusen Jati', 80: 'Kusen Jati', 95: 'Kusen Jendela Jati', 96: 'Kusen Jati 6x15', 103: 'Kusen Jati 8x15',
         107: 'Kusen Jati Perhutani', 108: 'Kusen Jati Perhutani'}
JENDELA = {57: 'Jendela Jati', 61: 'Jendela Kaca One Way', 62: 'Jendela Kaca One Way', 85: 'Jendela Jati',
           89: 'Jendela Kaca Jati', 92: 'Pintu Jendela Kaca Kotak', 97: 'Jendela Jati Kaca'}
BAHAN = {i: 'Kayu Jati Perhutani' for i in (24, 28, 33, 34, 40, 54, 65, 66, 82, 83, 86, 105)}
BAHAN.update({i: 'Papan Jati Siap Olah' for i in (2, 11, 15, 17, 18, 31, 70, 72, 81, 98, 102, 114)})
BAHAN.update({i: 'Proses di Workshop' for i in (22, 23, 55, 58, 63, 76, 90, 101, 111, 112)})


def kind(i):
    for cat, m in (('kusen', KUSEN), ('jendela', JENDELA), ('bahan', BAHAN)):
        if i in m:
            return cat, m[i]
    return 'pintu', SPECIAL.get(i, 'Pintu Jati Solid')


def photo(job):
    src, dst = job
    im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
    im.thumbnail((1200, 1200))
    im.save(dst, 'WEBP', quality=72, method=6)


def video(job):
    src, slug, cover = job
    mp4 = f'{VIDEO_OUT}/{slug}.mp4'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-t', '15', '-vf', 'scale=480:-2,fps=24',
                    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '33', '-c:a', 'aac', '-b:a', '48k', '-ac', '1',
                    '-movflags', '+faststart', mp4], check=True)
    tmp = f'{VIDEO_OUT}/{slug}.jpg'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', '2', '-i', mp4, '-frames:v', '1', tmp])
    if not os.path.exists(tmp):
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', mp4, '-frames:v', '1', tmp], check=True)
    im = Image.open(tmp).convert('RGB')
    im.save(f'{VIDEO_OUT}/{slug}.webp', 'WEBP', quality=75)
    os.remove(tmp)
    if cover:  # postingan tanpa foto: frame video jadi foto karya (resolusi asli lebih tajam)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', '2', '-i', src, '-frames:v', '1', tmp])
        if not os.path.exists(tmp):
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-frames:v', '1', tmp], check=True)
        photo((tmp, cover))
        os.remove(tmp)
    audio = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index',
                            '-of', 'csv=p=0', mp4], capture_output=True, text=True).stdout.strip()
    return slug, bool(audio)


def q(x):
    return "'" + str(x).replace('\\', '\\\\').replace("'", "\\'") + "'"


def main():
    for d in (PHOTO_OUT, VIDEO_OUT):
        shutil.rmtree(d, ignore_errors=True)
        os.makedirs(d)
    ds = sorted(d for d in os.listdir(SRC) if os.path.isdir(f'{SRC}/{d}'))
    items, pj, vj, count = [], [], [], {}
    for i, d in enumerate(ds):
        cat, name = kind(i)
        count[name] = count.get(name, 0) + 1
        code = d.split('_', 1)[1].lower().replace('_', '-')
        slug = f'{cat}-{code}'
        fs = sorted(os.listdir(f'{SRC}/{d}'))
        jpg = [f for f in fs if f.endswith('.jpg')]
        mp4 = [f for f in fs if f.endswith('.mp4')]
        os.makedirs(f'{PHOTO_OUT}/{slug}')
        for n, f in enumerate(jpg, 1):
            pj.append((f'{SRC}/{d}/{f}', f'{PHOTO_OUT}/{slug}/{n:02}.webp'))
        vids = []
        for n, f in enumerate(mp4):
            vs = slug if n == 0 else f'{slug}-{n + 1}'
            cover = f'{PHOTO_OUT}/{slug}/01.webp' if (not jpg and n == 0) else None
            vj.append((f'{SRC}/{d}/{f}', vs, cover))
            vids.append(vs)
        items.append(dict(slug=slug, cat=cat, name=name, year=int(d[:4]), n=max(len(jpg), 1), vids=vids))
    with ThreadPoolExecutor(8) as ex:
        list(ex.map(photo, pj))
    with ThreadPoolExecutor(4) as ex:
        sound = dict(ex.map(video, vj))

    # beri nomor bila nama sama
    seen = {}
    for it in items:
        if count[it['name']] > 1:
            seen[it['name']] = seen.get(it['name'], 0) + 1
            it['title'] = f"{it['name']} #{seen[it['name']]}"
        else:
            it['title'] = it['name']
    feat = {'pintu': 3, 'kusen': 1, 'jendela': 1, 'bahan': 1}
    rows = []
    for it in items:
        t = it['title']
        alts = [f'{t} UD Karunia Jati'] + [f'{t}, foto {k}' for k in range(2, it['n'] + 1)]
        f = feat.get(it['cat'], 0) > 0 and it['n'] > 1
        if f:
            feat[it['cat']] -= 1
        desc = {'pintu': f'{t} dari kayu jati asli perhutani, dikerjakan di workshop kami di Boyolali. Ukuran dan desain bisa custom sesuai permintaan.',
                'kusen': f'{t}: kusen kayu jati asli perhutani, presisi dan kuat. Ukuran bisa custom sesuai kebutuhan bangunan.',
                'jendela': f'{t} dari kayu jati asli perhutani, ukuran dan model kaca bisa disesuaikan.',
                'bahan': f'{t}: bahan baku dan proses pengerjaan di workshop UD Karunia Jati, Boyolali.'}[it['cat']]
        mat = 'Kayu jati asli perhutani'
        rows.append(f"""  {{
    slug: {q(it['slug'])},
    name: {q(t)},
    category: {q(it['cat'])},
    year: {it['year']},
    description: {q(desc)},
    images: gallery({q(it['slug'])}, [{', '.join(q(a) for a in alts)}]),
    specs: {{ material: {q(mat)}, dimensions: 'Custom sesuai ukuran', colors: ['Natural', 'Bisa custom finishing'] }},
    featured: {'true' if f else 'false'},
  }},""")
    cats = '\n'.join(f'  {{ slug: {q(s)}, name: {q(n)}, description: {q(d)} }},' for s, n, d, _ in CATS)
    p = 'src/data/products.ts'
    s = open(p, encoding='utf-8').read()
    types = s[s.index('export interface Category'):s.index('export const categories')]
    gal = s[s.index('// Pembuat daftar gambar'):s.index('export const products')]
    tail = s[s.index('export function getAllProducts'):]
    open(p, 'w', encoding='utf-8').write(f"""// Data karya UD Karunia Jati. Dibuat otomatis oleh scripts/karunia-assets/build.py dari Instagram
// @ud.karunia_jati (1 postingan = 1 karya). Foto di public/projects/<slug>/.

export type CategorySlug = {' | '.join(q(c[0]) for c in CATS)};

{types}export const categories: readonly Category[] = [
{cats}
];

{gal}export const products: readonly Product[] = [
{chr(10).join(rows)}
];

{tail}""")

    st = []
    for it in items:
        for k, v in enumerate(it['vids']):
            title = it['title'] if k == 0 else f"{it['title']} ({k + 1})"
            st.append(f"""  {{
    slug: {q(v)},
    product: {q(it['slug'])},
    tag: {q(TAG[it['cat']])},
    title: {q(title)},
    video: true,
    sound: {'true' if sound[v] else 'false'},
    alt: {q('Video ' + title + ' UD Karunia Jati')},
  }},""")
    tags = [TAG[c[0]] for c in CATS]
    s = open('src/data/stories.ts', encoding='utf-8').read()
    story_type = s[s.index('export type Story = {'):s.index('export const stories')]
    tail = s[s.index('\n];\n', s.index('export const stories')) + 4:]
    open('src/data/stories.ts', 'w', encoding='utf-8').write(f"""// Semua video Instagram @ud.karunia_jati, dikompres ke public/stories/ (maks. 15 detik)
// oleh scripts/karunia-assets/build.py. Poster di /stories/[slug].webp.

export type StoryTag = {' | '.join(q(t) for t in tags)};

export const storyTags: readonly StoryTag[] = [{', '.join(q(t) for t in tags)}];

{story_type}export const stories: readonly Story[] = [
{chr(10).join(st)}
];
{tail}""")
    from collections import Counter
    print('karya', len(items), dict(Counter(i['cat'] for i in items)), 'foto', len(pj), 'video', len(vj))


if __name__ == '__main__':
    main()
