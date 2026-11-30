# Aset tambahan "assets_baru/Baru jam 5 sore tadi": 9 video lapangan + 3 render interior.
import os, subprocess
from PIL import Image
S='assets_baru/Baru jam 5 sore tadi'; P='public'
for i,f in enumerate(['IMG_0203','IMG_0205','IMG_0208'],1):
    im=Image.open(f'{S}/{f}.PNG').convert('RGB'); im.save(f'{P}/images/interior/render-{i}.webp','WEBP',quality=82,method=6)
vids={'IMG_0124':'tulangan','IMG_0261':'galian-pondasi','IMG_0262':'lubang-pondasi','IMG_0263':'sloof','IMG_0403':'dinding-kolom','IMG_0404':'ring-balok','IMG_0494':'pasang-bata','IMG_0220':'panel-interior','IMG_0224':'panel-interior-2'}
for f,n in vids.items():
    src=f'{S}/{f}.MOV'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-t','15','-vf','scale=960:-2,fps=30','-c:v','libx264','-crf','30','-preset','slow','-pix_fmt','yuv420p','-an','-movflags','+faststart',f'{P}/video/{n}.mp4'],check=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss','2','-i',src,'-frames:v','1','-vf','scale=960:-2',f'{P}/video/{n}.webp'],check=True)
    print(n, os.path.getsize(f'{P}/video/{n}.mp4')//1024,'KB')
