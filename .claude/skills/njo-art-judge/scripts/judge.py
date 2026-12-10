#!/usr/bin/env python3
"""Objective checks for generated imagery. Needs only numpy and Pillow (ffmpeg for video).

These checks catch measurable defects. They do NOT decide whether a picture is good:
that is the scored visual review in SKILL.md. Run them first; a hard fail here ends the review.

  judge.py image  <img> [--roi x,y,w,h] [--swatch "#EF3067" | --ref <real.jpg> --ref-roi x,y,w,h]
                        [--min-long-edge 2000] [--baseline baseline.json]
  judge.py video  <clip.mp4> [--fps 12]
  judge.py frames <dir-with-numbered-frames>
  judge.py baseline <real1.jpg> <real2.jpg> ... > baseline.json

ROI is the rectangle that holds only the product (pixels, from the top-left corner), or the word
"auto" for a product on a near-white ground.
Output is JSON on stdout. Exit code 0 = no objective hard fail, 2 = hard fail.
"""
import argparse
import json
import os
import subprocess
import sys
import tempfile

import numpy as np
from PIL import Image

HARD = {
    "delta_e_max": 5.0,        # product hue against the approved swatch or real reference
    "clip_high_max": 0.005,    # share of product pixels at or above 250
    "flicker_max": 0.012,      # mean absolute luma change between frames with the global trend removed
    "jump_ratio_max": 6.0,     # largest frame-to-frame change divided by the median change
}


def load(path, max_edge=None):
    im = Image.open(path)
    info = {"path": os.path.basename(path), "format": im.format, "width": im.width, "height": im.height,
            "mode": im.mode, "icc": bool(im.info.get("icc_profile"))}
    im = im.convert("RGB")
    if max_edge and max(im.size) > max_edge:
        im.thumbnail((max_edge, max_edge), Image.LANCZOS)
    return np.asarray(im, dtype=np.float64) / 255.0, info


def crop(a, roi):
    if not roi:
        return a
    x, y, w, h = roi
    return a[y:y + h, x:x + w]


def luma(a):
    return 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]


def srgb_to_lab(rgb):
    c = np.where(rgb <= 0.04045, rgb / 12.92, ((rgb + 0.055) / 1.055) ** 2.4)
    m = np.array([[0.4124564, 0.3575761, 0.1804375], [0.2126729, 0.7151522, 0.0721750], [0.0193339, 0.1191920, 0.9503041]])
    xyz = c @ m.T / np.array([0.95047, 1.0, 1.08883])
    f = np.where(xyz > 216 / 24389, np.cbrt(xyz), (24389 / 27 * xyz + 16) / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], axis=-1)


def ciede2000(l1, l2):
    L1, a1, b1 = l1
    L2, a2, b2 = l2
    C = (np.hypot(a1, b1) + np.hypot(a2, b2)) / 2
    G = 0.5 * (1 - np.sqrt(C ** 7 / (C ** 7 + 25.0 ** 7)))
    a1p, a2p = (1 + G) * a1, (1 + G) * a2
    C1p, C2p = np.hypot(a1p, b1), np.hypot(a2p, b2)
    h1p = np.degrees(np.arctan2(b1, a1p)) % 360
    h2p = np.degrees(np.arctan2(b2, a2p)) % 360
    dLp, dCp = L2 - L1, C2p - C1p
    dh = h2p - h1p
    if C1p * C2p == 0:
        dh = 0.0
    elif dh > 180:
        dh -= 360
    elif dh < -180:
        dh += 360
    dHp = 2 * np.sqrt(C1p * C2p) * np.sin(np.radians(dh / 2))
    Lp, Cp = (L1 + L2) / 2, (C1p + C2p) / 2
    if C1p * C2p == 0:
        hp = h1p + h2p
    elif abs(h1p - h2p) <= 180:
        hp = (h1p + h2p) / 2
    else:
        hp = (h1p + h2p + 360) / 2 if h1p + h2p < 360 else (h1p + h2p - 360) / 2
    T = (1 - 0.17 * np.cos(np.radians(hp - 30)) + 0.24 * np.cos(np.radians(2 * hp))
         + 0.32 * np.cos(np.radians(3 * hp + 6)) - 0.20 * np.cos(np.radians(4 * hp - 63)))
    Sl = 1 + 0.015 * (Lp - 50) ** 2 / np.sqrt(20 + (Lp - 50) ** 2)
    Sc, Sh = 1 + 0.045 * Cp, 1 + 0.015 * Cp * T
    Rt = (-2 * np.sqrt(Cp ** 7 / (Cp ** 7 + 25.0 ** 7))
          * np.sin(np.radians(60 * np.exp(-((hp - 275) / 25) ** 2))))
    return float(np.sqrt((dLp / Sl) ** 2 + (dCp / Sc) ** 2 + (dHp / Sh) ** 2 + Rt * (dCp / Sc) * (dHp / Sh)))


def median_lab(a):
    return np.median(srgb_to_lab(a.reshape(-1, 3)), axis=0)


def hex_lab(h):
    h = h.lstrip("#")
    return srgb_to_lab(np.array([[int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]]))[0]


def laplacian(y):
    return (-4 * y[1:-1, 1:-1] + y[:-2, 1:-1] + y[2:, 1:-1] + y[1:-1, :-2] + y[1:-1, 2:])


def sharpness_map(y, grid=8):
    lap = laplacian(y)
    h, w = lap.shape
    return np.array([[lap[i * h // grid:(i + 1) * h // grid, j * w // grid:(j + 1) * w // grid].var()
                      for j in range(grid)] for i in range(grid)])


def texture_stats(a):
    """Measures that separate real photographed surfaces from over-smoothed ones. Calibrate on real photos."""
    y = luma(a)
    sm = sharpness_map(y)
    lap = laplacian(y)
    flat = np.abs(lap) <= np.percentile(np.abs(lap), 40)         # the calmest 40% of the image
    flat &= (y[1:-1, 1:-1] > 8 / 255) & (y[1:-1, 1:-1] < 247 / 255)  # ignore pure white and pure black grounds
    if flat.sum() < 100:
        flat = np.ones_like(lap, dtype=bool)
    hp = y[1:-1, 1:-1] - (y[:-2, 1:-1] + y[2:, 1:-1] + y[1:-1, :-2] + y[1:-1, 2:]) / 4
    grain = float(hp[flat].std())                                  # grain / micro-texture in calm areas
    # banding: in calm areas real gradients use many adjacent 8-bit levels; banded ones leave gaps
    q = np.round(y[1:-1, 1:-1][flat] * 255).astype(int)
    levels = np.bincount(q, minlength=256)
    lo, hi = np.percentile(q, [2, 98]).astype(int)
    span = max(hi - lo, 1)
    empty = int((levels[lo:hi + 1] == 0).sum())
    return {
        "sharpness_peak": float(sm.max()), "sharpness_median": float(np.median(sm)),
        "focus_falloff_ratio": float(sm.max() / max(np.median(sm), 1e-12)),   # ~1 means everything equally sharp
        "grain_std_flat": grain,
        "banding_empty_level_share": float(empty / span),
        "clip_high": float((y >= 250 / 255).mean()), "clip_low": float((y <= 5 / 255).mean()),
    }


def check_image(args):
    full, info = load(args.image)
    roi = auto_roi(full) if args.roi == "auto" else parse_roi(args.roi)
    prod = crop(full, roi)
    out = {"file": info, "roi": roi, "whole": texture_stats(full), "product": texture_stats(prod) if roi else None,
           "hard_fails": [], "warnings": []}
    long_edge = max(info["width"], info["height"])
    if long_edge < args.min_long_edge:
        out["hard_fails"].append(f"long edge {long_edge}px is below {args.min_long_edge}px")
    target = None
    if args.swatch:
        target, out["colour_target"] = hex_lab(args.swatch), args.swatch
    elif args.ref:
        ref, _ = load(args.ref)
        ref_roi = auto_roi(ref) if args.ref_roi == "auto" else parse_roi(args.ref_roi)
        target, out["colour_target"] = median_lab(crop(ref, ref_roi)), os.path.basename(args.ref)
    if target is not None:
        if not roi:
            out["warnings"].append("colour compared on the whole frame: pass --roi for a meaningful value")
        de = ciede2000(median_lab(prod), target)
        out["delta_e2000"] = round(de, 2)
        if de > HARD["delta_e_max"]:
            out["hard_fails"].append(f"product colour is ΔE {de:.1f} from the target (limit {HARD['delta_e_max']})")
        elif de > 3:
            out["warnings"].append(f"product colour ΔE {de:.1f}: visible shift, retouch")
    p = out["product"] or out["whole"]
    if roi and args.roi != "auto" and p["clip_high"] > HARD["clip_high_max"]:
        out["hard_fails"].append(f"{p['clip_high']:.2%} of the product is blown out (texture lost in the highlights)")
    elif p["clip_high"] > 0.02:
        out["warnings"].append(f"{p['clip_high']:.1%} of the measured area is pure white: draw --roi inside the product to test its highlights")
    if out["whole"]["focus_falloff_ratio"] < 3:
        out["warnings"].append("sharpness is almost uniform across the frame: check for the 'everything in focus' look")
    if args.baseline:
        base = json.load(open(args.baseline))
        g, lo = out["whole"]["grain_std_flat"], base["grain_std_flat"]["min"]
        if g < 0.6 * lo:
            out["warnings"].append(f"calm areas are smoother than any real reference (grain {g:.5f} vs real minimum {lo:.5f}): waxy risk")
        b, hi = out["whole"]["banding_empty_level_share"], base["banding_empty_level_share"]["max"]
        if b > max(2 * hi, 0.10):
            out["warnings"].append(f"tone steps in calm areas ({b:.0%} empty levels vs real maximum {hi:.0%}): look for banding at 100%")
    return out


def frames_from_video(path, fps, folder):
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", path, "-vf", f"fps={fps},scale=640:-2",
                    os.path.join(folder, "f_%05d.png")], check=True)


def check_frames(folder):
    files = sorted(f for f in os.listdir(folder) if f.lower().endswith((".png", ".jpg", ".jpeg", ".webp", ".avif")))
    if len(files) < 3:
        return {"hard_fails": ["fewer than 3 frames"], "warnings": []}
    means, diffs, prev = [], [], None
    for f in files:
        im = Image.open(os.path.join(folder, f)).convert("L")
        im.thumbnail((480, 480))
        y = np.asarray(im, dtype=np.float64) / 255
        means.append(y.mean())
        if prev is not None and prev.shape == y.shape:
            diffs.append(np.abs(y - prev).mean())
        prev = y
    means, diffs = np.array(means), np.array(diffs)
    k = np.ones(5) / 5
    trend = np.convolve(np.pad(means, 2, mode="edge"), k, mode="valid")
    flicker = float(np.abs(means - trend).mean())
    med = float(np.median(diffs)) or 1e-9
    jump = float(diffs.max() / med)
    out = {"frames": len(files), "exposure_flicker": round(flicker, 5), "largest_jump_ratio": round(jump, 2),
           "largest_jump_at_frame": int(diffs.argmax()) + 2, "frozen_pairs": int((diffs < 1e-5).sum()),
           "hard_fails": [], "warnings": []}
    if flicker > HARD["flicker_max"]:
        out["hard_fails"].append(f"exposure flicker {flicker:.4f} (limit {HARD['flicker_max']}): it will shimmer when scrubbed")
    if jump > HARD["jump_ratio_max"]:
        out["hard_fails"].append(f"a jump {jump:.1f}× the normal frame change at frame {out['largest_jump_at_frame']}: cut or morph")
    if out["frozen_pairs"] > len(files) * 0.1:
        out["warnings"].append(f"{out['frozen_pairs']} identical neighbouring frames: stutter when scrubbed")
    first, last = (np.asarray(Image.open(os.path.join(folder, f)).convert("L").resize((240, 240)), dtype=np.float64) / 255
                   for f in (files[0], files[-1]))
    out["first_last_difference"] = round(float(np.abs(first - last).mean()), 4)
    return out


def baseline(paths):
    stats = []
    for p in paths:
        a = load(p, max_edge=3000)[0]
        stats.append(texture_stats(crop(a, auto_roi(a))))                 # product area only when the ground is white
    return {k: {"min": min(s[k] for s in stats), "max": max(s[k] for s in stats),
                "median": float(np.median([s[k] for s in stats]))} for k in stats[0]} | {"n": len(stats)}


def parse_roi(s):
    return [int(v) for v in s.split(",")] if s and s != "auto" else None


def auto_roi(a):
    """Bounding box of everything that is not a near-white ground. Works for studio shots on white."""
    mask = luma(a) < 0.90
    if not 0.01 < mask.mean() < 0.95:
        return None
    ys, xs = np.where(mask)
    x0, x1, y0, y1 = np.percentile(xs, 1), np.percentile(xs, 99), np.percentile(ys, 1), np.percentile(ys, 99)
    return [int(x0), int(y0), int(x1 - x0), int(y1 - y0)]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    i = sub.add_parser("image"); i.add_argument("image"); i.add_argument("--roi"); i.add_argument("--swatch")
    i.add_argument("--ref"); i.add_argument("--ref-roi"); i.add_argument("--min-long-edge", type=int, default=2000)
    i.add_argument("--baseline")
    v = sub.add_parser("video"); v.add_argument("clip"); v.add_argument("--fps", type=int, default=12)
    f = sub.add_parser("frames"); f.add_argument("folder")
    b = sub.add_parser("baseline"); b.add_argument("images", nargs="+")
    args = ap.parse_args()
    if args.cmd == "image":
        out = check_image(args)
    elif args.cmd == "video":
        with tempfile.TemporaryDirectory() as tmp:
            frames_from_video(args.clip, args.fps, tmp)
            out = check_frames(tmp)
    elif args.cmd == "frames":
        out = check_frames(args.folder)
    else:
        print(json.dumps(baseline(args.images), indent=1)); return 0
    out["objective_verdict"] = "HARD FAIL" if out["hard_fails"] else "no objective fail: continue to the visual review"
    print(json.dumps(out, indent=1, ensure_ascii=False))
    return 2 if out["hard_fails"] else 0


if __name__ == "__main__":
    sys.exit(main())
