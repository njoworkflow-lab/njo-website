"""Chapter III (Product) web layers from the raw paintings.
Raw files: /home/user/njo-inputs/art-raw/ch3/{room,yard,balloon,gA,gB,gC,gD}.png (job ids in control-room/STATE.md).
Run: python3 -I control-room/tools/build_ch3.py   (writes site/art/product-*.webp and prints the numbers the scene sheet needs)
"""
import sys
import numpy as np
from PIL import Image, ImageFilter

RAW = '/home/user/njo-inputs/art-raw/ch3/'
OUT = '/home/user/njo-website/site/art/'
DOOR = (1949, 536, 2650, 1664)   # the open doorway in room.png: left, top, right, threshold


def pink_mask(a):
    r, g, b = a[..., 0].astype(int), a[..., 1].astype(int), a[..., 2].astype(int)
    m = (r > 150) & (r - g > 70) & (b > g + 15) & (r - b > 10)
    im = Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(3))
    return np.asarray(im).astype(float) / 255


def grade(rgb, gamma, mult):
    """Sink a cut-out into the barn's dusk; pink keeps its full strength."""
    a = rgb.astype(float) / 255
    g = np.power(a, gamma) * mult
    g[..., 2] *= 0.97
    pm = pink_mask(rgb)[..., None]
    return (np.clip(g * (1 - pm) + a * pm, 0, 1) * 255).astype('uint8')


SH = 0.07   # every standing figure carries its floor shadow in a strip this tall (share of the figure) under its feet


def contact(arr, reach=0.088):
    """Paint a soft shadow on the floor under everything that touches it (shoes, legs, hems, basket bases):
    on the barn's light boards a figure without it floats. Each column's lowest point within `reach` of the
    sprite's foot gets a dark smear, blurred; the figure is laid over it. The scene sheet allows for the strip."""
    H, W = arr.shape[:2]
    pad = round(H * SH)
    op = arr[..., 3] > 128
    big = np.zeros((H + pad, W, 4), 'uint8'); big[:H] = arr
    m = np.zeros((H + pad, W), 'float32')
    top = int(H * (1 - reach))
    for x in range(W):
        ys = np.nonzero(op[top:, x])[0]
        if len(ys):
            y = top + ys.max()
            m[y - round(H * 0.004):y + round(H * 0.016), x] = 1
    mi = Image.fromarray((m * 255).astype('uint8'))
    near = np.asarray(mi.filter(ImageFilter.GaussianBlur(H * 0.006))).astype('float32') / 255   # the dark line of contact
    far = np.asarray(mi.filter(ImageFilter.GaussianBlur(H * 0.022))).astype('float32') / 255    # the dusk around it
    a = np.clip(near * 1.9, 0, 1) * 0.78 + np.clip(far * 2.0, 0, 1) * 0.34
    a = np.clip(a, 0, 0.9)
    a[-3:] = 0
    fa = big[..., 3].astype('float32') / 255
    out = big.astype('float32')
    sh = np.array([16, 9, 7], 'float32')
    for c in range(3):
        out[..., c] = out[..., c] * fa + sh[c] * (1 - fa)
    out[..., 3] = (fa + a * (1 - fa)) * 255
    return out.astype('uint8')


def cutout(name, out, height, gamma=1.12, mult=0.93, ground=True):
    im = Image.open(RAW + name + '.png').convert('RGBA')
    al = im.getchannel('A')
    bb = al.point(lambda v: 255 if v > 10 else 0).getbbox()
    im = im.crop((bb[0] - 6, bb[1] - 6, bb[2] + 6, bb[3] + 6))
    arr = np.asarray(im).copy()
    arr[..., :3] = grade(arr[..., :3], gamma, mult)
    # pull the edge in by a pixel so no pale fringe shows on the dark wall
    al = Image.fromarray(arr[..., 3]).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    arr[..., 3] = np.asarray(al)
    if ground:
        arr = contact(arr)
    im = Image.fromarray(arr)
    w = round(im.size[0] * height / im.size[1])
    im = im.resize((w, height), Image.LANCZOS)
    im.save(OUT + out, 'WEBP', quality=90, method=6)
    pm = pink_mask(np.asarray(im)[..., :3]) * (np.asarray(im)[..., 3] > 128)
    ys, xs = np.nonzero(pm > 0.5)
    pk = (round(xs.mean() / w, 3), round(ys.mean() / height, 3)) if len(xs) > 200 else None
    lum = np.asarray(im.filter(ImageFilter.GaussianBlur(4))).astype(int)
    lm = (lum[..., 0] + lum[..., 1] + lum[..., 2]) * (lum[..., 3] > 200) * (lum[..., 2] < 200)
    fy, fx = np.unravel_index(np.argmax(lm), lm.shape)
    print(out, im.size, 'aspect', round(w / height, 3), 'pink at u,v', pk, 'brightest warm point', round(fx / w, 3), round(fy / height, 3))


def room():
    im = Image.open(RAW + 'room.png').convert('RGBA')
    a = np.asarray(im).copy()
    m = np.zeros(a.shape[:2], 'uint8')
    l, t, r, b = DOOR
    m[t:b, l:r] = 255
    m = np.asarray(Image.fromarray(m).filter(ImageFilter.GaussianBlur(1.2)))
    a[..., 3] = 255 - m
    Image.fromarray(a).save(OUT + 'product-room.webp', 'WEBP', quality=88, method=6, exact=True)
    W, H = im.size
    print('product-room.webp', im.size, 'door x', round((l / W - 0.5) * 2, 3), round((r / W - 0.5) * 2, 3),
          'y', round(1.3333 - 2.6667 * t / H, 3), round(1.3333 - 2.6667 * b / H, 3))


def yard():
    y = Image.open(RAW + 'yard.png').convert('RGB')
    w, h = y.size
    big = Image.new('RGB', (w * 2, int(h * 1.8)))
    ox, oy = w // 2, int(h * 0.55)
    # sides: the picture mirrored; top: its sky carried upwards; bottom: its ground mirrored
    row = Image.new('RGB', (w * 2, h))
    row.paste(y.transpose(Image.FLIP_LEFT_RIGHT), (ox - w, 0)); row.paste(y.transpose(Image.FLIP_LEFT_RIGHT), (ox + w, 0)); row.paste(y, (ox, 0))
    big.paste(row, (0, oy))
    top = row.crop((0, 0, w * 2, 8)).resize((w * 2, oy)).filter(ImageFilter.GaussianBlur(30))
    big.paste(top, (0, 0))
    bot = row.transpose(Image.FLIP_TOP_BOTTOM).crop((0, 0, w * 2, big.size[1] - oy - h))
    big.paste(bot, (0, oy + h))
    # soften the joins
    a = np.asarray(big).astype(float)
    bl = np.asarray(big.filter(ImageFilter.GaussianBlur(24))).astype(float)
    k = np.zeros(a.shape[:2])
    for yy in (oy, oy + h):
        k[max(0, yy - 40):yy + 40] = 1
    for xx in (ox, ox + w):
        k[:, xx - 40:xx + 40] = 1
    k = np.asarray(Image.fromarray((k * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(20))).astype(float)[..., None] / 255
    big = Image.fromarray((a * (1 - k) + bl * k).astype('uint8')).resize((2400, int(2400 * big.size[1] / big.size[0])), Image.LANCZOS)
    big.save(OUT + 'product-yard.webp', 'WEBP', quality=84, method=6)
    print('product-yard.webp', big.size, 'the painted yard is the middle half; its tree line sits at', round((oy + 0.63 * h) / (h * 1.8), 3), 'from the top')


if __name__ == '__main__':
    room(); yard()
    cutout('balloon', 'product-balloon.webp', 1500, 1.0, 1.0, ground=False)
    cutout('gA', 'product-make.webp', 1700)
    cutout('gB', 'product-range.webp', 1700)
    cutout('gC', 'product-launch.webp', 1800)
    cutout('gD', 'product-crew.webp', 800)
