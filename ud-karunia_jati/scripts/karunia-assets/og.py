# Gambar share 1200x630 untuk pratinjau link di WhatsApp: public/og/<slug>.jpg, public/og.jpg, dan ikon tab.
# Jalankan dari folder project: python scripts/karunia-assets/og.py (butuh font Rockwell & Segoe UI dari Windows)
import os, re, shutil
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw, ImageFont, ImageOps

F = 'C:/Windows/Fonts/'
KATEGORI = dict(re.findall(r"^  \{ slug: '([^']+)', name: '([^']+)', text", open('src/data/products.ts', encoding='utf8').read(), re.M))
KARYA = re.findall(r"slug: '([^']+)', name: '([^']+)', category: '([^']+)'", open('src/data/products.ts', encoding='utf8').read())
SEMEN, TINTA, JATI, METERAN = (230, 228, 222), (33, 28, 23), (143, 70, 20), (243, 194, 43)


def tanda(d, x, y, s, warna):
    k = lambda *p: [(x + a * s, y + b * s) for a, b in p]
    d.polygon(k((0, 34), (0, 0), (28, 0), (28, 34), (23, 34), (23, 5), (5, 5), (5, 34)), fill=warna)
    d.polygon(k((8, 8), (17, 11.5), (17, 34), (8, 30.5)), fill=JATI)


def kartu(foto, judul, sub, dst):
    im = Image.new('RGB', (1200, 630), SEMEN)
    # Foto di dalam kusen
    f = ImageOps.fit(Image.open(foto).convert('RGB'), (470, 598), Image.LANCZOS)
    d = ImageDraw.Draw(im)
    d.rectangle((690, 0, 1200, 630), fill=(185, 138, 88))
    im.paste(f, (710, 16))
    tanda(d, 60, 56, 1.9, TINTA)
    d.text((132, 72), 'UD Karunia Jati', font=ImageFont.truetype(F + 'ROCKB.TTF', 34), fill=TINTA)
    ukuran = 68
    while True:  # kecilkan huruf sampai muat 3 baris
        fn, baris, kini = ImageFont.truetype(F + 'ROCKB.TTF', ukuran), [], ''
        for w in judul.split():
            t = f'{kini} {w}'.strip()
            if d.textlength(t, font=fn) > 590 and kini:
                baris.append(kini)
                kini = w
            else:
                kini = t
        baris.append(kini)
        if len(baris) <= 3 and all(d.textlength(b, font=fn) <= 595 for b in baris):
            break
        ukuran -= 2
    y = 488 - len(baris) * int(ukuran * 1.1)
    for b in baris:
        d.text((58, y), b, font=fn, fill=TINTA)
        y += int(ukuran * 1.1)
    d.text((60, 506), sub, font=ImageFont.truetype(F + 'seguisb.ttf', 28), fill=(87, 79, 70))
    d.rectangle((0, 588, 690, 630), fill=METERAN)
    for i in range(0, 690, 14):
        d.line((i, 588, i, 588 + (24 if i % 70 == 0 else 13)), fill=TINTA, width=2)
    im.save(dst, quality=84, optimize=True, progressive=True)


def main():
    shutil.rmtree('public/og', ignore_errors=True)
    os.makedirs('public/og')
    tugas = [(f'public/karya/{s}.webp', n, f'{KATEGORI[c]}, jati perhutani', f'public/og/{s}.jpg') for s, n, c in KARYA]
    tugas.append(('public/karya/ukir-matahari-setengah.webp', 'Dari gelondong jadi pintu', 'Kusen, pintu & jendela jati, Boyolali', 'public/og.jpg'))
    with ThreadPoolExecutor(6) as ex:
        list(ex.map(lambda t: kartu(*t), tugas))
    for nama, s in (('icon', 96), ('apple-icon', 180)):
        im = Image.new('RGB', (s * 4, s * 4), SEMEN)
        tanda(ImageDraw.Draw(im), s * .74, s * .5, s * .088, TINTA)
        im.resize((s, s), Image.LANCZOS).save(f'src/app/{nama}.png')
    print(len(tugas), 'gambar share')


if __name__ == '__main__':
    main()
