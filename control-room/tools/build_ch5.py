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


def tall(h):
    """A narrow screen shows more height than the painting has. Above it the hall goes up into darkness,
    below it the seats go down into darkness: a quarter of the painting's height is added at each end."""
    W, H = h.size
    pad = H // 4
    out = Image.new('RGB', (W, H + 2 * pad))
    out.paste(h, (0, pad))
    a = np.asarray(out).astype(float)
    top = np.asarray(h.crop((0, 0, W, 24)).resize((W, pad), Image.BILINEAR).filter(ImageFilter.GaussianBlur(40))).astype(float)
    bot = np.asarray(h.crop((0, H - 60, W, H)).resize((W, pad), Image.BILINEAR).filter(ImageFilter.GaussianBlur(40))).astype(float)
    k = np.linspace(0.12, 1, pad)[:, None, None] ** 1.5        # darker the further from the painting
    a[:pad] = top * k
    a[H + pad:] = bot * k[::-1]
    out = Image.fromarray(a.clip(0, 255).astype('uint8'))
    # soften the two joins
    for y in (pad, H + pad):
        band = out.crop((0, y - 30, W, y + 30)).filter(ImageFilter.GaussianBlur(10))
        m = Image.new('L', (W, 60), 0); ImageDraw.Draw(m).rectangle((0, 18, W, 42), fill=255)
        out.paste(band, (0, y - 30), m.filter(ImageFilter.GaussianBlur(8)))
    return out


def split_near():
    """The near row as painted has the popcorn man at its left end, where the frame cut his hand off.
    He becomes a figure of his own (a row further back, so the bucket and the hand that holds it are seen);
    the rest of the row keeps its place. The line between them runs round the big hat's lowest feathers."""
    im = Image.open(RAW + 'near.png').convert('RGBA').crop((0, 317, 3840, 1648))
    a = np.asarray(im).copy()
    H, W = a.shape[:2]
    yy, xx = np.mgrid[0:H, 0:W]
    feather = ((xx > 810) & (yy < 840)) | ((xx > 710) & (yy < 650))
    man = (xx < 860) & ~feather
    soft = lambda m: np.asarray(Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.5))).astype(float) / 255
    for name, mask, x0, x1, y0 in (('film-fan.webp', man, 0, 860, 390), ('film-near.webp', ~man, 700, W, 0)):
        b = a.copy()
        b[..., 3] = (b[..., 3] * soft(mask)).astype('uint8')
        part = Image.fromarray(b).crop((x0, y0, x1, H))
        al = part.getchannel('A').filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.7))
        part.putalpha(al)
        k = 3000 / 3840
        part = part.resize((round(part.size[0] * k), round(part.size[1] * k)), Image.LANCZOS)
        part.save(OUT + name, 'WEBP', quality=88, method=6)
        print(name, part.size, 'aspect', round(part.size[0] / part.size[1], 4), 'share of the row: x', x0, x1, 'from y', y0, 'of', W, H)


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
    tall(h.resize((3200, 1800), Image.LANCZOS)).save(OUT + 'film-hall.webp', 'WEBP', quality=84, method=6)
    print('film-hall.webp (3200, 2700): the painting is the middle two thirds')
    cutout('far', 'film-far.webp', width=2400)
    split_near()
    cutout('proj', 'film-proj.webp', height=1800)
    # the card takes the painted screen's own shape (1.84 : 1), so no strip of bare screen shows beside it
    Image.open(RAW + 'card.png').convert('RGB').resize((1380, 750), Image.LANCZOS).save(OUT + 'film-card.webp', 'WEBP', quality=86, method=6)
    print('film-card.webp')
    beam(rect, h.size[0], h.size[1], (1152, 320))
