"""Chapter VI (Promotion) web parts from the raw poster parts.
Raw files: /home/user/njo-inputs/art-raw/ch6/{ground,f1,cop,player,crowd,stand,cursors}.png (job ids in control-room/STATE.md).
f1 is the announcer FILMING with the phone in both hands (the owner's word: "like she is shooting something really",
with a normal human grip); woman.png (first cut-out) and w1-w3 (shouting repaints) are NOT used.
Run: python3 -I control-room/tools/build_ch6.py
"""
import numpy as np
from PIL import Image, ImageFilter

RAW = '/home/user/njo-inputs/art-raw/ch6/'
OUT = '/home/user/njo-website/site/art/'


def cutout(name, out, height=None, width=None, trim=True, q=88):
    im = Image.open(RAW + name + '.png').convert('RGBA')
    bb = im.getchannel('A').point(lambda v: 255 if v > 10 else 0).getbbox()
    W, H = im.size
    if trim:
        im = im.crop(bb)
    a = np.asarray(im).copy()
    al = Image.fromarray(a[..., 3]).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.6))
    a[..., 3] = np.asarray(al)
    im = Image.fromarray(a)
    if height:
        im = im.resize((round(im.size[0] * height / im.size[1]), height), Image.LANCZOS)
    elif width:
        im = im.resize((width, round(im.size[1] * width / im.size[0])), Image.LANCZOS)
    im.save(OUT + out, 'WEBP', quality=q, method=6)
    cx, cy = (bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2
    print(out, im.size, 'aspect', round(im.size[0] / im.size[1], 4), '| in its own frame: x', round((cx / W - 0.5) * 2, 4),
          'y', round(1 - cy / H * 2, 4), 'size', round((bb[3] - bb[1]) / H, 4))


def tall(g):
    """A narrow screen shows more height than the poster has: the sheet of paper continues above and below it
    (45% of the poster's height at each end), made from the poster's own bare paper."""
    W, H = g.size
    pad = H * 45 // 100
    patch = g.crop((int(W * 0.34), int(H * 0.03), int(W * 0.46), int(H * 0.13)))     # bare paper, top middle
    pw, ph = patch.size
    strip = Image.new('RGB', (W, pad))
    for i, x in enumerate(range(0, W, pw)):
        for j, y in enumerate(range(0, pad, ph)):
            t = patch
            if i % 2: t = t.transpose(Image.FLIP_LEFT_RIGHT)
            if j % 2: t = t.transpose(Image.FLIP_TOP_BOTTOM)
            strip.paste(t, (x, y))
    out = Image.new('RGB', (W, H + 2 * pad))
    out.paste(strip, (0, 0)); out.paste(strip.transpose(Image.FLIP_TOP_BOTTOM), (0, H + pad)); out.paste(g, (0, pad))
    # the poster lies on the sheet: a thin soft shadow along its upper and lower edge
    a = np.asarray(out).astype(float)
    for y0, sgn in ((pad, -1), (H + pad, 1)):
        for d in range(1, 26):
            y = y0 + sgn * d - (1 if sgn < 0 else 0)
            a[y] *= 1 - 0.16 * (1 - d / 26) ** 2
    return Image.fromarray(a.clip(0, 255).astype('uint8'))


def slant(name):
    """The policeman's photograph ended in dead-straight edges under the belt and at the left sleeve, which read as
    a pasted rectangle. Cut them again on the slant, with the slight wander of scissors."""
    im = Image.open(OUT + name).convert('RGBA')
    a = np.asarray(im).copy()
    H, W = a.shape[:2]
    rng = np.random.default_rng(3)
    xs = np.arange(W)
    wob = np.cumsum(rng.normal(0, 0.5, W)); wob -= np.linspace(wob[0], wob[-1], W)
    line = H * 0.985 - xs * 0.075 + wob * 1.5           # the lower cut rises to the right
    yy = np.arange(H)[:, None]
    keep = yy < line[None, :]
    ys = np.arange(H)
    wob2 = np.cumsum(rng.normal(0, 0.5, H)); wob2 -= np.linspace(wob2[0], wob2[-1], H)
    left = W * 0.012 + (H - ys) * 0.03 + wob2 * 1.5      # the left cut leans
    keep &= np.arange(W)[None, :] > left[:, None]
    m = np.asarray(Image.fromarray((keep * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(0.8))).astype(float) / 255
    a[..., 3] = (a[..., 3] * m).astype('uint8')
    Image.fromarray(a).save(OUT + name, 'WEBP', quality=88, method=6)
    print(name, 'cut again on the slant')


def bar(name, rgb, w, h):
    """A printed bar for words to stand on: flat ink with the grain of the press."""
    rng = np.random.default_rng(7)
    a = np.zeros((h, w, 3), float) + np.array(rgb, float)
    a += rng.normal(0, 7, (h, w, 1))
    a *= 1 - 0.06 * rng.random((h // 8 + 1, w // 8 + 1)).repeat(8, 0).repeat(8, 1)[:h, :w, None]
    Image.fromarray(a.clip(0, 255).astype('uint8')).save(OUT + name, 'WEBP', quality=84, method=6)
    print(name, (w, h))


if __name__ == '__main__':
    g = Image.open(RAW + 'ground.png').convert('RGB')
    tall(g.resize((3200, 1800), Image.LANCZOS)).save(OUT + 'promo-ground.webp', 'WEBP', quality=84, method=6)
    print('promo-ground.webp (3200, 3420): the poster is the middle; plain paper above and below for narrow screens')
    cutout('f1', 'promo-voice.webp', height=1700)
    cutout('cop', 'promo-traffic.webp', height=1000)
    slant('promo-traffic.webp')
    cutout('player', 'promo-player.webp', height=1300)
    cutout('crowd', 'promo-crowd.webp', width=2400)
    cutout('stand', 'promo-stand.webp', height=1300)
    cutout('cursors', 'promo-cursors.webp', width=1100)
    INK, PINK = (26, 21, 18), (239, 48, 103)
    bar('promo-bar-head.webp', INK, 1600, 400)
    bar('promo-bar-k.webp', INK, 900, 520)
    bar('promo-bar-p.webp', PINK, 900, 520)
