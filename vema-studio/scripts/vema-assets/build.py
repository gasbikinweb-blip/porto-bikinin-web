# Olah aset Instagram @vema.studio (folder ./vema.studio, tidak di-commit) menjadi file web:
#   foto  -> public/karya/<kode-post>/NN.webp (lebar maks 1080) + NN-thumb.webp (480)
#   video -> public/sorotan/<kategori>/NN.mp4 (480px, tanpa audio, maks 15 dtk) + NN.webp (poster)
# lalu menulis src/data/media.generated.ts. Jalankan: python scripts/vema-assets/build.py
import os, re, json, shutil, subprocess, glob
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'vema.studio')
PUB = os.path.join(ROOT, 'public')
for d in ('karya', 'sorotan'):
    shutil.rmtree(os.path.join(PUB, d), ignore_errors=True)

posts, highlights = {}, {}
for folder in sorted(os.listdir(SRC)):
    path = os.path.join(SRC, folder)
    if not os.path.isdir(path):
        continue
    if folder.startswith('sorotan_'):
        name = re.sub(r'_\d+$', '', folder[len('sorotan_'):])
        slug = re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-')
        out = os.path.join(PUB, 'sorotan', slug); os.makedirs(out, exist_ok=True)
        items = []
        for f in sorted(os.listdir(path)):
            src = os.path.join(path, f); n = os.path.splitext(f)[0]
            if f.endswith('.mp4'):
                mp4 = os.path.join(out, n + '.mp4'); jpg = os.path.join(out, n + '.jpg')
                subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', src, '-t', '15', '-an', '-vf', 'scale=480:-2',
                                '-c:v', 'libx264', '-crf', '31', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mp4])
                subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', '1', '-i', src, '-frames:v', '1', '-vf', 'scale=480:-2', jpg])
                if not os.path.exists(jpg):
                    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', src, '-frames:v', '1', '-vf', 'scale=480:-2', jpg])
                Image.open(jpg).convert('RGB').save(os.path.join(out, n + '.webp'), quality=72); os.remove(jpg)
                items.append({'type': 'video', 'src': f'/sorotan/{slug}/{n}.mp4', 'poster': f'/sorotan/{slug}/{n}.webp'})
            elif f.endswith('.jpg'):
                im = ImageOps.exif_transpose(Image.open(src)).convert('RGB'); im.thumbnail((720, 1280))
                im.save(os.path.join(out, n + '.webp'), quality=78)
                items.append({'type': 'image', 'src': f'/sorotan/{slug}/{n}.webp', 'poster': f'/sorotan/{slug}/{n}.webp', 'w': im.width, 'h': im.height})
        highlights[slug] = {'name': name, 'items': items}
    else:
        code = folder.split('_', 1)[1]
        out = os.path.join(PUB, 'karya', code); os.makedirs(out, exist_ok=True)
        imgs = []
        for f in sorted(glob.glob(os.path.join(path, '*.jpg'))):
            n = os.path.splitext(os.path.basename(f))[0]
            im = ImageOps.exif_transpose(Image.open(f)).convert('RGB')
            big = im.copy(); big.thumbnail((1080, 1350 * 2)); big.save(os.path.join(out, n + '.webp'), quality=80)
            th = im.copy(); th.thumbnail((480, 1200)); th.save(os.path.join(out, n + '-thumb.webp'), quality=72)
            imgs.append({'src': f'/karya/{code}/{n}.webp', 'thumb': f'/karya/{code}/{n}-thumb.webp', 'w': big.width, 'h': big.height})
        cap = open(os.path.join(path, 'caption.txt'), encoding='utf8').read()
        date = re.search(r'Tanggal: (\d{4}-\d{2}-\d{2})', cap).group(1)
        link = re.search(r'Link\s*: (\S+)', cap).group(1)
        posts[code] = {'date': date, 'link': link, 'images': imgs}

ts = ('// DIBUAT OTOMATIS oleh scripts/vema-assets/build.py dari aset Instagram @vema.studio. Jangan diedit manual.\n\n'
      'export type PostImage = { src: string; thumb: string; w: number; h: number };\n'
      'export type HighlightItem = { type: "image" | "video"; src: string; poster: string; w?: number; h?: number };\n\n'
      f'export const posts: Record<string, {{ date: string; link: string; images: PostImage[] }}> = {json.dumps(posts, indent=2)};\n\n'
      f'export const highlights: Record<string, {{ name: string; items: HighlightItem[] }}> = {json.dumps(highlights, indent=2)};\n')
open(os.path.join(ROOT, 'src', 'data', 'media.generated.ts'), 'w', encoding='utf8').write(ts)
print('posts', len(posts), 'highlights', {k: len(v['items']) for k, v in highlights.items()})
