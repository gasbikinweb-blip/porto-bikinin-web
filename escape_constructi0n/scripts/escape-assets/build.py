# Olah aset mentah dari assets_baru/ menjadi file web di public/ (sekali jalan).
import os, shutil, subprocess
from PIL import Image
S='assets_baru'; P='public'
shutil.rmtree(f'{P}/images', ignore_errors=True)
def webp(src, dst, w):
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    im=Image.open(src).convert('RGB')
    if im.width>w: im=im.resize((w, round(im.height*w/im.width)), Image.LANCZOS)
    im.save(dst,'WEBP',quality=80,method=6)
for i in range(1,9): webp(f'{S}/2026-11-17_Df1P9pBIJJg/{i:02}.jpg', f'{P}/images/interior/{i:02}.webp', 1200)
edu={'pondasi-volume':('2026-05-01_DXy0MKymR43',4),'teknik-sipil':('2026-05-01_DXyBe1MGdzt',9),
     'pondasi-batu-kali':('2026-05-01_DXyzxHLGfoD',6),'kerusakan-gempa':('2026-08-28_Dckju_mIFx1',6),
     'komponen-tangga':('2026-09-03_Dcz4j0_IORJ',6)}
for k,(d,n) in edu.items():
    for i in range(1,n+1): webp(f'{S}/{d}/{i:02}.jpg', f'{P}/images/edukasi/{k}/{i:02}.webp', 900)
os.makedirs(f'{P}/video',exist_ok=True)
for name,d in [('site-inspection','2026-11-02_DfO5CoGRCwk'),('pengecoran-sloof','2026-11-09_Dfhc6QjRDRw'),('pembesian','2026-11-18_Df4anJpxge2')]:
    src=f'{S}/{d}/01.mp4'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-vf','scale=720:-2','-c:v','libx264','-crf','29','-preset','slow','-an','-movflags','+faststart',f'{P}/video/{name}.mp4'],check=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss','1','-i',src,'-frames:v','1','-vf','scale=720:-2',f'{P}/video/{name}.webp'],check=True)
# Logo: piksel krem di atas cokelat -> masker hitam transparan
im=Image.open(f'{S}/Logo.jpg').convert('RGB'); w,h=im.size
L=im.convert('L'); px=L.load()
bg=sorted(px[x,y] for x in (2,w-3) for y in (2,h-3))[1]
out=Image.new('RGBA',(w,h))
o=out.load()
for y in range(h):
    for x in range(w):
        a=max(0,min(255,int((px[x,y]-bg-25)*255/110)))
        o[x,y]=(0,0,0,a)
bb=out.getbbox(); out=out.crop(bb)
out.save(f'{P}/brand/logo-black.png')
print('logo', im.size, '->', out.size, 'bg', bg)
