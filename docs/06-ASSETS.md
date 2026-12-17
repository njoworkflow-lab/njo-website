# 06 — Assets: every file, where it came from, real or concept, replace or keep

Legend: **REAL** = NJO's own material (videos, logos, case images, team photos). **AI** = concept art generated for this proof of concept (Higgsfield: `gpt_image_2_6` for images, `seedance_2_5` for videos, plus `upscale`), always made with a reference-site screenshot as the input image. **AI** files are to be replaced with real or commissioned material; when swapping, keep the **file name and aspect ratio** so no code changes are needed.

Prompts: the exact prompts and settings of every AI generation are stored in Jelly's **Higgsfield account history** (Generations, 12–13 Dec 2026). The download URLs of the first batch are in `_private/04_generated_concept_art/gen_urls.txt`.

## In the site (`a/`, public)

### Painted scenes, Shopify Editions style — AI
| File | Used in | Content |
|---|---|---|
| `a/v4/paint_hero.webp` | Edition | Renaissance sky, two flying figures reaching, with NJO props (shopping bag, skateboard) |
| `a/v4/paint_engr.webp` | Edition | The same scene as navy and gold engraving linework (the painting → engraving swap) |
| `a/v4/face_up.webp` | Edition | Close-up of the captain's face; the eye zoom target |
| `a/v4/live/` (49 frames) | Edition | Living-painting loop (Seedance video → frames) |
| `a/v4/dive/` (73 frames) | Edition | The dive into the eye. The red corner was desaturated on 13 Dec; originals in `_private/04_generated_concept_art/eye_dive_frames_before_red_desaturation/` |
| `a/v4/paint_cases.webp` | Numbers → Casebook | Mona Lisa-like figure with a pink book that throws out pages (cases) |
| `a/v4/paint_hall.webp` | Passports | Gallery hall with a wall of framed passports and a pink trunk |
| `a/v4/paint_os.webp` | NJO·OS | A figure at a pink retro computer under a red curtain; its screen is the zoom target (`R` in `S.os`) |
| `a/v4/paint_usha.webp` | USHA | A figure in a space observatory at a laptop with USHA's ember glow |
| `a/r_alex.webp` | Clients | Renaissance landscape with the Alexander statue (the laptop opens from it) |
| `a/r_captain.webp` | not used | The fish captain in a landscape; only an old `.endwall` rule in `v3.css` points to it, and no element uses that class |
| `a/captain.webp` | not used any more | The old **fish captain** Jelly rejected ("totally wrong"). Left in `a/` but referenced by no code; safe to delete |

### Frame sequences from generated video — AI
| `a/v4/lap/` (61) | Clients | The Alexander statue's laptop opening into the world |
| `a/v4/box/` (61) | Clients | The world pulling back to reveal a toy box on a vinyl record |

### Collage characters, stickers, tools — AI
`a/card1–7.webp` (Neue-style collage cards: food-truck tin, flamingo David, shopping-cart hook, disco fish, statue in a box, octopus boat, camera knight), `a/tot1–7.webp` + `a/loop_tot1–7.mp4` (the seven tools, dark studio versions plus loops), `a/t_*.webp` (concept work tiles: billboard octopus, pack, phone, shoot, stand, tin booth), `a/ind1–4.webp` (industry still lifes: chemicals, food, health/beauty, heavy equipment), `a/david.webp`, `a/flamingo.webp`, `a/goldfish.webp`, `a/hooks.webp`, `a/pigeon.webp`, `a/k/sticker_*.webp`, `a/k/brush_stroke_pink.webp`, `a/k/stamp_*.webp`, `a/pass_cover.webp`, `a/pass_page.webp`, `a/v4/pink_mac.webp` (cut out, shadow removed), `a/v4/heads.mp4` + `a/v4/head1.webp` ("ONWARD" projected on a David head), `a/artboards.webp`, `a/map.webp`.
These came out of the "icons too basic" round (message 5). Jelly approved the collage direction: odd and funny, not childish.

### USHA character — USHA brand kit
`a/usha.webp`, `a/usha_lisa.webp`. The master files are on Jelly's Mac in `~/Documents/USHA by NJO/USHA_Brand_Kit/05_Character`. Follow the USHA brand rules.

### REAL NJO material
| File | Source |
|---|---|
| `a/v4/t/*.webp` (24) | Frames from the 19 NJO production videos (`vNN_k` = video NN, frame k), letterbox cropped |
| `a/v4/wall_atlas.jpg` + `wall_meta.json` | 130 frames from the same videos packed into one texture for the WebGL wall; captions in the json |
| `a/v4/dots.mp4`, `a/v4/pip.mp4` | Cuts from NJO videos (Lama dot-matrix banner, team PiP) |
| `a/case01–15.webp` | Case visuals from NJO's cases deck (old website PDF) with the logo plate |
| `a/logo_*` → `a/k/<client>.webp`, `a/v4/lg/000–129.webp` (130 masks; `meta.json` = `[index, width, height]` per mask) | Client logos from NJO decks, cut to masks for stamps. Logos belong to their owners (noted on the site) |
| `a/jalal.jpg`, `a/darina.jpg` | Team photos (from NJO materials) |
| `a/njo_white.svg`, `a/k/abuauf_ink.webp` | NJO logo, client logo variant |
| `a/v4/land.json` | World land shapes for the globe (Natural Earth via world-atlas, public domain) |

## Outside the site (`_private/`, not in git)

```
_private/
  01_brand_and_content/
     attached_by_jelly/          NJO_Brand_Book_v1.pdf, NJO_Brand_Knowledge_Base.md,
                                 two proposal decks (A, B), NJO_presentation_RU_v2.pdf
     old_website_drive_files/    brandbook.pdf, about.pdf, cases.pdf, myths.pdf (+ text extracts)
     NJO_Brand_Kit.zip           brand kit from the old-website Drive folder
     pdf_page_images/            page renders (hi_res_pages, small_pages)
  02_jelly_feedback_screenshots/ r1…r6 rounds, named by topic, + screen recording (see 04-FEEDBACK-LOG)
  03_references/
     reference_site_screenshots/ captured from the 12 reference sites
     reference_screenshots_round5/
     frame_by_frame_study/       PLAN_v4.md, Monolith and Shopify frame captures, capture scripts
     reference_vs_njo.jpg, reference_vs_njo_v4.jpg   side-by-side comparison sheets
  04_generated_concept_art/      every AI image/video in original resolution, by round:
     gen (round 1), gen2 (round 2 + raw transition videos), gen3, gen4, gen5 (v4 paintings,
     face, stars, videos), up (collage characters), layers (cut-out layers), crops,
     eye_dive_frames_before_red_desaturation/, sheets
  05_real_njo_media/
     njo_videos_19/              the 19 NJO production videos used (50 exist on Drive)
     media_reel/                 mozhnozhe reel
     client_logos_source/        154 logo source files
     video_frame_tiles/          76 tiles cut from the videos
  06_review_sheets/              screenshot sheets of every QA round, published_vs_now.jpg,
                                 published_handovers.jpg
  07_old_versions/               v1, v2, v3 code + every asset from v1–v4 (153 files)
  08_working_scripts/            the original build/QA/download scripts
```

**Not kept on purpose:** the third-party Shopify Editions videos downloaded only to study the scene mechanics. Re-capture from the live site if needed.

## Quality notes
- Paintings are about 2688×1520 WebP; the code assumes that aspect ratio (`PA = 2688/1520` in `v4_core.js`). A replacement painting must keep it, or update `PA` and the eye/screen rectangles (`R`, `M`).
- Frame sequences are WebP at about 1600px wide. Files are named `1.webp … N.webp`. Keep the frame count, or update `data-n` on the matching `<canvas class="seq">` in `src/index.html`.
- Before using any AI image: review at full size; no warped hands or garbled labels; no multi-product "combo" images; compare against the reference screenshot.
