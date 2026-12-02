# Olah SEMUA aset Rezeki Megah Nusantara (@rmenconstruction) ke public/ dan tulis src/data/stories.ts.
# Sumber: "assets rezeki-megah-nusantara/" (unduhan Instagram). Jalankan dari folder project:
#   python scripts/rmen-assets/build.py
# Semua 154 foto dan 193 video dipakai (permintaan klien).
import os, re, shutil, subprocess
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps

SRC = 'assets rezeki-megah-nusantara/rezeki-megah-nusantara'
PUB = 'public'


def folder(prefix):
    """Cari folder berdasarkan awalan (nama sorotan memuat emoji/ID panjang)."""
    hits = [d for d in os.listdir(SRC) if d.startswith(prefix)]
    assert len(hits) == 1, (prefix, hits)
    return hits[0]


# ---------- Proyek: slug -> daftar folder sumber (semua .jpg diambil, berurutan) ----------
PROJECTS = {
    't-house': ['2024-10-24_DBf-mnBS3qR'],
    'k-house': ['2024-12-01_DDB3lPgyNqF', '2024-10-24_DBgA4Uiyy1y'],
    'bio-care-langsa': ['2024-11-01_DB0Cp4pyFYf', '2024-10-28_DBp9GJVy8F7'],
    'bio-fit-sigli': ['2024-11-01_DB0hryhy-66', '2024-11-01_DB0W_Ojy8IX'],
    'walk-in-closet': ['2024-12-07_DDQ5rSbSbT4'],
    'atariki-japan-langsa': ['2024-10-22_DBapIdPSd7r'],
    'guesthouse-lhongraya': ['2025-02-17_DGKP6D_JH-O'],
    'girl-house': ['2025-02-27_DGkbQ1LpM7C'],
    'coffee-shop-bireuen': ['2025-04-25_DI3KrxCpuMG', 'sorotan_COFFEE SHOP'],
    'bio-lab-banda-aceh': ['2025-05-13_DJlhxlRpI-H'],
    'rumah-modern-minimalis': ['2026-03-09_DVp7FMeiQ05'],
    'kos-dua-lantai': ['2026-04-24_DXgEOlxiTGq'],
    'warkop-aceh-utara': ['2026-06-17_DZrSkLViQe2'],
    'cafe-japandi': ['2026-07-09_Daj_jdMiZPI'],
    'kos-restu': ['2026-09-29_Dd3Nw_TidDy', 'sorotan_KOS RESTU'],
    'optik-rey': ['2026-11-11_Dfll7KCCSiA'],
    'sb-bedroom': ['2026-11-12_DfoIDJwlEGt'],
    'bs-house': ['2026-11-12_Dfosl81lAuW'],
    'kitchen-ablution': ['2026-11-13_DfqtrOdiUeh'],
    'bedroom-minimalis': ['2026-11-14_DftMM0ciYa6'],
    'eh-house-bedroom': ['2026-11-16_DfypPQ7Cfgn'],
    'soba': ['sorotan_SOBA'],
    # Insight & proses (slide edukasi)
    'insight-di-balik-renovasi': ['2025-12-17_DSWXuEricTj'],
    'insight-proses-yang-jelas': ['2025-12-31_DS6g7i7CXxy'],
    'insight-kualitas-tidak-terburu': ['2026-01-13_DTcFU7RCWhB'],
    'insight-rumah-baru-bocor': ['2026-01-30_DUIUl6rCTTb'],
    'insight-checklist-eksekusi': ['2026-02-11_DUnKRXGCcSy'],
    # Tim & kegiatan
    'btjarch-coffee-talk': ['sorotan_BTJARCH'],
    'rmen-trip': ['sorotan_RMEN TRIP'],
}

# ---------- Video: (awalan folder, judul, tag, lokasi) — semua .mp4 di folder diambil ----------
VIDEO_GROUPS = [
    ('2026-12-02_Dgbr2TdJP_S', 'Designed for Function', 'Interior', 'Aceh'),
    ('2026-11-27_DgPGWU4JyiB', 'Dari Desain 3D Jadi Nyata', 'Proses', 'Aceh'),
    ('2026-11-17_Df1CMk7JYDX', 'Cerita di Balik Desain', 'Tim & Kegiatan', 'Aceh'),
    ('2026-06-05_DZMZIJQCY46', 'Desain Menjadi Nyata', 'Proses', 'Aceh'),
    ('2026-04-19_DXTLmuVCW9O', 'BTJARCH Coffee & Talk', 'Tim & Kegiatan', 'Banda Aceh'),
    ('2026-04-16_DXME1QViTmy', 'Cek Detail Proyek', 'Proses', 'Aceh'),
    ('2026-04-13_DXEodmhiS3r', 'Review Progres Proyek', 'Proses', 'Aceh'),
    ('2026-03-03_DVaNFmICaE0', 'Working Room', 'Interior', 'Aceh'),
    ('2026-02-11_DUnKRXGCcSy', 'Koordinasi di Lapangan', 'Proses', 'Aceh'),
    ('2026-02-10_DUkJjG5CZK2', 'Ruang Kerja Hitam & Kayu', 'Interior', 'Aceh'),
    ('2025-06-28_DLcrO8bJsRt', 'Atariki Japan', 'Komersial', 'Bireuen'),
    ('2025-06-11_DKwUgD5JqSl', 'Dream Kitchen', 'Interior', 'Aceh'),
    ('2025-01-18_DE9P2R8py8d', 'X House', 'Rumah', 'Aceh'),
    ('2025-01-07_DEhGD-RJAI6', 'TM Japandi House', 'Rumah', 'Aceh'),
    ('2025-01-03_DEW-hDmJY2W', 'Atariki Japan Mika', 'Komersial', 'Langsa'),
    ('2024-12-01_DDCDVcQSujG', 'K - Master Bedroom', 'Interior', 'Nagan Raya'),
    ('2024-11-01_DB0hBPVyrWr', 'Bio-Care Laboratorium', 'Komersial', 'Langsa'),
    ('2024-11-01_DB0Cp4pyFYf', 'Bio-Care Laboratorium', 'Komersial', 'Langsa'),
    ('2024-10-31_DByOp58Sn9O', 'Bio-Care Laboratorium', 'Komersial', 'Langsa'),
    ('2024-10-22_DBapIdPSd7r', 'Progres Atariki Langsa', 'Proses', 'Langsa'),
    ('sorotan_BS HOUSE', 'BS House', 'Rumah', 'Banda Aceh'),
    ('sorotan_COFFEE SHOP', 'Coffee Shop', 'Komersial', 'Bireuen'),
    ('sorotan_KOS RESTU', 'Kos Restu', 'Rumah', 'Banda Aceh'),
    ('sorotan_BIOLAB', 'Bio-Lab', 'Komersial', 'Banda Aceh'),
    ('sorotan_ATARIKI BIREUEN', 'Atariki Bireuen', 'Komersial', 'Bireuen'),
    ('sorotan_A & K HOUSE', 'A & K House', 'Rumah', 'Aceh'),
    ('sorotan_A HOUSE', 'A House', 'Rumah', 'Aceh'),
    ('sorotan_MSA HOUSE', 'MSA House', 'Rumah', 'Aceh'),
    ('sorotan_SOBA', 'SOBA', 'Komersial', 'Aceh'),
    ('sorotan_PEGADAIAN', 'Pegadaian', 'Komersial', 'Aceh'),
    ('sorotan_SITE VISIT', 'Site Visit', 'Proses', 'Aceh'),
    ('sorotan_MEETING TEAM', 'Meeting Team', 'Tim & Kegiatan', 'Banda Aceh'),
    ('sorotan_BTJARCH', 'BTJARCH x RMEN', 'Tim & Kegiatan', 'Banda Aceh'),
    ('sorotan_RMEN TRIP', 'RMEN Trip', 'Tim & Kegiatan', 'Indonesia'),
]


def slugify(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower().replace('&', 'dan')).strip('-')


def webp(src, dst, w):
    im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
    if im.width > w:
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(dst, 'WEBP', quality=80, method=6)


def has_audio(src):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries',
                        'stream=codec_name', '-of', 'csv=p=0', src], capture_output=True, text=True)
    return bool(r.stdout.strip())


def encode(job):
    src, slug = job
    out = f'{PUB}/stories/{slug}'
    audio = has_audio(src)
    cmd = ['ffmpeg', '-v', 'error', '-y', '-i', src, '-t', '20',
           '-vf', "scale='min(540,iw)':-2,fps=30", '-c:v', 'libx264', '-crf', '30', '-preset', 'medium',
           '-pix_fmt', 'yuv420p', '-movflags', '+faststart']
    cmd += ['-c:a', 'aac', '-b:a', '64k'] if audio else ['-an']
    subprocess.run(cmd + [f'{out}.mp4'], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '1', '-i', src, '-frames:v', '1',
                    '-vf', "scale='min(540,iw)':-2", f'{out}.png'], check=True)
    Image.open(f'{out}.png').save(f'{out}.webp', 'WEBP', quality=72)
    os.remove(f'{out}.png')
    return slug, audio


def main():
    for d in ('projects', 'stories'):
        shutil.rmtree(f'{PUB}/{d}', ignore_errors=True)
        os.makedirs(f'{PUB}/{d}')

    used = set()
    for slug, prefixes in PROJECTS.items():
        os.makedirs(f'{PUB}/projects/{slug}')
        n = 0
        for pre in prefixes:
            f = folder(pre)
            for img in sorted(x for x in os.listdir(f'{SRC}/{f}') if x.endswith('.jpg')):
                n += 1
                used.add(f'{f}/{img}')
                webp(f'{SRC}/{f}/{img}', f'{PUB}/projects/{slug}/{n:02}.webp', 1400)
        print(f'proyek {slug}: {n} foto')
    all_jpg = {f'{d}/{x}' for d in os.listdir(SRC) if os.path.isdir(f'{SRC}/{d}')
               for x in os.listdir(f'{SRC}/{d}') if x.endswith('.jpg')}
    print('foto tidak terpakai:', sorted(all_jpg - used) or 'tidak ada')

    # Video
    jobs, meta = [], []
    for pre, title, tag, place in VIDEO_GROUPS:
        f = folder(pre)
        vids = sorted(x for x in os.listdir(f'{SRC}/{f}') if x.endswith('.mp4'))
        base = slugify(title) + '-' + f.split('_')[1].lower()[:8] if not f.startswith('sorotan') else slugify(title)
        for i, v in enumerate(vids, 1):
            slug = f'{slugify(base)}-{i:02}' if len(vids) > 1 else slugify(base)
            jobs.append((f'{SRC}/{f}/{v}', slug))
            meta.append((slug, tag, f'{title} {i}' if len(vids) > 1 else title, place))
    all_mp4 = sum(1 for d in os.listdir(SRC) if os.path.isdir(f'{SRC}/{d}')
                  for x in os.listdir(f'{SRC}/{d}') if x.endswith('.mp4'))
    print(f'video: {len(jobs)} dari {all_mp4}')
    with ThreadPoolExecutor(max_workers=4) as ex:
        audio = dict(ex.map(encode, jobs))

    lines = [
        '// DIBUAT OTOMATIS oleh scripts/rmen-assets/build.py — jangan diedit manual.',
        '// Semua video Instagram @rmenconstruction (maks. 20 detik) di public/stories/.',
        '',
        "export type StoryTag = 'Rumah' | 'Interior' | 'Komersial' | 'Proses' | 'Tim & Kegiatan';",
        '',
        'export type Story = {',
        '  slug: string;',
        '  tag: StoryTag;',
        '  title: string;',
        '  place?: string;',
        '  /** true = ada /stories/[slug].mp4, poster di /stories/[slug].webp */',
        '  video: boolean;',
        '  /** true = video punya suara */',
        '  sound: boolean;',
        '  alt: string;',
        '};',
        '',
        'export const stories: readonly Story[] = [',
    ]
    ORDER = ['Rumah', 'Komersial', 'Interior', 'Proses', 'Tim & Kegiatan']
    meta.sort(key=lambda m: ORDER.index(m[1]))  # proyek dulu, kegiatan tim terakhir
    for slug, tag, title, place in meta:
        t = title.replace("'", "\\'")
        lines.append(f"  {{ slug: '{slug}', tag: '{tag}', title: '{t}', place: '{place}', video: true, "
                     f"sound: {str(audio[slug]).lower()}, alt: 'Video {t} oleh Rezeki Megah Nusantara' }},")
    lines.append('];\n')
    open('src/data/stories.ts', 'w', encoding='utf8').write('\n'.join(lines))

    # Logo, favicon, gambar preview link
    logo = Image.open('assets rezeki-megah-nusantara/logo.jpg').convert('RGB')
    mark = logo.crop((430, 250, 650, 650))
    os.makedirs(f'{PUB}/brand', exist_ok=True)
    rgba = Image.new('RGBA', mark.size)
    px, out = mark.load(), rgba.load()
    for y in range(mark.height):
        for x in range(mark.width):
            r, g, b = px[x, y]
            out[x, y] = (184, 145, 74, max(0, min(255, int((r - 30) * 255 / 120))))
    rgba.crop(rgba.getbbox()).save(f'{PUB}/brand/logo-mark.png')
    icon = ImageOps.fit(logo, (512, 512), centering=(0.5, 0.42))
    icon.save('src/app/icon.png')
    icon.resize((180, 180), Image.LANCZOS).save('src/app/apple-icon.png')
    og = ImageOps.fit(Image.open(f'{PUB}/projects/bs-house/01.webp').convert('RGB'), (1200, 630), Image.LANCZOS)
    og.save(f'{PUB}/og.jpg', 'JPEG', quality=82, optimize=True)
    print('selesai')


if __name__ == '__main__':
    main()
