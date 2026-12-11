"""Chapter VIII: cut the painted parts. Raw pictures (job numbers in control-room/STATE.md) in RAW.
site/art/feast-table.webp  the table without the turntable (16:9)
site/art/feast-tray.webp   the turntable alone, made an exact circle, square picture, clear outside the circle
site/art/feast-cloche.webp the silver cloche, square picture
Run: python3 -I control-room/tools/build_ch8.py"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
RAW = '/home/user/njo-inputs/art-raw/ch8/'
OUT = 'site/art/'
Image.open(RAW + 'bg.png').convert('RGB').resize((3072, 1728), Image.LANCZOS).save(OUT + 'feast-table.webp', quality=86, method=6)

im = Image.open(RAW + 'tray.png').convert('RGBA'); a = np.asarray(im)[..., 3]
ys, xs = np.where(a > 128); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
im = im.crop((x0, y0, x1, y1)); w, h = im.size
N = 2048
im = im.resize((N, N), Image.LANCZOS)                      # the slight oval becomes an exact circle
m = Image.new('L', (N * 4, N * 4), 0); ImageDraw.Draw(m).ellipse([8, 8, N * 4 - 8, N * 4 - 8], fill=255)
m = m.resize((N, N), Image.LANCZOS)
arr = np.asarray(im).copy(); arr[..., 3] = (arr[..., 3].astype(float) * np.asarray(m) / 255).astype('uint8')
Image.fromarray(arr, 'RGBA').save(OUT + 'feast-tray.webp', quality=88, method=6)
print('tray from', w, 'x', h)

c = Image.open(RAW + 'cloche.png').convert('RGBA'); a = np.asarray(c)[..., 3]
ys, xs = np.where(a > 128); c = c.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)).resize((1024, 1024), Image.LANCZOS)
c.save(OUT + 'feast-cloche.webp', quality=88, method=6)
# a soft round shadow for a cloche resting on its plate
s = Image.new('L', (512, 512), 0); ImageDraw.Draw(s).ellipse([40, 40, 472, 472], fill=150); s = s.filter(ImageFilter.GaussianBlur(28))
Image.merge('RGBA', [Image.new('L', s.size, 40), Image.new('L', s.size, 28), Image.new('L', s.size, 20), s]).save(OUT + 'feast-shadow.webp', quality=86)
print('done')
