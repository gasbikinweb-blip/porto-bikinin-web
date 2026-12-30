# Lanjutan build.py: foto dari video, thumbnail kartu, dan gambar share WhatsApp.
#   python scripts/rmen-assets/sampul.py            (semua)
#   python scripts/rmen-assets/sampul.py og         (hanya gambar share, setelah nama/daftar proyek berubah)
import glob, json, os, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw, ImageFont, ImageOps

SRC = 'assets rezeki-megah-nusantara/rezeki-megah-nusantara'
P = 'public/projects'

# tujuan: (awalan folder, urutan video, detik, potongan) — potongan: None, 'atas', 'bawah'
BINGKAI = {
    'x-house/01': ('2025-01-18_DE9P2R8py8d', 1, 1, None),
    'x-house/02': ('2025-01-18_DE9P2R8py8d', 1, 4.5, None),
    'x-house/03': ('2025-01-18_DE9P2R8py8d', 1, 13, None),
    'tm-japandi-house/01': ('2025-01-07_DEhGD-RJAI6', 1, 7.5, None),
    'tm-japandi-house/02': ('2025-01-07_DEhGD-RJAI6', 1, 13.5, None),
    'kolam-a-k-house/01': ('sorotan_A & K HOUSE', 8, 1, 'atas-bersih'),
    'kolam-a-k-house/02': ('sorotan_A & K HOUSE', 14, .2, None),
    'kolam-a-k-house/03': ('sorotan_A & K HOUSE', 11, 4, None),
    'kolam-a-k-house/04': ('sorotan_A & K HOUSE', 9, 7, None),
    'a-house/01': ('sorotan_A HOUSE', 1, 1, None),
    'a-house/02': ('sorotan_A HOUSE', 6, 4, None),
    'atariki-bireuen/01': ('2025-06-28_DLcrO8bJsRt', 1, 4, None),
    'atariki-bireuen/02': ('2025-06-28_DLcrO8bJsRt', 1, 16, None),
    'atariki-bireuen/03': ('sorotan_ATARIKI BIREUEN', 6, 1, None),
    'pegadaian/01': ('sorotan_PEGADAIAN', 2, 1, 'atas'),
    'pegadaian/02': ('sorotan_PEGADAIAN', 2, 1, 'bawah'),
    'pegadaian/03': ('sorotan_PEGADAIAN', 1, 1, 'atas'),
    'dream-kitchen/01': ('2025-06-11_DKwUgD5JqSl', 1, 7.5, None),
    'dream-kitchen/02': ('2025-06-11_DKwUgD5JqSl', 1, 10.5, None),
    'k-master-bedroom/01': ('2024-12-01_DDCDVcQSujG', 1, 1, None),
    'k-master-bedroom/02': ('2024-12-01_DDCDVcQSujG', 1, 7.5, None),
    'k-master-bedroom/03': ('2024-12-01_DDCDVcQSujG', 1, 10.5, None),
    'working-room/01': ('2026-03-03_DVaNFmICaE0', 1, 7.5, None),
    'working-room/02': ('2026-03-03_DVaNFmICaE0', 1, 4.5, None),
    'ruang-kerja-hitam/01': ('2026-02-10_DUkJjG5CZK2', 1, 13.5, None),
    'ruang-kerja-hitam/02': ('2026-02-10_DUkJjG5CZK2', 1, 1.5, None),
    'ruang-kerja-hitam/03': ('2026-02-10_DUkJjG5CZK2', 1, 7.5, None),
    'kos-restu/11': ('sorotan_KOS RESTU', 9, 1, 'atas'),
    'kos-restu/12': ('sorotan_KOS RESTU', 9, 1, 'bawah'),
}


def bingkai(item):
    tujuan, (awalan, urutan, detik, potong) = item
    d = next(x for x in os.listdir(SRC) if x.startswith(awalan))
    video = sorted(x for x in os.listdir(f'{SRC}/{d}') if x.endswith('.mp4'))[urutan - 1]
    dst = f'{P}/{tujuan}.webp'
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    tmp = dst.replace('.webp', '.png')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(detik), '-i', f'{SRC}/{d}/{video}', '-frames:v', '1', tmp], check=True)
    im = Image.open(tmp).convert('RGB')
    w, h = im.size
    if potong == 'atas':
        im = im.crop((0, 0, w, int(h * .485)))
    if potong == 'atas-bersih':  # buang tulisan kecil di tepi bawah
        im = im.crop((0, 0, w, int(h * .45)))
    if potong == 'bawah':
        im = im.crop((0, int(h * .515), w, h))
    if im.width > 1080:
        im = im.resize((1080, round(im.height * 1080 / im.width)), Image.LANCZOS)
    im.save(dst, 'WEBP', quality=80, method=6)
    os.remove(tmp)


def kecil(f):
    im = Image.open(f).convert('RGB')
    im.thumbnail((560, 900), Image.LANCZOS)
    im.save(f[:-5] + '-k.webp', 'WEBP', quality=74, method=6)


HURUF = 'C:/Windows/Fonts/GOTHICB.TTF'
LOGO = Image.open('public/brand/logo-mark.png').convert('RGBA')


def kartu(t):
    foto, judul, sub, dst = t
    im = Image.new('RGB', (1200, 630), (14, 14, 13))
    im.paste(ImageOps.fit(Image.open(foto).convert('RGB'), (620, 630), Image.LANCZOS), (580, 0))
    d = ImageDraw.Draw(im)
    d.rectangle((574, 0, 580, 630), fill=(184, 145, 74))
    logo = LOGO.copy()
    logo.thumbnail((60, 84), Image.LANCZOS)
    im.paste(logo, (52, 48), logo)
    d.text((128, 62), 'Rezeki Megah\nNusantara', font=ImageFont.truetype(HURUF, 25), fill=(242, 239, 232), spacing=6)
    ukuran = 56
    while True:  # kecilkan huruf sampai muat 4 baris
        fn, baris, kini = ImageFont.truetype(HURUF, ukuran), [], ''
        for w in judul.split():
            uji = f'{kini} {w}'.strip()
            if d.textlength(uji, font=fn) > 480 and kini:
                baris.append(kini)
                kini = w
            else:
                kini = uji
        baris.append(kini)
        if len(baris) <= 4 and all(d.textlength(b, font=fn) <= 485 for b in baris):
            break
        ukuran -= 2
    y = 470 - len(baris) * int(ukuran * 1.22)
    for b in baris:
        d.text((52, y), b, font=fn, fill=(242, 239, 232))
        y += int(ukuran * 1.22)
    fs = 25
    while d.textlength(sub, font=ImageFont.truetype(HURUF, fs)) > 490:
        fs -= 1
    d.text((52, 500), sub, font=ImageFont.truetype(HURUF, fs), fill=(216, 180, 108))
    im.save(dst, quality=84, optimize=True, progressive=True)


def main():
    if 'og' not in sys.argv:
        with ThreadPoolExecutor(5) as ex:
            list(ex.map(bingkai, BINGKAI.items()))
            list(ex.map(kecil, [f for f in glob.glob(f'{P}/*/*.webp') if not f.endswith('-k.webp')]))
    # Daftar proyek dibaca langsung dari src/data (Node 22 bisa menjalankan TypeScript sederhana)
    js = "import('./src/data/products.ts').then(m=>console.log(JSON.stringify(m.getAllProducts().map(p=>[p.images[0].src,p.name,p.sub,p.slug]))))"
    out = subprocess.run(['node', '--experimental-strip-types', '--no-warnings', '--input-type=module', '-e', js],
                         capture_output=True, text=True, encoding='utf8', check=True).stdout
    shutil.rmtree('public/og', ignore_errors=True)
    os.makedirs('public/og')
    tugas = [('public' + f, n, s, f'public/og/{slug}.jpg') for f, n, s, slug in json.loads(out)]
    tugas.append((f'{P}/bs-house/01.webp', 'Dari desain hingga bangunan', 'Design & Build di Provinsi Aceh', 'public/og.jpg'))
    with ThreadPoolExecutor(5) as ex:
        list(ex.map(kartu, tugas))
    print(len(tugas), 'gambar share')


if __name__ == '__main__':
    main()
