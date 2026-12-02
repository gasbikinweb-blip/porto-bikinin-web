# Ganti aset Nadira dengan aset Rezeki Megah Nusantara (@rmenconstruction).
# Sumber: "assets rezeki-megah-nusantara/" (unduhan Instagram). Jalankan dari folder project:
#   python scripts/rmen-assets/build.py
import os, shutil, subprocess
from PIL import Image, ImageOps

SRC = 'assets rezeki-megah-nusantara/rezeki-megah-nusantara'
PUB = 'public'

# ---------- Proyek (foto render) ----------
# slug: [(folder, [nomor foto yang dipakai] atau None = semua)]
PROJECTS = {
    't-house': [('2024-10-24_DBf-mnBS3qR', None)],
    'k-house': [('2024-12-01_DDB3lPgyNqF', None), ('2024-10-24_DBgA4Uiyy1y', None)],
    'bio-care-langsa': [('2024-11-01_DB0Cp4pyFYf', None), ('2024-10-28_DBp9GJVy8F7', None)],
    'bio-fit-sigli': [('2024-11-01_DB0hryhy-66', None), ('2024-11-01_DB0W_Ojy8IX', None)],
    'walk-in-closet': [('2024-12-07_DDQ5rSbSbT4', None)],
    'atariki-japan-langsa': [('2024-10-22_DBapIdPSd7r', None)],
    'guesthouse-lhongraya': [('2025-02-17_DGKP6D_JH-O', None)],
    'girl-house': [('2025-02-27_DGkbQ1LpM7C', None)],
    'coffee-shop-bireuen': [('2025-04-25_DI3KrxCpuMG', None)],
    'bio-lab-banda-aceh': [('2025-05-13_DJlhxlRpI-H', None)],
    'rumah-modern-minimalis': [('2026-03-09_DVp7FMeiQ05', None)],
    'kos-dua-lantai': [('2026-04-24_DXgEOlxiTGq', None)],
    'warkop-aceh-utara': [('2026-06-17_DZrSkLViQe2', None)],
    'cafe-japandi': [('2026-07-09_Daj_jdMiZPI', None)],
    'kos-restu': [('2026-09-29_Dd3Nw_TidDy', None)],
    # Foto 02 berisi poster wajah model, tidak dipakai
    'optik-rey': [('2026-11-11_Dfll7KCCSiA', [1, 3, 4, 5])],
    'sb-bedroom': [('2026-11-12_DfoIDJwlEGt', None)],
    'bs-house': [('2026-11-12_Dfosl81lAuW', None)],
    'kitchen-ablution': [('2026-11-13_DfqtrOdiUeh', None)],
    'bedroom-minimalis': [('2026-11-14_DftMM0ciYa6', None)],
    'eh-house-bedroom': [('2026-11-16_DfypPQ7Cfgn', None)],
}

# ---------- Video (tanpa wajah orang) ----------
STORIES = {
    'atariki-progres-langsa': '2024-10-22_DBapIdPSd7r/02.mp4',
    'bio-care-desain': '2024-10-31_DByOp58Sn9O/01.mp4',
    'k-house-master-bedroom': '2024-12-01_DDCDVcQSujG/01.mp4',
    'atariki-japan-mika': '2025-01-03_DEW-hDmJY2W/01.mp4',
    'tm-japandi-house': '2025-01-07_DEhGD-RJAI6/01.mp4',
    'x-house': '2025-01-18_DE9P2R8py8d/01.mp4',
    'dream-kitchen': '2025-06-11_DKwUgD5JqSl/01.mp4',
    'atariki-japan-bireuen': '2025-06-28_DLcrO8bJsRt/01.mp4',
    'ruang-kerja-hitam': '2026-02-10_DUkJjG5CZK2/01.mp4',
    'working-room': '2026-03-03_DVaNFmICaE0/01.mp4',
    'desain-jadi-nyata': '2026-11-27_DgPGWU4JyiB/01.mp4',
    'ak-house': 'sorotan_A & K HOUSE_17947000931879155/01.mp4',
    'a-house': 'sorotan_A HOUSE_18422738140096235/01.mp4',
    'biolab-progres': 'sorotan_BIOLAB_18318759724219164/01.mp4',
    'bs-house-progres': 'sorotan_BS HOUSE_18087527648554916/01.mp4',
    'coffee-shop-progres': 'sorotan_COFFEE SHOP_18127202707512951/01.mp4',
    'kos-restu-progres': 'sorotan_KOS RESTU_17968185420078302/01.mp4',
    'msa-house': 'sorotan_MSA HOUSE_17885529132500006/01.mp4',
    'soba': 'sorotan_SOBA_18065731073630210/01.mp4',
    'pegadaian': 'sorotan_PEGADAIAN_18056708657143430/01.mp4',
    'atariki-bireuen-progres': 'sorotan_ATARIKI BIREUEN_18525902563021158/01.mp4',
}


def webp(src, dst, w):
    im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
    if im.width > w:
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(dst, 'WEBP', quality=80, method=6)


def main():
    # Hapus aset Nadira
    for d in ('projects', 'stories'):
        shutil.rmtree(f'{PUB}/{d}', ignore_errors=True)
        os.makedirs(f'{PUB}/{d}')

    for slug, parts in PROJECTS.items():
        os.makedirs(f'{PUB}/projects/{slug}')
        n = 0
        for folder, pick in parts:
            files = sorted(f for f in os.listdir(f'{SRC}/{folder}') if f.endswith('.jpg'))
            if pick:
                files = [f for f in files if int(f.split('.')[0]) in pick]
            for f in files:
                n += 1
                webp(f'{SRC}/{folder}/{f}', f'{PUB}/projects/{slug}/{n:02}.webp', 1400)
        print(f'proyek {slug}: {n} foto')

    for slug, rel in STORIES.items():
        src = f'{SRC}/{rel}'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-t', '23',
                        '-vf', "scale='min(720,iw)':-2,fps=30", '-c:v', 'libx264', '-crf', '28',
                        '-preset', 'slow', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '80k',
                        '-movflags', '+faststart', f'{PUB}/stories/{slug}.mp4'], check=True)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '1.5', '-i', src, '-frames:v', '1',
                        '-vf', "scale='min(720,iw)':-2", f'{PUB}/stories/{slug}.png'], check=True)
        Image.open(f'{PUB}/stories/{slug}.png').save(f'{PUB}/stories/{slug}.webp', 'WEBP', quality=78)
        os.remove(f'{PUB}/stories/{slug}.png')
        print('video', slug)

    # Logo: ikon emas (tanpa teks) untuk header + favicon, gambar preview link
    logo = Image.open('assets rezeki-megah-nusantara/logo.jpg').convert('RGB')
    mark = logo.crop((430, 250, 650, 650))  # bagian ikon gedung
    os.makedirs(f'{PUB}/brand', exist_ok=True)
    rgba = Image.new('RGBA', mark.size)
    px, out = mark.load(), rgba.load()
    for y in range(mark.height):
        for x in range(mark.width):
            r, g, b = px[x, y]
            a = max(0, min(255, int((r - 30) * 255 / 120)))  # emas terang -> tampak, hitam -> transparan
            out[x, y] = (184, 145, 74, a)
    rgba.crop(rgba.getbbox()).save(f'{PUB}/brand/logo-mark.png')
    icon = ImageOps.fit(logo, (512, 512), centering=(0.5, 0.42))
    icon.save('src/app/icon.png')
    icon.resize((180, 180), Image.LANCZOS).save('src/app/apple-icon.png')
    og = ImageOps.fit(Image.open(f'{PUB}/projects/bs-house/01.webp').convert('RGB'), (1200, 630), Image.LANCZOS)
    og.save(f'{PUB}/og.jpg', 'JPEG', quality=82, optimize=True)
    print('logo & og selesai')


if __name__ == '__main__':
    main()
