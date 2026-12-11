"""Chapter VI (Promotion) web parts from the raw poster parts.
Raw files: /home/user/njo-inputs/art-raw/ch6/{ground,w3,cop,player,crowd,stand,cursors}.png (job ids in control-room/STATE.md).
w3 is the announcer repainted after the owner faulted her grip on the phone; woman.png (the first cut-out) is NOT used.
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
    g.resize((3200, 1800), Image.LANCZOS).save(OUT + 'promo-ground.webp', 'WEBP', quality=84, method=6)
    print('promo-ground.webp (3200, 1800)')
    cutout('w3', 'promo-voice.webp', height=1900)
    cutout('cop', 'promo-traffic.webp', height=1000)
    cutout('player', 'promo-player.webp', height=1300)
    cutout('crowd', 'promo-crowd.webp', width=2400)
    cutout('stand', 'promo-stand.webp', height=1300)
    cutout('cursors', 'promo-cursors.webp', width=1100)
    INK, PINK = (26, 21, 18), (239, 48, 103)
    bar('promo-bar-title.webp', INK, 1600, 240)
    bar('promo-bar-lead.webp', PINK, 1200, 150)
    bar('promo-bar-k.webp', INK, 900, 520)
    bar('promo-bar-p.webp', PINK, 900, 520)
