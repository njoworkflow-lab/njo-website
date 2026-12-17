# 07 — Editing guide (plain-language recipes)

After **any** change: `python3 tools/build.py`, refresh `http://localhost:8765/`, check desktop and phone, then commit and push. In Claude Code you can simply ask, for example: "Change the hero headline to … in both languages, rebuild and show me a screenshot of the hero on desktop and phone."

## Change text

Every string exists in English and Russian: `L2('English', 'Русский')`. Always change both.

| What | Where |
|---|---|
| Most headlines, captions, buttons (keys like `h_l1`, `cl_h`, `ps_h`, `tt_big`, `nt_s1`) | `V = {…}` at the top of `src/js/v4_base.js` |
| Tunnel words | `TW` in `src/js/v4_base.js` |
| Chapter names in the HUD/menu | `CHAPS` in `src/js/v4_new.js` |
| Bottom pill copy per chapter | `PILL` in `src/js/v4_new.js` |
| The five big numbers (10 years, 22 countries…) | `NUMS` in `src/js/v4_new.js` (value, suffix, label, colour) |
| The note under each number | `NUM_NOTE` in `src/js/v4_core.js` |
| Industry descriptions | `IND_D` in `src/js/v4_new.js`; industry list `IND` in `v4_base.js` |
| Format names and running text | `SHT` in `v4_new.js` and the `fm_*` keys in `V` |
| USHA conversation | `LISA`, `LISA_Q` in `v4_base.js`; `US_SIG` in `v4_core.js` |
| NJO·OS chat replies | `CHAT` in `v4_core.js`; app list `APPS`, desktop icons `DICON` |
| Cases (title, numbers, text, link, logo, image) | `cases: [` in `src/content.js` (one object per case: `id, logo, img, yrs, link, hero, field, res, h1, h2, txt, st, big, joke`) |
| Offices (globe tags, clocks) | `offices: [` in `src/content.js`; globe positions `OFFICES_LL` in `v4_new.js` |
| Team | `team: [` in `src/content.js` |
| Text written straight into the markup | `src/index.html` (search for the words) |

Footnote marks ¹²³⁴ in case numbers refer to `V.g_foot`.

## Replace an image
1. Put the new file in `a/` (or `a/v4/`) with **the same name**, the same aspect ratio, as WebP (`cwebp -q 82 in.png -o out.webp`, or any converter).
2. Rebuild and check the scene where it appears (`06-ASSETS.md` says where).
3. Painted scenes: keep 2688×1520. The eye in `face_up.webp` and the screen in `paint_os.webp` are zoom targets. If they move, update the rectangles (`R` in `S.os`, the eye rectangle in `S.edition`).

## Replace a frame sequence (living painting, eye dive, laptop, toy box)
Export frames as `1.webp … N.webp` into the folder (`a/v4/live/`, `dive/`, `lap/`, `box/`) and set `data-n="N"` on its `<canvas>` in `src/index.html`. From a video: `ffmpeg -i in.mp4 -vf "fps=24,scale=1600:-2" a/v4/lap/%d.webp`.

## Add a case
1. Add an object to `cases` in `src/content.js` (copy an existing one).
2. Add its logo `a/k/<logo>.webp` and image `a/caseNN.webp`.
3. Add the display name to `NAMES` in `v4_base.js`, and put the id in the right industry's `ids` list in `IND` (same file).

## Add or change a client logo stamp (passports)
Logo masks are `a/v4/lg/000.webp … 129.webp` (logo shape on transparent; the code tints them as stamps). `a/v4/lg/meta.json` lists `[index, width, height]` for each. To add one: save it as the next number, add its entry to `meta.json`, rebuild (the build injects `meta.json` as `LOGOS`). Which passport shows which logos is decided in `buildPassports()` in `v4_new.js`.

## Add work-wall frames
The wall uses one texture, `a/v4/wall_atlas.jpg` (a grid of frames), and `a/v4/wall_meta.json` (caption per frame). To change it, rebuild the atlas from new frames with the same grid size. Ask Claude Code to "rebuild the wall atlas from these frames"; the frames from real videos are in `_private/05_real_njo_media/video_frame_tiles/`.

## Make a chapter longer or shorter, or change when something happens
- Whole chapter: change `--h` on its `<section>` in `src/index.html` (e.g. `--h:900vh`).
- One element: find it in its scene function (`03-CHAPTERS.md`) and change the numbers in `seg(p, a, b)` / `bell(p, a, b, c, d)`. These are fractions of the chapter (0 to 1).
- Joined chapters must start on exactly the frame the previous one ended on. Check the seam with `tools/shoot.py d seam.jpg "numbers:-300,numbers:0,numbers:200" --px`.

## Colours and fonts
`:root` in `src/v3.css` (`--ink`, `--pink`, `--cream`, `--disp`, `--txt`, `--serif`, `--mono`). The font link is at the top of `src/index.html`. Newer overrides are at the bottom of `src/v4.css`: later rules win.

## Header band, light chapters
`LIGHT` (dark header text) and `HDBAND` (cream band behind the header) in `src/js/v4_new.js`.

## Add Arabic later
Add an `ar` key to `L2` (e.g. `L2(en, ru, ar)`), extend `tr()` and `applyLang()`, add an AR button, and set `dir="rtl"` on `<html>`. Several scenes position text left/right and will need mirrored rules.
