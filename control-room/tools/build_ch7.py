"""Chapter VII: cut the painted parts into the pictures the ride uses, and measure where each name board is.
Raw parts (picture account, job numbers in control-room/STATE.md) are expected in RAW. Prints the measurements
that site/js/scenes.js uses (HALTS). Run: python3 -I control-room/tools/build_ch7.py"""
import json, sys
import numpy as np
from PIL import Image, ImageFilter
RAW = '/home/user/njo-inputs/art-raw/ch7/'
OUT = 'site/art/'
SLAB = 5.0          # every platform is this wide, in metres
out = {}

def bbox(a, t=10):
    ys, xs = np.where(a > t)
    return xs.min(), ys.min(), xs.max() + 1, ys.max() + 1

for i in range(7):
    im = Image.open(f'{RAW}st{i}.png').convert('RGBA')
    a = np.asarray(im)[..., 3]
    x0, y0, x1, y1 = bbox(a)
    if i == 5:
        # the drone hangs in clear air between the pointswoman and the post (this box is read off this very painting):
        # it is lifted out as a picture of its own, so that it can hover
        D = (1640, 860, 2243, 1152)
        # only the drone's own pixels: grown from its pink body through what is painted, inside the box, so that
        # nothing of the pointswoman's coat or of the post goes with it
        box = np.asarray(im)[D[1]:D[3], D[0]:D[2]].astype(int)
        solid = box[..., 3] > 30
        cur = solid & (box[..., 0] > 190) & (box[..., 1] < 120) & (box[..., 2] > 100)
        for _ in range(400):
            g = np.asarray(Image.fromarray((cur * 255).astype('uint8')).filter(ImageFilter.MaxFilter(3))) > 0
            nxt = g & solid
            if (nxt == cur).all(): break
            cur = nxt
        keep = np.asarray(Image.fromarray((cur * 255).astype('uint8')).filter(ImageFilter.MaxFilter(3))) > 0
        dr = box.copy().astype('uint8'); dr[~keep] = 0
        Image.fromarray(dr, 'RGBA').save(OUT + 'ride-drone.webp', quality=88, method=6)
        arr = np.asarray(im).copy(); sub = arr[D[1]:D[3], D[0]:D[2]]; sub[keep] = 0; im = Image.fromarray(arr, 'RGBA')
        print('drone pixels', int(keep.sum()), 'of', keep.size)
        Hh = (y1 - y0) * 1.012
        out['drone'] = dict(u=round(((D[0] + D[2]) / 2 - x0) / (x1 - x0), 4), v=round(((D[1] + D[3]) / 2 - y0) / Hh, 4), size=round((D[3] - D[1]) / Hh, 4), aspect=round((D[2] - D[0]) / (D[3] - D[1]), 3))
    im = im.crop((x0, y0, x1, y1)); px = np.asarray(im).astype(int); a = px[..., 3]
    h, w = a.shape
    # the name board: dark navy enamel
    navy = (px[..., 2] > px[..., 0] + 22) & (px[..., 2] > px[..., 1] + 14) & (px[..., 2] < 150) & (a > 200)
    navy[int(h * 0.6):] = False
    cols = np.where(navy.sum(0) > h * 0.03)[0]; rows = np.where(navy.sum(1) > w * 0.25)[0]
    bx0, bx1, by0, by1 = cols.min(), cols.max() + 1, rows.min(), rows.max() + 1
    # the platform: the rows at the foot that are nearly as wide as the whole picture
    wide = np.where((a > 128).sum(1) > w * 0.9)[0]
    wide = wide[wide > h * 0.7]
    s0, s1 = wide.min(), wide.max() + 1
    # a soft dark line where the stone meets the ground
    pad = int(h * 0.012)
    cv = Image.new('RGBA', (w, h + pad), (0, 0, 0, 0))
    sh = Image.new('L', (w, h + pad), 0)
    sh.paste(Image.fromarray(((a > 128) * 255).astype('uint8')).crop((0, s1 - pad * 2, w, s1)).resize((w, pad * 2)), (0, h - pad))
    sh = sh.filter(ImageFilter.GaussianBlur(pad * 0.5))
    cv.paste(Image.merge('RGBA', [Image.new('L', sh.size, 30), Image.new('L', sh.size, 24), Image.new('L', sh.size, 20), sh.point(lambda v: int(v * 0.5))]), (0, 0))
    cv.alpha_composite(im, (0, 0))
    H = h + pad
    k = min(1, 1900 / H)
    cv = cv.resize((round(w * k), round(H * k)), Image.LANCZOS)
    cv.save(f'{OUT}ride-st{i}.webp', quality=84, method=6)
    out[i] = dict(h=round(SLAB * H / w, 3), sink=round(pad / H * 0.6, 4),
                  board=[round((bx0 + bx1) / 2 / w, 4), round((by0 + by1) / 2 / H, 4), round((bx1 - bx0) / w, 4), round((by1 - by0) / H, 4)],
                  edge=[round((s0 + (s1 - s0) * 0.66) / H, 4), round((s1 - s0) / H, 4)], px=list(cv.size))

# the sky: where the plain begins
sky = Image.open(RAW + 'sky.png').convert('RGB')
p = np.asarray(sky).astype(int)
warm = (p[..., 0] > p[..., 2] + 12).mean(1)
hz = int(np.where(warm > 0.6)[0].min())
sky.save(OUT + 'ride-sky.webp', quality=90, method=6)
out['sky'] = dict(aspect=round(sky.size[0] / sky.size[1], 4), horizon=round(hz / sky.size[1], 4))

# the pole
im = Image.open(RAW + 'pole.png').convert('RGBA'); x0, y0, x1, y1 = bbox(np.asarray(im)[..., 3])
im = im.crop((x0, y0, x1, y1)); k = 1400 / im.size[1]
im.resize((round(im.size[0] * k), 1400), Image.LANCZOS).save(OUT + 'ride-pole.webp', quality=86, method=6)
out['pole'] = round(im.size[0] / im.size[1], 4)

# the small things of the plain: one picture each
im = Image.open(RAW + 'bits.png').convert('RGBA'); a = np.asarray(im)[..., 3]
x0, y0, x1, y1 = bbox(a); cols = (a > 40).sum(0) > 0
runs, start = [], None
for x in range(a.shape[1] + 1):
    on = x < a.shape[1] and cols[x]
    if on and start is None: start = x
    if not on and start is not None:
        if runs and start - runs[-1][1] < 60: runs[-1][1] = x
        else: runs.append([start, x])
        start = None
runs = [r for r in runs if r[1] - r[0] > 120]
out['bits'] = []
for n, (c0, c1) in enumerate(runs):
    part = im.crop((c0, 0, c1, im.size[1])); bx = bbox(np.asarray(part)[..., 3]); part = part.crop(bx)
    part.save(f'{OUT}ride-bit{n}.webp', quality=86, method=6); out['bits'].append(round(part.size[0] / part.size[1], 3))
print(json.dumps(out))
