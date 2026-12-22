"""Chapter VII: the ground the ride runs over. Two pictures painted by this tool, not by the picture account:
site/art/ride-plain.webp : the plain, a tile that repeats both ways (seamless: the noise is made on a ring)
site/art/ride-rail.webp  : the railway, a strip 6 m wide and 4 m long that repeats along the way; clear outside the ballast
Run: python3 -I control-room/tools/build_ch7_ground.py"""
import numpy as np
from PIL import Image, ImageFilter
rng = np.random.default_rng(7)
OUT = 'site/art/'

def ring(n, m, lo, hi, ax=1.0):
    """seamless noise n x m: white noise filtered in the frequency plane (band lo..hi cycles per tile; ax stretches it along the way)"""
    f = np.fft.fft2(rng.standard_normal((n, m)))
    fy = np.fft.fftfreq(n)[:, None] * n * ax
    fx = np.fft.fftfreq(m)[None, :] * m
    r = np.hypot(fx, fy)
    f *= np.exp(-(r / hi) ** 2) * (1 - np.exp(-(r / max(lo, 1e-6)) ** 2))
    a = np.real(np.fft.ifft2(f))
    return (a - a.mean()) / (a.std() + 1e-9)

def ramp(v, stops):
    """v in 0..1 to colour, through a list of (pos, rgb)"""
    out = np.zeros(v.shape + (3,))
    for (p0, c0), (p1, c1) in zip(stops, stops[1:]):
        k = np.clip((v - p0) / (p1 - p0), 0, 1)[..., None]
        m = ((v >= p0) & (v <= p1))[..., None] if p1 < stops[-1][0] else (v >= p0)[..., None]
        out = np.where(m, np.array(c0) * (1 - k) + np.array(c1) * k, out)
    return out

# the plain: pale warm sand, broad soft patches, long brush drags along the way, a fine tooth
N = 2048
big = ring(N, N, 0.5, 3)
mid = ring(N, N, 3, 14)
drag = ring(N, N, 6, 70, ax=0.12)
grit = ring(N, N, 80, 420)
v = np.clip(0.5 + 0.13 * big + 0.09 * mid + 0.06 * drag + 0.04 * grit, 0, 1)
# colours taken from the master painting's plain
col = ramp(v, [(0, (146, 121, 98)), (0.35, (168, 140, 111)), (0.6, (184, 156, 124)), (1, (206, 178, 144))])
col += (ring(N, N, 1, 5)[..., None] * np.array([3.0, -1.0, -5.0]))        # warm and cool drifts
# scattered pebbles: small dark specks with a light side, as in the master
peb = ring(N, N, 60, 150)
m = np.clip((peb - 2.35) / 0.25, 0, 1)[..., None]
col = col * (1 - m) + np.array((112, 100, 92)) * m
lit = np.clip((np.roll(peb, (3, 3), (0, 1)) - 2.35) / 0.25, 0, 1)[..., None] * (1 - m)
col = col * (1 - 0.5 * lit) + np.array((214, 196, 170)) * 0.5 * lit
Image.fromarray(np.clip(col, 0, 255).astype('uint8')).save(OUT + 'ride-plain.webp', quality=88, method=6)

# the railway
PX = 256                      # pixels per metre
W, H = 6 * PX, 4 * PX
X = (np.arange(W)[None, :] + 0.5) / PX - 3.0      # metres from the middle of the way
Y = (np.arange(H)[:, None] + 0.5) / PX            # metres along
edge = 0.22 * ring(H, W, 1, 6, ax=1.0)[:, :] * 0.35
bed = np.clip((1.7 + edge - np.abs(X)) / 0.22, 0, 1)          # ballast, feathered and a little ragged
stone = np.clip(0.5 + 0.22 * ring(H, W, 40, 260) + 0.12 * ring(H, W, 4, 20), 0, 1)
c = ramp(stone, [(0, (92, 82, 76)), (0.5, (136, 126, 118)), (1, (176, 168, 162))])
# sleepers: six to the tile, each a little out of true
for k in range(6):
    y0 = (k + 0.5) * 4 / 6 + rng.uniform(-0.03, 0.03)
    half = 1.3 + rng.uniform(-0.05, 0.05); wd = 0.125 + rng.uniform(-0.01, 0.012); sk = rng.uniform(-0.012, 0.012)
    m = np.clip((wd - np.abs(Y - y0 - sk * X)) / 0.02, 0, 1) * np.clip((half - np.abs(X)) / 0.03, 0, 1)
    wood = np.clip(0.5 + 0.25 * ring(H, W, 3, 180, ax=8.0) + rng.uniform(-0.1, 0.1), 0, 1)
    wc = ramp(wood, [(0, (72, 62, 58)), (0.5, (112, 97, 86)), (1, (156, 136, 118))])
    sh = np.clip((wd + 0.06 - np.abs(Y - y0 - 0.05 - sk * X)) / 0.05, 0, 1) * np.clip((half + 0.04 - np.abs(X - 0.05)) / 0.05, 0, 1)
    c = c * (1 - 0.35 * sh[..., None] * (1 - m[..., None]))
    c = c * (1 - m[..., None]) + wc * m[..., None]
# rails: the sun is to the left, so each rail throws a thin shadow to the right and shines along its top
for rx in (-0.76, 0.76):
    sh = np.clip((0.09 - np.abs(X - rx - 0.10)) / 0.05, 0, 1)
    c = c * (1 - 0.45 * sh[..., None])
    body = np.clip((0.055 - np.abs(X - rx)) / 0.012, 0, 1)
    steel = 0.5 + 0.08 * ring(H, W, 2, 60, ax=12.0)
    rc = ramp(np.clip(steel, 0, 1), [(0, (70, 52, 44)), (1, (112, 88, 72))])
    c = c * (1 - body[..., None]) + rc * body[..., None]
    top = np.clip((0.022 - np.abs(X - rx + 0.012)) / 0.01, 0, 1) * (0.75 + 0.25 * steel)
    c = c * (1 - top[..., None]) + np.array((196, 190, 186)) * top[..., None]
a = (bed * 255)
img = Image.fromarray(np.dstack([np.clip(c, 0, 255), a]).astype('uint8'), 'RGBA')
img.save(OUT + 'ride-rail.webp', quality=90, method=6)
print('plain', N, 'rail', img.size)
