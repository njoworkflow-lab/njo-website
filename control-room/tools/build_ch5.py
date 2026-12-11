"""Chapter V (the first cinema) web layers from the raw paintings.
Raw files: /home/user/njo-inputs/art-raw/ch5/{hall,far,near,proj,card}.png (job ids in control-room/STATE.md).
Run: python3 -I control-room/tools/build_ch5.py   (prints where the blank screen is, for the films and title cards)
"""
import numpy as np
from PIL import Image, ImageFilter, ImageDraw

RAW = '/home/user/njo-inputs/art-raw/ch5/'
OUT = '/home/user/njo-website/site/art/'


def cutout(name, out, width=None, height=None, q=88):
    im = Image.open(RAW + name + '.png').convert('RGBA')
    bb = im.getchannel('A').point(lambda v: 255 if v > 10 else 0).getbbox()
    im = im.crop(bb)
    a = np.asarray(im).copy()
    al = Image.fromarray(a[..., 3]).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.7))
    a[..., 3] = np.asarray(al)
    im = Image.fromarray(a)
    if width:
        im = im.resize((width, round(im.size[1] * width / im.size[0])), Image.LANCZOS)
    else:
        im = im.resize((round(im.size[0] * height / im.size[1]), height), Image.LANCZOS)
    im.save(OUT + out, 'WEBP', quality=q, method=6)
    print(out, im.size, 'aspect', round(im.size[0] / im.size[1], 4), 'raw box', bb)


def screen(h):
    """The blank screen: the pale, even rectangle in the upper middle of the hall."""
    a = np.asarray(h.convert('RGB')).astype(int)
    H, W = a.shape[:2]
    lum = a.sum(2) / 3
    pale = (a[..., 0] > 150) & (a[..., 1] > 125) & (a[..., 2] > 95) & (a[..., 0] - a[..., 2] < 95)
    reg = pale[: H // 2, W // 5: W * 4 // 5]
    cols = np.where(reg.mean(0) > 0.3)[0] + W // 5
    rows = np.where(reg.mean(1) > 0.2)[0]
    l, r, t, b = cols.min(), cols.max(), rows.min(), rows.max()
    print('screen px', l, t, r, b, 'of', W, H)
    print('  screen: x', round(((l + r) / 2 / W - 0.5) * 2, 4), 'y', round(1 - (t + b) / 2 / H * 2, 4), 'width in frame widths', round((r - l) / W, 4),
          'height in frame heights', round((b - t) / H, 4), 'aspect', round((r - l) / (b - t), 3))
    return l, t, r, b


def beam(rect, W, H, lens):
    """The projector's light: a soft cone from the lens to the screen, laid over the hall as light."""
    l, t, r, b = [v * 1600 // W for v in rect]
    lx, ly = lens
    im = Image.new('L', (1600, 900), 0)
    d = ImageDraw.Draw(im)
    d.polygon([(lx, ly - 6), (r, t), (r, b), (lx, ly + 6)], fill=150)
    d.polygon([(lx, ly - 6), (l, t), (r, t)], fill=70)
    d.polygon([(lx, ly + 6), (l, b), (r, b)], fill=70)
    im = im.filter(ImageFilter.GaussianBlur(14))
    a = np.asarray(im).astype(float)
    xs = np.linspace(0, 1, 1600)[None, :]
    fall = np.clip((xs * 1600 - l) / max(1, lx - l), 0, 1) ** 1.4 * 0.75 + 0.25    # brighter towards the lens
    a = np.clip(a * fall, 0, 255)
    rgb = np.zeros((900, 1600, 4), 'uint8')
    rgb[..., 0], rgb[..., 1], rgb[..., 2] = 255, 226, 180
    rgb[..., 3] = a.astype('uint8')
    Image.fromarray(rgb).save(OUT + 'film-beam.webp', 'WEBP', quality=80, method=6, exact=True)
    print('film-beam.webp (1600, 900)')


if __name__ == '__main__':
    h = Image.open(RAW + 'hall.png').convert('RGB')
    rect = screen(h)
    h.resize((3200, 1800), Image.LANCZOS).save(OUT + 'film-hall.webp', 'WEBP', quality=84, method=6)
    print('film-hall.webp (3200, 1800)')
    cutout('far', 'film-far.webp', width=2400)
    cutout('near', 'film-near.webp', width=3000)
    cutout('proj', 'film-proj.webp', height=1800)
    Image.open(RAW + 'card.png').convert('RGB').save(OUT + 'film-card.webp', 'WEBP', quality=86, method=6)
    print('film-card.webp')
    beam(rect, h.size[0], h.size[1], (1152, 320))
