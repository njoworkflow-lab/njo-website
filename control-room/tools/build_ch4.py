"""Chapter IV (Brand) web layers from the raw poster layers.
Raw files: /home/user/njo-inputs/art-raw/ch4/{ground,muse,halo,peacock}.png (job ids in control-room/STATE.md).
Run: python3 -I control-room/tools/build_ch4.py
Placement against the master (2560 x 3200), measured by template matching: the muse picture is the master's muse at
0.905 scale from (91, 170); the peacock at 0.72 from (1463, 1657); the halo's centre is (1277, 707), radius 497.
"""
import numpy as np
from PIL import Image, ImageFilter

RAW = '/home/user/njo-inputs/art-raw/ch4/'
OUT = '/home/user/njo-website/site/art/'
W, H = 2560, 3200
TALL = (16 / 9) / (W / H)   # the poster's height in screen heights when it fills the screen's width


def place(name, scale, ox, oy, bb):
    l, t, r, b = bb
    x0, x1, y0, y1 = ox + scale * l, ox + scale * r, oy + scale * t, oy + scale * b
    cx, cy, h = (x0 + x1) / 2, (y0 + y1) / 2, y1 - y0
    print(f'  {name}: x {round((cx / W - 0.5) * 2, 4)}, y {round(TALL - cy / H * 2 * TALL, 4)}, size {round(h / H * TALL, 4)}')


def cutout(name, out, height, scale, ox, oy):
    im = Image.open(RAW + name + '.png').convert('RGBA')
    bb = im.getchannel('A').point(lambda v: 255 if v > 10 else 0).getbbox()
    place(name, scale, ox, oy, bb)
    im = im.crop(bb)
    a = np.asarray(im).copy()
    al = Image.fromarray(a[..., 3]).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.7))
    a[..., 3] = np.asarray(al)
    im = Image.fromarray(a)
    w = round(im.size[0] * height / im.size[1])
    im.resize((w, height), Image.LANCZOS).save(OUT + out, 'WEBP', quality=86, method=6)
    print(out, (w, height))


if __name__ == '__main__':
    g = Image.open(RAW + 'ground.png').convert('RGB')
    g.save(OUT + 'brand-ground.webp', 'WEBP', quality=80, method=6)
    print('brand-ground.webp', g.size, 'tall', round(TALL, 4))
    cutout('muse', 'brand-muse.webp', 2400, 0.905, 91, 170)
    cutout('peacock', 'brand-peacock.webp', 1300, 0.72, 1463, 1657)
    hb = Image.open(RAW + 'halo.png').getchannel('A').point(lambda v: 255 if v > 10 else 0).getbbox()
    s = 994 / (hb[2] - hb[0])
    cutout('halo', 'brand-halo.webp', 1100, s, 1277 - s * (hb[0] + hb[2]) / 2, 707 - s * (hb[1] + hb[3]) / 2)
