# 08 — Testing and publishing

## Run locally
```bash
python3 tools/build.py
python3 -m http.server 8765          # in the repo root
open http://localhost:8765/          # macOS
```
Use a private window, or add `?x=1` and change the number, to avoid cached files. The intro shows once per session; clear it with `sessionStorage.clear()` in the console.

## Screenshot QA
```bash
pip3 install playwright pillow && python3 -m playwright install chromium   # once
python3 tools/shoot.py d sheet.jpg "hero:.1,hero:.5,edition:.3,edition:.6,numbers:.2,numbers:.7,casebook:.5,cases:.5,index:.3,wall:.4,clients:.3,clients:.8,passport:.3,tools:.5,how:.5,formats:.3,formats:.7,why:.3,team:.3,os:.2,os:.6,os:.9,ushaOpen:.4,usha:.2,contact:.5"
python3 tools/shoot.py m sheet_m.jpg "hero:.3,edition:.5,numbers:.6,os:.6,contact:.5"
python3 tools/shoot.py d seams.jpg "edition:-400,edition:0,numbers:-400,numbers:0,casebook:-400,casebook:0,cases:-400,cases:0,ushaOpen:-400,ushaOpen:0" --px
```
The tool prints page errors. There should be none, apart from a possible favicon 404.

What headless can't show: smooth-scroll feel (Lenis is off in automation), video autoplay timing, real GPU speed. **Always finish with a real browser**: desktop Chrome and Safari, plus an iPhone and an Android phone. Scroll with a mouse wheel, a trackpad and touch.

## Checklist before telling Jelly it's done
- [ ] Side-by-side with the reference site for the chapter you touched.
- [ ] No duplicated picture at any seam; no blank or black frame between chapters.
- [ ] Text never overlaps art or the header; nothing crowded.
- [ ] Both EN and RU (RU text is about 20% longer: check wrapping).
- [ ] Phone 390px: nothing cut off, zooms don't reveal edges.
- [ ] Menu jumps, skip ring, case viewer open/close, EN/RU switch, OS windows drag.
- [ ] No console errors.
- [ ] Send him a screenshot sheet or a short screen recording, not a description.

## Publish
```bash
git add -A && git commit -m "what changed, in plain words" && git push
```
GitHub Pages serves the repo root (main branch) at https://njoworkflow-lab.github.io/njo-website/. A deploy takes about 5–7 minutes (watch the repo's Actions tab). `.nojekyll` must stay in the root.

`/v41/` is a frozen copy of the first published version. It uses `../a/` paths and the old quirks-mode page, so its mouse wheel doesn't work; use the scrollbar. Keep it until Jelly no longer needs the comparison.

## Claude artifact preview (optional)
The older preview at https://claude.ai/artifact/GkbRkWbkWVofnezQ3QYKoo was published from `src/index.html` (the fragment) with `v4.js`, `v4.css`, `v3.css`, `content.js` and `a/` beside it. GitHub Pages is now the main link.

## Performance notes
- Frame sequences load lazily per scene (`SEQ.x.load()`); the WebGL wall and globe only draw when visible (`WALL.vis`, `GLOBE.vis`).
- Heavy chapters: Edition (live + dive frames), Passports (many DOM stamps), Wall (WebGL).
- If phones stutter, lower the sequence resolution first, then the number of stamps.
