"""Chapter VIII (the marina we travel into, revealed as a miniature on a tray): cut the painted parts and measure them.
Raw pictures (job numbers in control-room/STATE.md) in RAW. Prints the measurements used in site/js/scenes.js.
Run: python3 -I control-room/tools/build_ch8b.py"""
import json
import numpy as np
from PIL import Image
RAW = '/home/user/njo-inputs/art-raw/ch8/'
OUT = 'site/art/'
out = {}
w = Image.open(RAW + 'world.png').convert('RGB')
p = np.asarray(w).astype(int)
# the waterline: the first row from the top where turquoise water fills most of the width
water = ((p[..., 2] > p[..., 0] + 25) & (p[..., 1] > p[..., 0] + 15)).mean(1)
rows = np.where(water > 0.8)[0]
out['world'] = dict(aspect=round(w.size[0] / w.size[1], 4), waterline=round(int(rows.min()) / w.size[1], 4))
w.resize((3072, round(3072 * w.size[1] / w.size[0])), Image.LANCZOS).save(OUT + 'feast-world.webp', quality=86, method=6)
sea = Image.open(RAW + 'sea.png').convert('RGB').resize((1024, 1024), Image.LANCZOS)
sea.save(OUT + 'feast-sea.webp', quality=86, method=6)
for n, H in (('sail', 1300), ('yacht', 1300), ('liner', 1700), ('flag', 1500)):
    im = Image.open(RAW + n + '.png').convert('RGBA'); a = np.asarray(im)[..., 3]
    ys, xs = np.where(a > 20); im = im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
    k = min(1, H / im.size[1]); im = im.resize((round(im.size[0] * k), round(im.size[1] * k)), Image.LANCZOS)
    im.save(OUT + 'feast-' + n + '.webp', quality=87, method=6)
    q = np.asarray(im).astype(int); a = q[..., 3]
    d = dict(aspect=round(im.size[0] / im.size[1], 4))
    # where its hull meets the water: the lowest row that is mostly turquoise ripples starts the band; we keep the top of that band
    wat = ((q[..., 2] > q[..., 0] + 25) & (q[..., 1] > q[..., 0] + 10) & (a > 100)).sum(1) / max(1, (a > 100).sum(1).max())
    band = np.where(wat > 0.35)[0]
    d['water'] = round(int(band.min()) / im.size[1], 4) if len(band) else 1.0
    if n == 'flag':
        cream = (q[..., 0] > 205) & (q[..., 1] > 195) & (q[..., 2] > 160) & (a > 200)
        ys, xs = np.where(cream)
        d['cloth'] = [round(xs.min() / im.size[0], 4), round(ys.min() / im.size[1], 4), round(xs.max() / im.size[0], 4), round(ys.max() / im.size[1], 4)]
    out[n] = d
r = Image.open(RAW + 'reveal.png').convert('RGB')
r.resize((3072, 1728), Image.LANCZOS).save(OUT + 'feast-reveal.webp', quality=86, method=6)
print(json.dumps(out))
