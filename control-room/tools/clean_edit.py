# One edited masterpiece -> a clean picture: the edit is lined up with the original, and only the area of the
# added pink object (found automatically, or given as boxes) is taken from the edit. Everything else stays the original.
import sys, numpy as np, cv2
from PIL import Image
sys.path.insert(0, '/home/user/njo-website/control-room/tools')
def register(orig, edit):
    o = cv2.imread(orig); e = cv2.imread(edit)
    sc = 1600 / o.shape[1]; og = cv2.cvtColor(cv2.resize(o, None, fx=sc, fy=sc), cv2.COLOR_BGR2GRAY)
    se = 1600 / e.shape[1]; eg = cv2.cvtColor(cv2.resize(e, None, fx=se, fy=se), cv2.COLOR_BGR2GRAY)
    sift = cv2.SIFT_create(6000); k1, d1 = sift.detectAndCompute(eg, None); k2, d2 = sift.detectAndCompute(og, None)
    m = cv2.BFMatcher().knnMatch(d1, d2, k=2); good = [a for a, b in m if a.distance < 0.7 * b.distance]
    src = np.float32([k1[g.queryIdx].pt for g in good]) / se; dst = np.float32([k2[g.trainIdx].pt for g in good]) / sc
    M, inl = cv2.estimateAffine2D(src, dst, method=cv2.RANSAC, ransacReprojThreshold=4)
    w = cv2.warpAffine(e, M, (o.shape[1], o.shape[0]), flags=cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REPLICATE)
    return cv2.cvtColor(o, cv2.COLOR_BGR2RGB), cv2.cvtColor(w, cv2.COLOR_BGR2RGB), int(inl.sum())
def clean(orig, edit, out, boxes=None, grow=0.035):
    o, c, inl = register(orig, edit); H, W = o.shape[:2]
    d = np.abs(c.astype(np.int16) - o.astype(np.int16)).max(-1).astype(np.float32); d = cv2.GaussianBlur(d, (0, 0), 2)
    if not boxes:
        hsv = cv2.cvtColor(c, cv2.COLOR_RGB2HSV); h = hsv[..., 0].astype(int) * 2; s = hsv[..., 1] / 255; v = hsv[..., 2] / 255
        pink = (((h >= 316) | (h <= 6)) & (s > 0.5) & (v > 0.35) & (d > 25)).astype(np.uint8)
        pink = cv2.morphologyEx(pink, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
        n, lab, st, _ = cv2.connectedComponentsWithStats(pink, 8); boxes = []
        big = max([st[i, cv2.CC_STAT_AREA] for i in range(1, n)] + [1])
        for i in range(1, n):
            if st[i, cv2.CC_STAT_AREA] < 0.03 * big: continue
            x, y, w, hh = st[i, 0], st[i, 1], st[i, 2], st[i, 3]; g = int(grow * W)
            boxes.append((max(0, x - g), max(0, y - g), min(W, x + w + g), min(H, y + hh + g)))
    keep = np.zeros((H, W), np.float32)
    for (x0, y0, x1, y1) in boxes: keep[y0:y1, x0:x1] = 1
    f = max(9, int(0.006 * W)) | 1
    keep = cv2.GaussianBlur(cv2.erode(keep, np.ones((f, f), np.uint8)), (0, 0), f / 2)
    a = np.clip((d - 5) / 14, 0, 1) * keep; a = cv2.GaussianBlur(a, (0, 0), 1.2)
    res = (o * (1 - a[..., None]) + c * a[..., None]).astype(np.uint8)
    Image.fromarray(res).save(out, quality=94)
    print(out.split('/')[-1], 'inliers', inl, 'boxes', [tuple(int(v) for v in b) for b in boxes], 'changed %.1f%%' % (100 * float((a > 0.05).mean())))
    return boxes
if __name__ == '__main__':
    R = '/home/user/njo-inputs/'
    for k in sys.argv[1:]: clean(R + 'originals/' + k + '.jpg', R + 'edits/' + k + '.png', R + 'edits/' + k + '-clean.jpg')
