#!/usr/bin/env python3
"""Screenshot sheet of the site at chosen scroll points (visual QA).

Needs:  pip install playwright pillow  &&  python3 -m playwright install chromium
Serve first:  python3 -m http.server 8765   (from the repository root)

Usage
  python3 tools/shoot.py d out.jpg "hero:.2,edition:.4,numbers:.6"
  python3 tools/shoot.py m out.jpg "hero:.2,os:.5"          (phone 390x844)
  python3 tools/shoot.py d out.jpg "numbers:-500,numbers:0" --px
      --px  : numbers are pixel offsets from the section top (good for checking
              the seam between two chapters: negative = before it starts)
  default  : numbers are scene progress 0..1 (0 = section pinned, 1 = about to leave)

Options: --url http://localhost:8765/index.html  --wait 800
Prints page errors at the end. Section ids: see docs/03-CHAPTERS.md.
"""
import asyncio
import os
import sys
import tempfile

from PIL import Image, ImageDraw
from playwright.async_api import async_playwright

args = [a for a in sys.argv[1:] if not a.startswith('--')]
flags = sys.argv[1:]
mode, out, spec = args[0], args[1], args[2]
PX = '--px' in flags
URL = flags[flags.index('--url') + 1] if '--url' in flags else 'http://localhost:8765/index.html'
WAIT = int(flags[flags.index('--wait') + 1]) if '--wait' in flags else 800
CHROME = '/opt/pw-browsers/chromium'


async def main():
    tmp = tempfile.mkdtemp()
    async with async_playwright() as p:
        kw = {'args': ['--no-sandbox', '--autoplay-policy=no-user-gesture-required']}
        if os.path.exists(CHROME):
            kw['executable_path'] = CHROME
        b = await p.chromium.launch(**kw)
        mob = mode == 'm'
        vp = {'width': 390, 'height': 844} if mob else {'width': 1440, 'height': 900}
        ctx = await b.new_context(viewport=vp, device_scale_factor=1, is_mobile=mob, has_touch=mob)
        pg = await ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        await pg.add_init_script("sessionStorage.setItem('njo-in','1')")  # skip the intro
        await pg.goto(URL)
        await pg.wait_for_timeout(3500)
        shots = []
        for it in spec.split(','):
            sid, v = it.split(':')
            if PX:
                y = await pg.evaluate(f"document.getElementById('{sid}').offsetTop+({v})")
            else:
                y = await pg.evaluate(
                    f"(()=>{{const e=document.getElementById('{sid}');"
                    f"return e.offsetTop+Math.max(0,e.offsetHeight-innerHeight)*{float(v)}}})()")
            await pg.evaluate(f'scrollTo(0,{y})')
            await pg.wait_for_timeout(WAIT)
            f = os.path.join(tmp, f's_{len(shots)}.jpg')
            await pg.screenshot(path=f, type='jpeg', quality=70)
            shots.append((it, f))
        await b.close()
    W, H = (195, 422) if mob else (480, 300)
    cols = 6 if mob else 4
    rows = (len(shots) + cols - 1) // cols
    s = Image.new('RGB', (cols * W, rows * (H + 16)), 'white')
    d = ImageDraw.Draw(s)
    for i, (it, f) in enumerate(shots):
        x, y = (i % cols) * W, (i // cols) * (H + 16)
        s.paste(Image.open(f).resize((W, H)), (x, y + 16))
        d.text((x + 4, y + 2), it, fill=(0, 0, 0))
    s.save(out, quality=78)
    print('saved', out)
    print('page errors:', [e[:160] for e in errs][:8] or 'none')


asyncio.run(main())
