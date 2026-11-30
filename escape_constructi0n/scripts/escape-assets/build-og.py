# Gambar preview link (Open Graph) 1200x630 JPG untuk WhatsApp, dari semua webp yang dipakai.
# Nama: /og/<path-dengan-strip>.jpg, mis. /video/sloof.webp -> /og/video-sloof.jpg (lihat src/data/share.ts)
import glob, os
from PIL import Image, ImageOps
os.makedirs('public/og', exist_ok=True)
srcs = glob.glob('public/video/*.webp') + glob.glob('public/images/interior/*.webp') + glob.glob('public/images/edukasi/*/01.webp') + ['public/images/edukasi/pondasi-volume/02.webp']
for s in srcs:
    rel = s.replace(os.sep, '/')[len('public/'):]
    out = 'public/og/' + rel.replace('/', '-').replace('.webp', '.jpg')
    im = ImageOps.fit(Image.open(s).convert('RGB'), (1200, 630), Image.LANCZOS, centering=(0.5, 0.4))
    im.save(out, 'JPEG', quality=80, optimize=True, progressive=True)
print(len(srcs), 'og images')
